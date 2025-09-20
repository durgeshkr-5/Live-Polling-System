//server.js
require('dotenv').config();
const express = require('express');
const http = require('http');
const mongoose = require('./config/db');
const { Server } = require('socket.io');
const cors = require('cors');

const pollRoutes = require('./routes/pollRoutes');
const pollSocket = require('./socket/pollSocket');

const app = express();
app.use(express.json()); // Parse JSON request bodies
app.use(cors({origin: '*'})); // Enable CORS for all origins
// REST API routes
app.use('/api/polls', pollRoutes);

// Create HTTP + WebSocket server
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }  // Allow frontend to connect
});

// Attach socket handlers
pollSocket(io);

// Start server after DB connection
const PORT = process.env.PORT || 8000;
server.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
