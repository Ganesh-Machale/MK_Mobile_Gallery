const express = require('express');
const {
  getCustomers,
  getCustomerById,
} = require('../controllers/customerController');
const { protect } = require('../middleware/authMiddleware');
const { requireAdmin } = require('../middleware/adminMiddleware');
const { validateObjectId } = require('../middleware/validationMiddleware');

const router = express.Router();

router.use(protect, requireAdmin);

router.get('/', getCustomers);
router.get('/:id', validateObjectId('id'), getCustomerById);

module.exports = router;
