const http = require("http");
const express = require("express");
let app = express();
const { Server } = require("socket.io");

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,
  },
});

const userSocketMap = {};
const getReceiverSocketId=(receiver)=>{
   return  userSocketMap[receiver]
}

io.on("connection", (socket) => {
  const userId = socket.handshake.query.userId;

  if (userId != "undefined") {
    userSocketMap[userId] = socket.id;
  }

  io.emit("getOnlineUsers", Object.keys(userSocketMap));

  socket.on("disconnect", () => {
    delete userSocketMap[userId]
     io.emit("getOnlineUsers", Object.keys(userSocketMap));
  });
});

module.exports = { server, app, io, userSocketMap ,getReceiverSocketId };
