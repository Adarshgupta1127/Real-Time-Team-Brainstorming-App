export const setupSockets = (io) => {
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("new-idea", (idea) => {
      io.emit("new-idea", idea);
    });

    socket.on("vote-idea", (data) => {
      io.emit("vote-idea", data);
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });
};
