import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { createOrder, getOrderById, getOrdersByUser } from '../controllers/orderController.js';

export default function orderRoutes(io) {
  const router = Router();

  router.post('/create', authRequired, createOrder(io));
  router.get('/user/:userId', authRequired, getOrdersByUser);
  router.get('/:id', authRequired, getOrderById);

  return router;
}

