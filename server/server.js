const express = require('express');
const http = require('http');
const path = require('path');
const os = require('os');
const { WebSocketServer } = require('ws');

const PORT = 3000;

// Serve the files in the public folder (the simulation page)
const app = express();
app.use(express.static(path.join(__dirname, '..', 'public')));

const server = http.createServer(app);

// WebSocket server runs on the same port
const wss = new WebSocketServer({ server });

wss.on('connection', (socket) => {
  console.log('A device connected');

  // When one device sends a message, forward it to all other devices
  socket.on('message', (data) => {
    wss.clients.forEach((client) => {
      if (client !== socket && client.readyState === 1) {
        client.send(data.toString());
      }
    });
  });

  socket.on('close', () => {
    console.log('A device disconnected');
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('Server is running. Open these addresses:');
  console.log('  Laptop: http://localhost:' + PORT);

  // Find this computer's local network address for your phone
  const nets = os.networkInterfaces();
  for (const name in nets) {
    for (const net of nets[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        console.log('  Phone:  http://' + net.address + ':' + PORT);
      }
    }
  }
});