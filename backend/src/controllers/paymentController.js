import { z } from 'zod';
import { prisma } from '../config/prisma.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { fail, ok } from '../utils/response.js';
import { verifyRazorpaySignature } from '../services/razorpayService.js';
import { capturePaypalOrder, createPaypalOrder } from '../services/paypalService.js';

const verifySchema = z.object({
  order_id: z.string().min(1),
  razorpay_order_id: z.string().min(1),
  razorpay_payment_id: z.string().min(1),
  razorpay_signature: z.string().min(1),
});

export const verifyPayment = asyncHandler(async (req, res) => {
  const parsed = verifySchema.safeParse(req.body);
  if (!parsed.success) return fail(res, 400, 'Invalid input', parsed.error.flatten());

  const { order_id, razorpay_order_id, razorpay_payment_id, razorpay_signature } = parsed.data;

  const payment = await prisma.payment.findUnique({ where: { orderId: order_id } });
  if (!payment) return fail(res, 404, 'Payment record not found');
  if (payment.razorpayOrderId !== razorpay_order_id) return fail(res, 400, 'Order ID mismatch');

  const valid = verifyRazorpaySignature({
    razorpayOrderId: razorpay_order_id,
    razorpayPaymentId: razorpay_payment_id,
    razorpaySignature: razorpay_signature,
  });

  await prisma.$transaction(async (tx) => {
    await tx.payment.update({
      where: { orderId: order_id },
      data: {
        razorpayPaymentId: razorpay_payment_id,
        paymentStatus: valid ? 'SUCCESS' : 'FAILED',
      },
    });
    await tx.order.update({
      where: { id: order_id },
      data: { paymentStatus: valid ? 'SUCCESS' : 'FAILED' },
    });
  });

  return ok(res, { verified: valid }, valid ? 'Payment verified' : 'Payment verification failed');
});

const paypalCreateSchema = z.object({
  order_id: z.string().min(1),
});

export const paypalCreate = asyncHandler(async (req, res) => {
  const parsed = paypalCreateSchema.safeParse(req.body);
  if (!parsed.success) return fail(res, 400, 'Invalid input', parsed.error.flatten());

  const { order_id } = parsed.data;
  const userId = req.user?.sub;
  if (!userId) return fail(res, 401, 'Unauthorized');

  const order = await prisma.order.findUnique({ where: { id: order_id }, include: { payment: true } });
  if (!order) return fail(res, 404, 'Order not found');
  if (order.userId !== userId) return fail(res, 403, 'Forbidden');
  if (!order.payment) return fail(res, 400, 'Payment record missing');
  if (order.payment.paymentMethod !== 'PAYPAL') return fail(res, 400, 'Order is not PayPal');

  const pp = await createPaypalOrder({ amountInr: order.grandTotal, referenceId: `order_${order.id}` });

  await prisma.payment.update({
    where: { orderId: order.id },
    data: { paypalOrderId: pp.id, paymentStatus: 'PENDING' },
  });

  return ok(res, { paypalOrderId: pp.id }, 'PayPal order created');
});

const paypalCaptureSchema = z.object({
  order_id: z.string().min(1),
  paypal_order_id: z.string().min(1),
});

export const paypalCapture = asyncHandler(async (req, res) => {
  const parsed = paypalCaptureSchema.safeParse(req.body);
  if (!parsed.success) return fail(res, 400, 'Invalid input', parsed.error.flatten());

  const { order_id, paypal_order_id } = parsed.data;
  const userId = req.user?.sub;
  if (!userId) return fail(res, 401, 'Unauthorized');

  const payment = await prisma.payment.findUnique({ where: { orderId: order_id } });
  if (!payment) return fail(res, 404, 'Payment record not found');

  const order = await prisma.order.findUnique({ where: { id: order_id } });
  if (!order) return fail(res, 404, 'Order not found');
  if (order.userId !== userId) return fail(res, 403, 'Forbidden');
  if (payment.paymentMethod !== 'PAYPAL') return fail(res, 400, 'Order is not PayPal');
  if (payment.paypalOrderId && payment.paypalOrderId !== paypal_order_id) {
    return fail(res, 400, 'PayPal order ID mismatch');
  }

  const capture = await capturePaypalOrder({ paypalOrderId: paypal_order_id });
  const captureId =
    capture?.purchase_units?.[0]?.payments?.captures?.[0]?.id || null;

  const success = capture?.status === 'COMPLETED';

  await prisma.$transaction(async (tx) => {
    await tx.payment.update({
      where: { orderId: order_id },
      data: {
        paypalOrderId: paypal_order_id,
        paypalCaptureId: captureId,
        paymentStatus: success ? 'SUCCESS' : 'FAILED',
      },
    });
    await tx.order.update({
      where: { id: order_id },
      data: { paymentStatus: success ? 'SUCCESS' : 'FAILED' },
    });
  });

  return ok(res, { captured: success, captureId }, success ? 'Payment captured' : 'Capture failed');
});

