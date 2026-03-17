import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { paypalCapture, paypalCreate, verifyPayment } from '../controllers/paymentController.js';

const router = Router();

router.post('/verify', authRequired, verifyPayment);
router.post('/paypal/create', authRequired, paypalCreate);
router.post('/paypal/capture', authRequired, paypalCapture);

export default router;

