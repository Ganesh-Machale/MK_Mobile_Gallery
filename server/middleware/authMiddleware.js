const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const ApiError = require('../utils/ApiError');

const TOKEN_COOKIE_NAME = 'mk_admin_token';

async function resolveAdminFromToken(req) {
  const token = req.cookies?.[TOKEN_COOKIE_NAME];
  if (!token) return null;

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new ApiError(500, 'JWT_SECRET is not configured on the server.');
  }

  const decoded = jwt.verify(token, secret);
  const admin = await Admin.findById(decoded.id).select('-passwordHash');
  return admin || null;
}

async function protect(req, res, next) {
  try {
    const admin = await resolveAdminFromToken(req);
    if (!admin) {
      return next(new ApiError(401, 'Authentication required. Please log in.'));
    }
    req.admin = admin;
    return next();
  } catch {
    return next(new ApiError(401, 'Invalid or expired session. Please log in again.'));
  }
}

async function optionalAuth(req, res, next) {
  try {
    const admin = await resolveAdminFromToken(req);
    if (admin) {
      req.admin = admin;
    }
  } catch {
    // Public requests without a valid token continue as unauthenticated
  }
  return next();
}

module.exports = {
  TOKEN_COOKIE_NAME,
  protect,
  optionalAuth,
};
