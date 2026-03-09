const express = require('express');
const router = express.Router();
const { getOrders, addOrder, updateOrderStatus } = require('../controllers/orderController');
const { authenticate, authorizeAdmin } = require('../middleware/auth');

router.get('/', authenticate, authorizeAdmin, getOrders);
router.post('/', addOrder);
router.put('/:id/status', authenticate, authorizeAdmin, updateOrderStatus);

module.exports = router;