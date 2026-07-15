import express from 'express';
import OrderController from '../controllers/orderController.js';

const router = express.Router();

router.post('/create-order', OrderController.createOrder);
router.get('/order-items/:id',OrderController.getOrderItemsByOrderId);

export default router;