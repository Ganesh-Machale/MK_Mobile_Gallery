const Product = require('../models/Product');
const StockTransaction = require('../models/StockTransaction');
const ApiError = require('../utils/ApiError');

async function applyStockChange({
  productId,
  transactionType,
  quantityChange,
  reason = '',
  adminId,
  relatedSaleId = null,
  session = null,
}) {
  const numericChange = Number(quantityChange);
  if (!Number.isInteger(numericChange) || numericChange === 0) {
    throw new ApiError(400, 'Quantity change must be a non-zero integer.');
  }

  const queryFilter = { _id: productId };
  if (numericChange < 0) {
    queryFilter.stock = { $gte: Math.abs(numericChange) };
  }

  const existing = await Product.findById(productId).session(session);
  if (!existing) {
    throw new ApiError(404, 'Product not found.');
  }

  if (numericChange < 0 && existing.stock < Math.abs(numericChange)) {
    throw new ApiError(
      400,
      `Insufficient stock. Available: ${existing.stock}, requested reduction: ${Math.abs(numericChange)}.`
    );
  }

  const updatedProduct = await Product.findOneAndUpdate(
    queryFilter,
    { $inc: { stock: numericChange } },
    { new: true, session }
  );

  if (!updatedProduct) {
    throw new ApiError(400, 'Unable to update stock due to insufficient available quantity.');
  }

  const previousStock = updatedProduct.stock - numericChange;

  const [transaction] = await StockTransaction.create(
    [
      {
        product: updatedProduct._id,
        transactionType,
        quantityChange: numericChange,
        previousStock,
        updatedStock: updatedProduct.stock,
        reason,
        relatedSale: relatedSaleId,
        recordedBy: adminId,
      },
    ],
    { session }
  );

  return { product: updatedProduct, transaction };
}

module.exports = {
  applyStockChange,
};
