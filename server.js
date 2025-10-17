const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

const PORT = process.env.PORT || 3000;

// Almacena mensajes en memoria
let messages = [];

// Servir archivos estáticos (index.html, css, etc.)
app.use(express.static(__dirname + "/public"));

// Socket.IO
io.on("connection", (socket) => {
  console.log("Usuario conectado");

  // Enviar mensajes existentes al nuevo usuario
  socket.emit("init", messages);

  // Recibir mensaje nuevo
  socket.on("chat message", (msg) => {
    messages.push(msg);
    io.emit("chat message", msg);
  });

  socket.on("disconnect", () => {
    console.log("Usuario desconectado");
  });
});

// Iniciar servidor
http.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
});
