const express = require('express');
const {
  getInventoryOverview,
  addStock,
  adjustStock,
  getStockHistory,
} = require('../controllers/inventoryController');
const { protect } = require('../middleware/authMiddleware');
const { requireAdmin } = require('../middleware/adminMiddleware');
const {
  validateAddStock,
  validateAdjustStock,
} = require('../middleware/validationMiddleware');

const router = express.Router();

router.use(protect, requireAdmin);

router.get('/', getInventoryOverview);
router.post('/add-stock', validateAddStock, addStock);
router.post('/adjust-stock', validateAdjustStock, adjustStock);
router.get('/history', getStockHistory);

module.exports = router;
