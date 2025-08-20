// src/routes/orders.js
const express = require('express');
const OrderController = require('../controllers/OrderController');
const { validateOrder } = require('../middleware/validation');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();
const orderController = new OrderController();

router.get('/', protect, orderController.getUserOrders);
router.get('/:id', protect, orderController.getOrder);
router.post('/', protect, validateOrder, orderController.createOrder);

// Admin routes
router.get('/admin/all', protect, authorize('admin'), orderController.getAllOrders);
router.put('/:id/status', protect, authorize('admin'), orderController.updateOrderStatus);

module.exports = router;