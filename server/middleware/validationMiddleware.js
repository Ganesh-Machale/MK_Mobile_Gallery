const mongoose = require('mongoose');
const ApiError = require('../utils/ApiError');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_DIGITS_REGEX = /^\d{7,15}$/;
const VALID_PAYMENT_METHODS = ['Cash', 'UPI', 'Debit/Credit Card', 'Bank Transfer'];
const VALID_ADJUSTMENT_TYPES = ['RETURN', 'DAMAGED', 'MANUAL_ADJUSTMENT'];

function validateObjectId(paramName = 'id') {
  return (req, res, next) => {
    const value = req.params[paramName];
    if (!mongoose.Types.ObjectId.isValid(value)) {
      return next(new ApiError(400, `Invalid ${paramName} format.`));
    }
    return next();
  };
}

function validateLogin(req, res, next) {
  const { email, password } = req.body || {};

  if (!email || !EMAIL_REGEX.test(String(email).trim())) {
    return next(new ApiError(400, 'Please provide a valid email address.'));
  }

  if (!password || typeof password !== 'string') {
    return next(new ApiError(400, 'Password is required.'));
  }

  return next();
}

function validateChangePassword(req, res, next) {
  const { currentPassword, newPassword } = req.body || {};

  if (!currentPassword || typeof currentPassword !== 'string') {
    return next(new ApiError(400, 'Current password is required.'));
  }

  if (!newPassword || typeof newPassword !== 'string' || newPassword.length < 8) {
    return next(new ApiError(400, 'New password must be at least 8 characters long.'));
  }

  if (currentPassword === newPassword) {
    return next(new ApiError(400, 'New password must be different from your current password.'));
  }

  return next();
}

function validateCreateProduct(req, res, next) {
  const {
    brand,
    model,
    RAM,
    storage,
    color,
    MRP,
    purchaseCost,
    sellingPrice,
    stock,
    lowStockThreshold,
  } = req.body || {};

  const requiredStrings = { brand, model, RAM, storage, color };
  for (const [field, value] of Object.entries(requiredStrings)) {
    if (!value || !String(value).trim()) {
      return next(new ApiError(400, `${field} is required.`));
    }
  }

  const numericFields = { MRP, purchaseCost, sellingPrice };
  for (const [field, value] of Object.entries(numericFields)) {
    const num = Number(value);
    if (value === undefined || value === '' || Number.isNaN(num) || num < 0) {
      return next(new ApiError(400, `${field} must be a valid non-negative number.`));
    }
  }

  if (stock !== undefined && stock !== '') {
    const numStock = Number(stock);
    if (!Number.isInteger(numStock) || numStock < 0) {
      return next(new ApiError(400, 'Initial stock must be a non-negative integer.'));
    }
  }

  if (lowStockThreshold !== undefined && lowStockThreshold !== '') {
    const threshold = Number(lowStockThreshold);
    if (!Number.isInteger(threshold) || threshold < 0) {
      return next(new ApiError(400, 'Low stock threshold must be a non-negative integer.'));
    }
  }

  return next();
}

function validateUpdateProduct(req, res, next) {
  const {
    MRP,
    purchaseCost,
    sellingPrice,
    lowStockThreshold,
    primaryImageIndex,
    removePublicIds,
  } = req.body || {};

  const optionalNonNegativeNumbers = { MRP, purchaseCost, sellingPrice };
  for (const [field, value] of Object.entries(optionalNonNegativeNumbers)) {
    if (value !== undefined && value !== '') {
      const num = Number(value);
      if (Number.isNaN(num) || num < 0) {
        return next(new ApiError(400, `${field} must be a valid non-negative number.`));
      }
    }
  }

  if (lowStockThreshold !== undefined && lowStockThreshold !== '') {
    const threshold = Number(lowStockThreshold);
    if (!Number.isInteger(threshold) || threshold < 0) {
      return next(new ApiError(400, 'Low stock threshold must be a non-negative integer.'));
    }
  }

  if (primaryImageIndex !== undefined && primaryImageIndex !== '') {
    const idx = Number(primaryImageIndex);
    if (!Number.isInteger(idx) || idx < 0) {
      return next(new ApiError(400, 'primaryImageIndex must be a non-negative integer.'));
    }
  }

  if (typeof removePublicIds === 'string' && removePublicIds.trim()) {
    try {
      const parsed = JSON.parse(removePublicIds);
      if (!Array.isArray(parsed)) {
        return next(new ApiError(400, 'removePublicIds must be a JSON array.'));
      }
    } catch {
      return next(new ApiError(400, 'removePublicIds must be valid JSON.'));
    }
  }

  return next();
}

