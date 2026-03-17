import { prisma } from '../config/prisma.js';

// NOTE: In production use a job queue (BullMQ/RabbitMQ).
// This in-memory scheduler is a simple demo matching requirements.
export function scheduleOrderStatusFlow({ orderId, io }) {
  const updates = [
    { afterMs: 10_000, status: 'PREPARING' },
    { afterMs: 20_000, status: 'OUT_FOR_DELIVERY' },
    { afterMs: 30_000, status: 'DELIVERED' },
  ];

  for (const u of updates) {
    setTimeout(async () => {
      try {
        const updated = await prisma.order.update({
          where: { id: orderId },
          data: { status: u.status },
        });
        io?.to(`order:${orderId}`).emit('orderStatusUpdate', {
          orderId,
          status: updated.status,
          updatedAt: updated.updatedAt,
        });
      } catch {
        // ignore failures (order deleted, db down, etc.)
      }
    }, u.afterMs);
  }
}

