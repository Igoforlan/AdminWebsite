const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const app = express();
const server = http.createServer(app);
const io = socketIo(server);

app.use(express.static('public')); // Serve file statis

io.on('connection', (socket) => {
    console.log('User connected:', socket.id);
    
    // Relay stream dari user ke admin
    socket.on('stream', (data) => {
        socket.broadcast.emit('stream', data); // Kirim ke semua kecuali sender
    });
    
    // Relay lokasi
    socket.on('location', (data) => {
        socket.broadcast.emit('location', data);
    });
    
    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

server.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});