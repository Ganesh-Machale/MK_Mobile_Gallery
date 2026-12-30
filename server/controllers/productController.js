const fs = require('fs');
const path = require('path');
const Product = require('../models/Product');
const ApiError = require('../utils/ApiError');
const { applyStockChange } = require('../services/inventoryService');
const {
  configureCloudinary,
  uploadBufferToCloudinary,
  deleteFromCloudinary,
} = require('../config/cloudinary');

const LOCAL_UPLOADS_DIR = path.join(__dirname, '..', 'uploads', 'products');

function parseSpecifications(raw) {
  if (!raw) return {};
  if (typeof raw === 'object' && !Array.isArray(raw)) return raw;
  if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw);
      return typeof parsed === 'object' && parsed !== null ? parsed : {};
    } catch {
      return {};
    }
  }
  return {};
}

async function saveBufferLocally(file) {
  await fs.promises.mkdir(LOCAL_UPLOADS_DIR, { recursive: true });
  const ext = path.extname(file.originalname || '') || '.jpg';
  const safeName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
  const fullPath = path.join(LOCAL_UPLOADS_DIR, safeName);
  await fs.promises.writeFile(fullPath, file.buffer);
  return {
    url: `/uploads/products/${safeName}`,
    publicId: `local:${safeName}`,
  };
}

async function uploadFilesIfAny(files = []) {
  if (!files || files.length === 0) return [];
  const configured = configureCloudinary();
  if (!configured) {
    return Promise.all(files.map((file) => saveBufferLocally(file)));
  }

  return Promise.all(files.map((file) => uploadBufferToCloudinary(file.buffer)));
}

