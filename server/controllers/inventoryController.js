const Product = require('../models/Product');
const Sale = require('../models/Sale');
const StockTransaction = require('../models/StockTransaction');
const ApiError = require('../utils/ApiError');
const { applyStockChange } = require('../services/inventoryService');

async function getInventoryOverview(req, res, next) {
  try {
    const activeProducts = await Product.find({ isActive: true })
      .sort({ stock: 1, updatedAt: -1 })
      .lean();

    const totalProducts = activeProducts.length;
    const totalAvailableUnits = activeProducts.reduce((sum, p) => sum + (p.stock || 0), 0);
    const outOfStockProducts = activeProducts.filter((p) => p.stock === 0);
    const lowStockProducts = activeProducts.filter(
      (p) => p.stock > 0 && p.stock <= (p.lowStockThreshold ?? 2)
    );

    const [recentlyAddedStock, recentlySold] = await Promise.all([
      StockTransaction.find({ transactionType: 'PURCHASE' })
        .populate('product', 'brand model RAM storage')
        .sort({ createdAt: -1 })
        .limit(8)
        .lean(),
      Sale.find()
        .populate('customer', 'name phoneNumber')
        .sort({ soldAt: -1 })
        .limit(8)
        .lean(),
    ]);

    return res.status(200).json({
      success: true,
      overview: {
        totalProducts,
        totalAvailableUnits,
        lowStockCount: lowStockProducts.length,
        outOfStockCount: outOfStockProducts.length,
        lowStockProducts,
        outOfStockProducts,
        recentlyAddedStock,
        recentlySold,
        products: activeProducts,
      },
    });
  } catch (err) {
    return next(err);
  }
}

async function addStock(req, res, next) {
  try {
    const { productId, quantity, reason = 'New stock purchase' } = req.body;
    const qty = Number(quantity);

    if (!Number.isInteger(qty) || qty <= 0) {
      return next(new ApiError(400, 'Quantity to add must be a positive integer.'));
    }

    const result = await applyStockChange({
      productId,
      transactionType: 'PURCHASE',
      quantityChange: qty,
      reason,
      adminId: req.admin._id,
    });

    return res.status(200).json({
      success: true,
      message: 'Stock added successfully.',
      ...result,
    });
  } catch (err) {
    return next(err);
  }
}

async function adjustStock(req, res, next) {
  try {
    const { productId, transactionType, quantityChange, reason = '' } = req.body;
    const allowedTypes = ['RETURN', 'DAMAGED', 'MANUAL_ADJUSTMENT'];

    if (!allowedTypes.includes(transactionType)) {
      return next(
        new ApiError(
          400,
          `Invalid transactionType. Allowed: ${allowedTypes.join(', ')}.`
        )
      );
    }

    const result = await applyStockChange({
      productId,
      transactionType,
      quantityChange: Number(quantityChange),
      reason,
      adminId: req.admin._id,
    });

    return res.status(200).json({
      success: true,
      message: 'Stock adjusted successfully.',
      ...result,
    });
  } catch (err) {
    return next(err);
  }
}

async function getStockHistory(req, res, next) {
  try {
    const { productId, transactionType, limit = 100 } = req.query;
    const filter = {};

    if (productId) filter.product = productId;
    if (transactionType && transactionType !== 'all') {
      filter.transactionType = transactionType;
    }

    const transactions = await StockTransaction.find(filter)
      .populate('product', 'brand model RAM storage')
      .populate('recordedBy', 'name email')
      .populate('relatedSale', 'soldPrice quantity paymentMethod soldAt')
      .sort({ createdAt: -1 })
      .limit(Math.min(Number(limit) || 100, 300))
      .lean();

    return res.status(200).json({
      success: true,
      count: transactions.length,
      transactions,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getInventoryOverview,
  addStock,
  adjustStock,
  getStockHistory,
};
