import { z } from 'zod';
import { prisma } from '../config/prisma.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { created, fail, ok } from '../utils/response.js';
import { createRazorpayOrder } from '../services/razorpayService.js';
import { scheduleOrderStatusFlow } from '../services/orderStatusService.js';

const createOrderSchema = z.object({
  payment_method: z.enum(['COD', 'UPI', 'CARD', 'RAZORPAY', 'PAYPAL']).default('COD'),
  address: z.object({
    name: z.string().min(2),
    phone: z.string().min(10),
    addressLine1: z.string().min(6),
    landmark: z.string().optional(),
    city: z.string().min(2),
    pincode: z.string().min(5),
  }),
  cart_items: z
    .array(
      z.object({
        menu_item_id: z.string().min(1),
        quantity: z.number().int().min(1).max(20),
      })
    )
    .min(1),
});

export const createOrder = (io) =>
  asyncHandler(async (req, res) => {
    const parsed = createOrderSchema.safeParse(req.body);
    if (!parsed.success) return fail(res, 400, 'Invalid input', parsed.error.flatten());

    const userId = req.user?.sub;
    if (!userId) return fail(res, 401, 'Unauthorized');

    const { cart_items, payment_method, address } = parsed.data;
    const ids = cart_items.map((c) => c.menu_item_id);

    const menuItems = await prisma.menuItem.findMany({
      where: { id: { in: ids } },
      select: { id: true, price: true, name: true, image: true, restaurantId: true },
    });

    if (menuItems.length !== ids.length) {
      return fail(res, 400, 'One or more menu items not found');
    }

    const priceById = new Map(menuItems.map((m) => [m.id, m.price]));
    const itemById = new Map(menuItems.map((m) => [m.id, m]));
    const totalAmount = cart_items.reduce(
      (sum, i) => sum + (priceById.get(i.menu_item_id) || 0) * i.quantity,
      0
    );

    const subtotalAmount = totalAmount;
    const deliveryFee = subtotalAmount >= 299 ? 0 : 25;
    const taxes = Math.round(subtotalAmount * 0.05);
    const grandTotal = subtotalAmount + deliveryFee + taxes;

    const order = await prisma.$transaction(async (tx) => {
      const o = await tx.order.create({
        data: {
          userId,
          subtotalAmount,
          deliveryFee,
          taxes,
          grandTotal,
          status: 'PLACED',
          paymentStatus: payment_method === 'COD' ? 'PENDING' : 'PENDING',
          deliveryName: address.name,
          deliveryPhone: address.phone,
          deliveryAddress: address.addressLine1,
          deliveryLandmark: address.landmark || null,
          deliveryCity: address.city,
          deliveryPincode: address.pincode,
          items: {
            create: cart_items.map((i) => {
              const it = itemById.get(i.menu_item_id);
              return {
                menuItemId: i.menu_item_id,
                quantity: i.quantity,
                price: priceById.get(i.menu_item_id),
                nameSnapshot: it?.name || 'Item',
                imageSnapshot: it?.image || null,
              };
            }),
          },
          payment: {
            create: {
              paymentMethod: payment_method,
              paymentStatus: payment_method === 'COD' ? 'PENDING' : 'PENDING',
            },
          },
        },
        include: {
          items: {
            select: {
              id: true,
              menuItemId: true,
              quantity: true,
              price: true,
              nameSnapshot: true,
              imageSnapshot: true,
            },
          },
          payment: true,
        },
      });

      return o;
    });

    // schedule status updates + websocket emits
    scheduleOrderStatusFlow({ orderId: order.id, io });

    let razorpay = null;
    if (payment_method === 'RAZORPAY') {
      const rpOrder = await createRazorpayOrder({
        amountInPaise: grandTotal * 100,
        receipt: `order_${order.id}`,
      });

      await prisma.payment.update({
        where: { orderId: order.id },
        data: { razorpayOrderId: rpOrder.id, paymentStatus: 'PENDING' },
      });

      razorpay = {
        razorpay_order_id: rpOrder.id,
        amount: rpOrder.amount,
        currency: rpOrder.currency,
        key_id: process.env.RAZORPAY_KEY_ID,
      };
    }

    return created(res, { order, razorpay }, 'Order created');
  });

export const getOrderById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const userId = req.user?.sub;
  if (!userId) return fail(res, 401, 'Unauthorized');

  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      items: true,
      payment: true,
      user: { select: { id: true, name: true, email: true } },
    },
  });

  if (!order) return fail(res, 404, 'Order not found');
  if (order.userId !== userId) return fail(res, 403, 'Forbidden');

  return ok(res, order, 'Order');
});

export const getOrdersByUser = asyncHandler(async (req, res) => {
  const { userId } = req.params;
  const requester = req.user?.sub;
  if (!requester) return fail(res, 401, 'Unauthorized');
  if (requester !== userId) return fail(res, 403, 'Forbidden');

  const orders = await prisma.order.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    include: {
      items: true,
      payment: true,
    },
  });

  return ok(res, orders, 'User orders');
});

