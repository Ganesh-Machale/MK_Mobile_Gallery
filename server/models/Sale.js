const mongoose = require('mongoose');

const saleSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer',
      required: true,
    },
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    productSnapshot: {
      brand: { type: String, required: true },
      model: { type: String, required: true },
      RAM: { type: String, required: true },
      storage: { type: String, required: true },
      color: { type: String, default: '' },
    },
    MRPAtSale: {
      type: Number,
      required: true,
      min: 0,
    },
    purchaseCostAtSale: {
      type: Number,
      required: true,
      min: 0,
    },
    soldPrice: {
      type: Number,
      required: [true, 'Sold price is required'],
      min: [1, 'Sold price must be greater than 0'],
    },
    quantity: {
      type: Number,
      required: true,
      default: 1,
      min: [1, 'Quantity must be at least 1'],
    },
    paymentMethod: {
      type: String,
      enum: ['Cash', 'UPI', 'Debit/Credit Card', 'Bank Transfer'],
      required: [true, 'Payment method is required'],
    },
    soldAt: {
      type: Date,
      default: Date.now,
    },
    recordedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

saleSchema.index({ soldAt: -1 });
saleSchema.index({ customer: 1, soldAt: -1 });
saleSchema.index({ 'productSnapshot.brand': 1, soldAt: -1 });

module.exports = mongoose.model('Sale', saleSchema);
