const Sale = require('../models/Sale');
const Customer = require('../models/Customer');
const ApiError = require('../utils/ApiError');
const { createSale } = require('../services/salesService');

async function recordSale(req, res, next) {
  try {
    const {
      productId,
      customerName,
      customerPhone,
      customerAddress,
      soldPrice,
      quantity = 1,
      paymentMethod,
    } = req.body;

    const result = await createSale({
      productId,
      customerName,
      customerPhone,
      customerAddress,
      soldPrice,
      quantity,
      paymentMethod,
      adminId: req.admin._id,
    });

    return res.status(201).json({
      success: true,
      message: 'Sale recorded and stock updated successfully.',
      ...result,
    });
  } catch (err) {
    return next(err);
  }
}

async function getSales(req, res, next) {
  try {
    const { search, brand, startDate, endDate } = req.query;

    const filter = {};

    if (brand && brand !== 'all') {
      filter['productSnapshot.brand'] = {
        $regex: `^${String(brand).trim()}$`,
        $options: 'i',
      };
    }

    if (startDate || endDate) {
      filter.soldAt = {};
      if (startDate) filter.soldAt.$gte = new Date(startDate);
      if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        filter.soldAt.$lte = end;
      }
    }

    if (search && String(search).trim()) {
      const regex = { $regex: String(search).trim(), $options: 'i' };
      const matchingCustomers = await Customer.find({
        $or: [{ name: regex }, { phoneNumber: regex }],
      }).select('_id');
      const customerIds = matchingCustomers.map((c) => c._id);

      filter.$or = [
        { customer: { $in: customerIds } },
        { 'productSnapshot.brand': regex },
        { 'productSnapshot.model': regex },
      ];
    }

    const sales = await Sale.find(filter)
      .populate('customer', 'name phoneNumber address')
      .populate('recordedBy', 'name email')
      .sort({ soldAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: sales.length,
      sales,
    });
  } catch (err) {
    return next(err);
  }
}

async function getSaleById(req, res, next) {
  try {
    const sale = await Sale.findById(req.params.id)
      .populate('customer', 'name phoneNumber address')
      .populate('product', 'brand model RAM storage images')
      .populate('recordedBy', 'name email')
      .lean();

    if (!sale) {
      return next(new ApiError(404, 'Sale record not found.'));
    }

    return res.status(200).json({
      success: true,
      sale,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  recordSale,
  getSales,
  getSaleById,
};
