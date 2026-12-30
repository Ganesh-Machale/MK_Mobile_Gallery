const ApiError = require('../utils/ApiError');

function requireAdmin(req, res, next) {
  if (!req.admin || req.admin.role !== 'admin') {
    return next(new ApiError(403, 'Administrator access required.'));
  }
  return next();
}

module.exports = { requireAdmin };
