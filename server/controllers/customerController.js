const Customer = require('../models/Customer');
const Sale = require('../models/Sale');
const ApiError = require('../utils/ApiError');

async function getCustomers(req, res, next) {
  try {
    const { search } = req.query;
    const match = {};

    if (search && String(search).trim()) {
      const regex = { $regex: String(search).trim(), $options: 'i' };
      match.$or = [{ name: regex }, { phoneNumber: regex }];
    }

    const customers = await Customer.aggregate([
      { $match: match },
      {
        $lookup: {
          from: 'sales',
          localField: '_id',
          foreignField: 'customer',
          as: 'sales',
        },
      },
      {
        $addFields: {
          totalPurchases: { $size: '$sales' },
          totalSpent: {
            $sum: {
              $map: {
                input: '$sales',
                as: 's',
                in: { $multiply: ['$$s.soldPrice', '$$s.quantity'] },
              },
            },
          },
          lastPurchaseAt: { $max: '$sales.soldAt' },
        },
      },
      { $project: { sales: 0 } },
      { $sort: { createdAt: -1 } },
    ]);

    return res.status(200).json({
      success: true,
      count: customers.length,
      customers,
    });
  } catch (err) {
    return next(err);
  }
}

async function getCustomerById(req, res, next) {
  try {
    const customer = await Customer.findById(req.params.id).lean();
    if (!customer) {
      return next(new ApiError(404, 'Customer not found.'));
    }

    const purchases = await Sale.find({ customer: customer._id })
      .sort({ soldAt: -1 })
      .lean();

    const totalSpent = purchases.reduce(
      (sum, item) => sum + item.soldPrice * item.quantity,
      0
    );

    return res.status(200).json({
      success: true,
      customer: {
        ...customer,
        totalPurchases: purchases.length,
        totalSpent,
      },
      purchases,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getCustomers,
  getCustomerById,
};
