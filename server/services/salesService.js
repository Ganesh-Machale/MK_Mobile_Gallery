const mongoose = require('mongoose');
const Product = require('../models/Product');
const Customer = require('../models/Customer');
const Sale = require('../models/Sale');
const ApiError = require('../utils/ApiError');
const { applyStockChange } = require('./inventoryService');

const VALID_PAYMENT_METHODS = ['Cash', 'UPI', 'Debit/Credit Card', 'Bank Transfer'];

async function executeSaleLogic({
  productId,
  customerName,
  customerPhone,
  customerAddress = '',
  soldPrice,
  quantity = 1,
  paymentMethod,
  adminId,
  session = null,
}) {
  const numericQty = Number(quantity);
  const numericSoldPrice = Number(soldPrice);

  if (!Number.isInteger(numericQty) || numericQty < 1) {
    throw new ApiError(400, 'Quantity must be at least 1.');
  }
  if (Number.isNaN(numericSoldPrice) || numericSoldPrice <= 0) {
    throw new ApiError(400, 'Sold price must be greater than 0.');
  }
  if (!customerName || !customerName.trim()) {
    throw new ApiError(400, 'Customer name is required.');
  }
  const normalizedPhone = String(customerPhone || '').trim();
  if (!normalizedPhone) {
    throw new ApiError(400, 'Customer phone number is required.');
  }
  if (!VALID_PAYMENT_METHODS.includes(paymentMethod)) {
    throw new ApiError(400, 'Invalid payment method.');
  }

  // Always read the authoritative product from MongoDB
  const product = await Product.findById(productId).session(session);
  if (!product) {
    throw new ApiError(404, 'Product not found.');
  }
  if (!product.isActive) {
    throw new ApiError(400, 'Archived products cannot be sold.');
  }
  if (product.stock < numericQty) {
    throw new ApiError(400, `Insufficient stock. Only ${product.stock} unit(s) available.`);
  }

  // Reuse existing customer by phone number, or create a new one
  let customer = await Customer.findOne({ phoneNumber: normalizedPhone }).session(session);
  if (!customer) {
    const [createdCustomer] = await Customer.create(
      [
        {
          name: customerName.trim(),
          phoneNumber: normalizedPhone,
          address: String(customerAddress || '').trim(),
        },
      ],
      { session }
    );
    customer = createdCustomer;
  }

  // Create permanent sale record with immutable price & product snapshots
  const [sale] = await Sale.create(
    [
      {
        customer: customer._id,
        product: product._id,
        productSnapshot: {
          brand: product.brand,
          model: product.model,
          RAM: product.RAM,
          storage: product.storage,
          color: product.color || '',
        },
        MRPAtSale: product.MRP,
        purchaseCostAtSale: product.purchaseCost,
        soldPrice: numericSoldPrice,
        quantity: numericQty,
        paymentMethod,
        soldAt: new Date(),
        recordedBy: adminId,
      },
    ],
    { session }
  );

  // Atomically reduce stock & record stock transaction
  const { product: updatedProduct, transaction } = await applyStockChange({
    productId: product._id,
    transactionType: 'SALE',
    quantityChange: -numericQty,
    reason: `Sold to ${customer.name} (${customer.phoneNumber})`,
    adminId,
    relatedSaleId: sale._id,
    session,
  });

  return { sale, customer, product: updatedProduct, stockTransaction: transaction };
}

async function createSale(payload) {
  const session = await mongoose.startSession();
  try {
    let result;
    try {
      await session.withTransaction(async () => {
        result = await executeSaleLogic({ ...payload, session });
      });
      return result;
    } catch (err) {
      // Standalone MongoDB instances without replica sets do not support transactions
      const isStandaloneError =
        err.message &&
        (err.message.includes('Transaction numbers are only allowed on a replica set') ||
          err.codeName === 'IllegalOperation');

      if (!isStandaloneError) {
        throw err;
      }

      return await executeSaleLogic({ ...payload, session: null });
    }
  } finally {
    await session.endSession();
  }
}

module.exports = {
  createSale,
};
