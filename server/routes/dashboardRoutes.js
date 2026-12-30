const express = require('express');
const {
  getDashboardStats,
  getSalesOverview,
} = require('../controllers/dashboardController');
const { protect } = require('../middleware/authMiddleware');
const { requireAdmin } = require('../middleware/adminMiddleware');

const router = express.Router();

router.use(protect, requireAdmin);

router.get('/stats', getDashboardStats);
router.get('/sales-overview', getSalesOverview);

module.exports = router;
