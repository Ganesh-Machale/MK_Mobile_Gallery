const Product = require('../models/Product');
const Sale = require('../models/Sale');

async function getDashboardStats(req, res, next) {
  try {
    const [productStats, salesStats] = await Promise.all([
      Product.aggregate([
        { $match: { isActive: true } },
        {
          $group: {
            _id: null,
            totalProducts: { $sum: 1 },
            totalAvailableStock: { $sum: '$stock' },
            outOfStockProducts: {
              $sum: { $cond: [{ $eq: ['$stock', 0] }, 1, 0] },
            },
            lowStockProducts: {
              $sum: {
                $cond: [
                  {
                    $and: [
                      { $gt: ['$stock', 0] },
                      { $lte: ['$stock', { $ifNull: ['$lowStockThreshold', 2] }] },
                    ],
                  },
                  1,
                  0,
                ],
              },
            },
          },
        },
      ]),
      Sale.aggregate([
        {
          $group: {
            _id: null,
            totalUnitsSold: { $sum: '$quantity' },
            totalSalesRevenue: { $sum: { $multiply: ['$soldPrice', '$quantity'] } },
            totalProfit: {
              $sum: {
                $multiply: [
                  { $subtract: ['$soldPrice', '$purchaseCostAtSale'] },
                  '$quantity',
                ],
              },
            },
          },
        },
      ]),
    ]);

    const p = productStats[0] || {
      totalProducts: 0,
      totalAvailableStock: 0,
      lowStockProducts: 0,
      outOfStockProducts: 0,
    };

    const s = salesStats[0] || {
      totalUnitsSold: 0,
      totalSalesRevenue: 0,
      totalProfit: 0,
    };

    return res.status(200).json({
      success: true,
      stats: {
        totalProducts: p.totalProducts,
        totalAvailableStock: p.totalAvailableStock,
        lowStockProducts: p.lowStockProducts,
        outOfStockProducts: p.outOfStockProducts,
        totalUnitsSold: s.totalUnitsSold,
        totalSalesRevenue: s.totalSalesRevenue,
        totalProfit: s.totalProfit,
      },
    });
  } catch (err) {
    return next(err);
  }
}

async function getSalesOverview(req, res, next) {
  try {
    const [monthlyRevenue, topBrands, inventoryByBrand] = await Promise.all([
      Sale.aggregate([
        {
          $group: {
            _id: {
              year: { $year: '$soldAt' },
              month: { $month: '$soldAt' },
            },
            revenue: { $sum: { $multiply: ['$soldPrice', '$quantity'] } },
            unitsSold: { $sum: '$quantity' },
          },
        },
        { $sort: { '_id.year': 1, '_id.month': 1 } },
        { $limit: 12 },
      ]),
      Sale.aggregate([
        {
          $group: {
            _id: '$productSnapshot.brand',
            unitsSold: { $sum: '$quantity' },
            revenue: { $sum: { $multiply: ['$soldPrice', '$quantity'] } },
          },
        },
        { $sort: { unitsSold: -1 } },
        { $limit: 8 },
      ]),
      Product.aggregate([
        { $match: { isActive: true } },
        {
          $group: {
            _id: '$brand',
            totalStock: { $sum: '$stock' },
            modelsCount: { $sum: 1 },
          },
        },
        { $sort: { totalStock: -1 } },
      ]),
    ]);

    const monthNames = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
    ];

    const formattedMonthly = monthlyRevenue.map((item) => ({
      label: `${monthNames[item._id.month - 1]} ${item._id.year}`,
      revenue: item.revenue,
      unitsSold: item.unitsSold,
    }));

    const formattedBrands = topBrands.map((item) => ({
      brand: item._id,
      unitsSold: item.unitsSold,
      revenue: item.revenue,
    }));

    const formattedInventory = inventoryByBrand.map((item) => ({
      brand: item._id,
      totalStock: item.totalStock,
      modelsCount: item.modelsCount,
    }));

    return res.status(200).json({
      success: true,
      overview: {
        monthlyRevenue: formattedMonthly,
        topSellingBrands: formattedBrands,
        inventoryOverview: formattedInventory,
      },
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getDashboardStats,
  getSalesOverview,
};
