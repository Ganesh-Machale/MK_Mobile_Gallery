const express = require('express');
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  archiveProduct,
} = require('../controllers/productController');
const { protect, optionalAuth } = require('../middleware/authMiddleware');
const { requireAdmin } = require('../middleware/adminMiddleware');
const { upload } = require('../middleware/uploadMiddleware');
const {
  validateObjectId,
  validateCreateProduct,
  validateUpdateProduct,
} = require('../middleware/validationMiddleware');

const router = express.Router();

router.get('/', optionalAuth, getProducts);
router.get('/:id', validateObjectId('id'), optionalAuth, getProductById);

router.post(
  '/',
  protect,
  requireAdmin,
  upload.array('images', 6),
  validateCreateProduct,
  createProduct
);
router.put(
  '/:id',
  protect,
  requireAdmin,
  validateObjectId('id'),
  upload.array('images', 6),
  validateUpdateProduct,
  updateProduct
);
router.delete(
  '/:id',
  protect,
  requireAdmin,
  validateObjectId('id'),
  archiveProduct
);

module.exports = router;
