const { Server } = require("socket.io");

const io = new Server(8000, {
    cors: {
        origin: "*"
    }
});

const users = {};

console.log("Socket.IO Server started on port 8000");

io.on("connection", (socket) => {

    console.log("Client Connected:", socket.id);

    socket.on("new-user-joined", (name) => {
        users[socket.id] = name;
        console.log(name + " joined");

        socket.broadcast.emit("user-joined", name);
    });

    socket.on("send", (message) => {
        socket.broadcast.emit("receive", {
            message: message,
            name: users[socket.id]
        });
    });

    socket.on("disconnect", () => {
        socket.broadcast.emit("left", users[socket.id]);
        delete users[socket.id];
    });

});