async function getProducts(req, res, next) {
  try {
    const isAdmin = Boolean(req.admin && req.admin.role === 'admin');
    const {
      brand,
      search,
      minPrice,
      maxPrice,
      ram,
      storage,
      sort,
      limit,
      includeInactive,
    } = req.query;

    const filter = {};

    if (!(isAdmin && includeInactive === 'true')) {
      filter.isActive = true;
    }

    if (brand && brand !== 'all') {
      filter.brand = { $regex: `^${String(brand).trim()}$`, $options: 'i' };
    }

    if (ram) {
      filter.RAM = { $regex: String(ram).trim(), $options: 'i' };
    }

    if (storage) {
      filter.storage = { $regex: String(storage).trim(), $options: 'i' };
    }

    if (minPrice || maxPrice) {
      filter.sellingPrice = {};
      if (minPrice !== undefined && minPrice !== '') {
        filter.sellingPrice.$gte = Number(minPrice);
      }
      if (maxPrice !== undefined && maxPrice !== '') {
        filter.sellingPrice.$lte = Number(maxPrice);
      }
    }

    if (search && String(search).trim()) {
      const regex = { $regex: String(search).trim(), $options: 'i' };
      filter.$or = [{ brand: regex }, { model: regex }];
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'price_asc') sortOption = { sellingPrice: 1 };
    else if (sort === 'price_desc') sortOption = { sellingPrice: -1 };
    else if (sort === 'newest') sortOption = { createdAt: -1 };

    let query = Product.find(filter).sort(sortOption);

    if (!isAdmin) {
      query = query.select('-purchaseCost');
    }

    const parsedLimit = Number(limit);
    if (Number.isInteger(parsedLimit) && parsedLimit > 0) {
      query = query.limit(Math.min(parsedLimit, 100));
    }

    const products = await query.lean();

    return res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (err) {
    return next(err);
  }
}

async function getProductById(req, res, next) {
  try {
    const isAdmin = Boolean(req.admin && req.admin.role === 'admin');
    let query = Product.findById(req.params.id);

    if (!isAdmin) {
      query = query.select('-purchaseCost');
    }

    const product = await query.lean();

    if (!product || (!product.isActive && !isAdmin)) {
      return next(new ApiError(404, 'Product not found.'));
    }

    return res.status(200).json({
      success: true,
      product,
    });
  } catch (err) {
    return next(err);
  }
}

async function createProduct(req, res, next) {
  try {
    const {
      brand,
      model,
      RAM,
      storage,
      color,
      description = '',
      specifications,
      MRP,
      purchaseCost,
      sellingPrice,
      stock = 0,
      lowStockThreshold = 2,
      primaryImageIndex = 0,
    } = req.body;

    const uploadedImages = await uploadFilesIfAny(req.files);
    const initialStock = Math.max(0, Number(stock) || 0);

    const product = await Product.create({
      brand,
      model,
      RAM,
      storage,
      color,
      description,
      specifications: parseSpecifications(specifications),
      MRP: Number(MRP),
      purchaseCost: Number(purchaseCost),
      sellingPrice: Number(sellingPrice),
      images: uploadedImages,
      primaryImageIndex: Math.max(0, Number(primaryImageIndex) || 0),
      stock: 0,
      lowStockThreshold: Math.max(0, Number(lowStockThreshold) || 2),
      isActive: true,
    });

    if (initialStock > 0) {
      const { product: updated } = await applyStockChange({
        productId: product._id,
        transactionType: 'PURCHASE',
        quantityChange: initialStock,
        reason: 'Initial stock on product creation',
        adminId: req.admin._id,
      });

      return res.status(201).json({
        success: true,
        product: updated,
      });
    }

    return res.status(201).json({
      success: true,
      product,
    });
  } catch (err) {
    return next(err);
  }
}

async function updateProduct(req, res, next) {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return next(new ApiError(404, 'Product not found.'));
    }

    const {
      brand,
      model,
      RAM,
      storage,
      color,
      description,
      specifications,
      MRP,
      purchaseCost,
      sellingPrice,
      lowStockThreshold,
      primaryImageIndex,
      removePublicIds,
      isActive,
    } = req.body;

    // Remove requested Cloudinary images
    let idsToRemove = [];
    if (removePublicIds) {
      idsToRemove = Array.isArray(removePublicIds)
        ? removePublicIds
        : JSON.parse(removePublicIds);
    }

    if (idsToRemove.length > 0) {
      const configured = configureCloudinary();
      await Promise.all(
        idsToRemove.map(async (id) => {
          if (String(id).startsWith('local:')) {
            const filename = String(id).replace('local:', '');
            const filePath = path.join(LOCAL_UPLOADS_DIR, filename);
            await fs.promises.unlink(filePath).catch(() => {});
          } else if (configured) {
            await deleteFromCloudinary(id);
          }
        })
      );
      product.images = product.images.filter((img) => !idsToRemove.includes(img.publicId));
    }

    // Upload newly added images
    const newlyUploaded = await uploadFilesIfAny(req.files);
    if (newlyUploaded.length > 0) {
      product.images.push(...newlyUploaded);
    }

    if (brand !== undefined) product.brand = brand;
    if (model !== undefined) product.model = model;
    if (RAM !== undefined) product.RAM = RAM;
    if (storage !== undefined) product.storage = storage;
    if (color !== undefined) product.color = color;
    if (description !== undefined) product.description = description;
    if (specifications !== undefined) {
      product.specifications = parseSpecifications(specifications);
    }
    if (MRP !== undefined) product.MRP = Number(MRP);
    if (purchaseCost !== undefined) product.purchaseCost = Number(purchaseCost);
    if (sellingPrice !== undefined) product.sellingPrice = Number(sellingPrice);
    if (lowStockThreshold !== undefined) {
      product.lowStockThreshold = Math.max(0, Number(lowStockThreshold));
    }
    if (isActive !== undefined) {
      product.isActive = isActive === true || isActive === 'true';
    }
    if (primaryImageIndex !== undefined) {
      const idx = Number(primaryImageIndex);
      product.primaryImageIndex =
        idx >= 0 && idx < product.images.length ? idx : 0;
    } else if (product.primaryImageIndex >= product.images.length) {
      product.primaryImageIndex = 0;
    }

    await product.save();

    return res.status(200).json({
      success: true,
      product,
    });
  } catch (err) {
    return next(err);
  }
}

async function archiveProduct(req, res, next) {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!product) {
      return next(new ApiError(404, 'Product not found.'));
    }

    return res.status(200).json({
      success: true,
      message: 'Product archived successfully. Historical sales remain preserved.',
      product,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  archiveProduct,
};
