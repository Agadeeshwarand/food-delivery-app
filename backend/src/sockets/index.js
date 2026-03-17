export function registerSockets(io) {
  io.on('connection', (socket) => {
    socket.on('subscribeOrder', ({ orderId }) => {
      if (typeof orderId === 'string' && orderId.length > 0) {
        socket.join(`order:${orderId}`);
      }
    });

    socket.on('unsubscribeOrder', ({ orderId }) => {
      if (typeof orderId === 'string' && orderId.length > 0) {
        socket.leave(`order:${orderId}`);
      }
    });
  });
}

