const express = require('express');
const {
  recordSale,
  getSales,
  getSaleById,
} = require('../controllers/salesController');
const { protect } = require('../middleware/authMiddleware');
const { requireAdmin } = require('../middleware/adminMiddleware');
const {
  validateObjectId,
  validateCreateSale,
} = require('../middleware/validationMiddleware');

const router = express.Router();

router.use(protect, requireAdmin);

router.post('/', validateCreateSale, recordSale);
router.get('/', getSales);
router.get('/:id', validateObjectId('id'), getSaleById);

module.exports = router;
