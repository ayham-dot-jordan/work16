const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

io.on("connection", (socket) => {
  console.log("A user connected");

  socket.on("join_room", (data) => {
    socket.join(data.room);

    socket.to(data.room).emit("room_message", data.username + " joined the room");
  });

  socket.on("send_message", (data) => {
    io.to(data.room).emit("receive_message", {
      username: data.username,
      text: data.text
    });
  });

  socket.on("disconnect", () => {
    console.log("A user disconnected");
  });
});

server.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});