function validateCreateSale(req, res, next) {
  const {
    productId,
    customerName,
    customerPhone,
    soldPrice,
    quantity = 1,
    paymentMethod,
  } = req.body || {};

  if (!productId || !mongoose.Types.ObjectId.isValid(productId)) {
    return next(new ApiError(400, 'A valid productId is required.'));
  }

  if (!customerName || !String(customerName).trim()) {
    return next(new ApiError(400, 'Customer name is required.'));
  }

  const digitsOnly = String(customerPhone || '').replace(/[\s\-+()]/g, '');
  if (!PHONE_DIGITS_REGEX.test(digitsOnly)) {
    return next(new ApiError(400, 'Please provide a valid customer phone number (7–15 digits).'));
  }

  const numPrice = Number(soldPrice);
  if (Number.isNaN(numPrice) || numPrice <= 0) {
    return next(new ApiError(400, 'Sold price must be greater than 0.'));
  }

  const numQty = Number(quantity);
  if (!Number.isInteger(numQty) || numQty < 1) {
    return next(new ApiError(400, 'Quantity must be an integer of at least 1.'));
  }

  if (!VALID_PAYMENT_METHODS.includes(paymentMethod)) {
    return next(
      new ApiError(400, `Payment method must be one of: ${VALID_PAYMENT_METHODS.join(', ')}.`)
    );
  }

  return next();
}

function validateAddStock(req, res, next) {
  const { productId, quantity } = req.body || {};

  if (!productId || !mongoose.Types.ObjectId.isValid(productId)) {
    return next(new ApiError(400, 'A valid productId is required.'));
  }

  const numQty = Number(quantity);
  if (!Number.isInteger(numQty) || numQty < 1) {
    return next(new ApiError(400, 'Quantity must be a positive integer.'));
  }

  return next();
}

function validateAdjustStock(req, res, next) {
  const { productId, transactionType, quantityChange } = req.body || {};

  if (!productId || !mongoose.Types.ObjectId.isValid(productId)) {
    return next(new ApiError(400, 'A valid productId is required.'));
  }

  if (!VALID_ADJUSTMENT_TYPES.includes(transactionType)) {
    return next(
      new ApiError(
        400,
        `transactionType must be one of: ${VALID_ADJUSTMENT_TYPES.join(', ')}.`
      )
    );
  }

  const numChange = Number(quantityChange);
  if (!Number.isInteger(numChange) || numChange === 0) {
    return next(new ApiError(400, 'quantityChange must be a non-zero integer.'));
  }

  return next();
}

function validateRegisterUser(req, res, next) {
  const { name, email, password } = req.body || {};

  if (!name || !String(name).trim()) {
    return next(new ApiError(400, 'Name is required.'));
  }

  if (!email || !EMAIL_REGEX.test(String(email).trim())) {
    return next(new ApiError(400, 'Please provide a valid email address.'));
  }

  if (!password || typeof password !== 'string' || password.length < 8) {
    return next(new ApiError(400, 'Password must be at least 8 characters long.'));
  }

  return next();
}

module.exports = {
  validateObjectId,
  validateLogin,
  validateRegisterUser,
  validateChangePassword,
  validateCreateProduct,
  validateUpdateProduct,
  validateCreateSale,
  validateAddStock,
  validateAdjustStock,
};
