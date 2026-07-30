const express = require('express');
const router  = express.Router();

const {
  placeOrder, getMyOrders,
  getOrderById, updateOrderStatus
} = require('../controllers/orderController');

const { protect, adminOnly } = require('../middleware/authMiddleware');

// User routes — specific routes MUST come before parameterized routes
router.post('/',               protect, placeOrder);
router.get('/my-orders',       protect, getMyOrders);  // More specific, must be before /:id
router.get('/:id',             protect, getOrderById);  // Catch-all param route last

// Admin only
router.put('/:id/status',      protect, adminOnly, updateOrderStatus);

module.exports = router;