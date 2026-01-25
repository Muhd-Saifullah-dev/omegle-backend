import http from "http";
import { Server } from "socket.io";
import dotenv from "dotenv";
dotenv.config();
import { v4 as uuid } from "uuid";
const port = process.env.PORT || 3001;

const server = http.createServer();

const io = new Server(server, { cors: { origin: "*" } });

const waitingQue = [];
const activePairs = new Map();
io.on("connection", (socket) => {
  console.log("socket id::", socket.id);

  if (waitingQue.includes(socket.id)) return;
  socket.on("start", () => {
    if (waitingQue.length > 0) {
      const partner = waitingQue.shift();
      const roomId = uuid();
      activePairs.set(socket.id, partner);
      activePairs.set(partner.socket.id);
      socket.emit("matched", { roomId });
      socket.to(partner).emit("matched", { roomId });
    } else {
      waitingQue.push(socket.id);
    }
  });

  socket.on("disconnect", () => {
    console.log("disconnect socket", socket.id);
  });
});

server.listen(port, () => console.log("server is running at port ", port));
