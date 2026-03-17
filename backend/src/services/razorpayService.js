import Razorpay from 'razorpay';
import crypto from 'crypto';
import { env } from '../config/env.js';

export function getRazorpayClient() {
  if (!env.razorpayKeyId || !env.razorpayKeySecret) {
    const err = new Error('Razorpay credentials not configured');
    err.status = 500;
    throw err;
  }
  return new Razorpay({ key_id: env.razorpayKeyId, key_secret: env.razorpayKeySecret });
}

export async function createRazorpayOrder({ amountInPaise, receipt }) {
  const razorpay = getRazorpayClient();
  return await razorpay.orders.create({
    amount: amountInPaise,
    currency: 'INR',
    receipt,
    payment_capture: 1,
  });
}

export function verifyRazorpaySignature({ razorpayOrderId, razorpayPaymentId, razorpaySignature }) {
  if (!env.razorpayKeySecret) return false;
  const body = `${razorpayOrderId}|${razorpayPaymentId}`;
  const expected = crypto.createHmac('sha256', env.razorpayKeySecret).update(body).digest('hex');
  return expected === razorpaySignature;
}

