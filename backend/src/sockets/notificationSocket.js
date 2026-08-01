let io;

export const initNotificationSocket = (socketIoInstance) => {
  io = socketIoInstance;
  io.on('connection', (socket) => {
    console.log(`Client terhubung ke WebSocket: ${socket.id}`);
    
    socket.on('disconnect', () => {
      console.log(`Client terputus: ${socket.id}`);
    });
  });
};

export const broadcastNotification = (notificationData) => {
  if (io) {
    io.emit('new_notification', notificationData);
  }
};