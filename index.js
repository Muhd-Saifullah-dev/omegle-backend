import http from "http";
import { Server } from "socket.io";
import dotenv from "dotenv";
dotenv.config();
const port = process.env.PORT || 3001;

const server = http.createServer();

const io = new Server(server, { cors: { origin: "*" } });

io.on("connection", (socket) => {
  console.log("socket id::", socket.id);
  socket.on("name", (data) => {
    console.log(data);
  });
});

server.listen(port, () => console.log("server is running at port ", port));
