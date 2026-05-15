import 'dotenv/config';
import express from 'express';
import http from 'http';
import cors from 'cors';
import { randomUUID } from 'crypto';
import { Server } from 'socket.io';

const PORT = process.env.PORT || 4000;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';
const MAX_HISTORY_LENGTH = 100;
const allowedOrigins = [CLIENT_URL, 'http://localhost:5173', 'http://127.0.0.1:5173'];

const app = express();
const server = http.createServer(app);

app.use(
  cors({
    origin: allowedOrigins,
    methods: ['GET', 'POST'],
  }),
);

app.use(express.json());

app.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'realtime-chat-backend',
  });
});

const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    methods: ['GET', 'POST'],
  },
});

const users = new Map();
const messageHistory = [];

// Keep the public user payload small before broadcasting presence updates.
const getOnlineUsers = () =>
  Array.from(users.values()).map((user) => ({
    id: user.id,
    username: user.username,
    avatarColor: user.avatarColor,
    joinedAt: user.joinedAt,
  }));

const createSystemMessage = (text) => ({
  id: randomUUID(),
  type: 'system',
  text,
  timestamp: new Date().toISOString(),
});

const addMessageToHistory = (message) => {
  messageHistory.push(message);

  // In-memory history keeps the demo fast while preventing unbounded growth.
  if (messageHistory.length > MAX_HISTORY_LENGTH) {
    messageHistory.shift();
  }
};

io.on('connection', (socket) => {
  socket.on('user:join', ({ username, avatarColor }) => {
    const cleanUsername = String(username || 'Guest').trim().slice(0, 24) || 'Guest';
    const user = {
      id: socket.id,
      username: cleanUsername,
      avatarColor: avatarColor || '#2563eb',
      joinedAt: new Date().toISOString(),
    };

    users.set(socket.id, user);

    // New users receive existing history; everyone receives the latest roster.
    socket.emit('chat:history', messageHistory);
    io.emit('users:update', getOnlineUsers());

    const joinMessage = createSystemMessage(`${user.username} joined the chat`);
    addMessageToHistory(joinMessage);
    socket.broadcast.emit('notification:system', joinMessage);
  });

  socket.on('message:send', ({ text }) => {
    const user = users.get(socket.id);
    const cleanText = String(text || '').trim();

    if (!user || !cleanText) {
      return;
    }

    const message = {
      id: randomUUID(),
      type: 'user',
      text: cleanText.slice(0, 1000),
      senderId: socket.id,
      senderName: user.username,
      avatarColor: user.avatarColor,
      timestamp: new Date().toISOString(),
    };

    addMessageToHistory(message);
    io.emit('message:receive', message);
  });

  socket.on('typing:start', () => {
    const user = users.get(socket.id);

    if (user) {
      socket.broadcast.emit('typing:update', {
        id: user.id,
        username: user.username,
        isTyping: true,
      });
    }
  });

  socket.on('typing:stop', () => {
    const user = users.get(socket.id);

    if (user) {
      socket.broadcast.emit('typing:update', {
        id: user.id,
        username: user.username,
        isTyping: false,
      });
    }
  });

  socket.on('disconnect', () => {
    const user = users.get(socket.id);

    if (!user) {
      return;
    }

    users.delete(socket.id);
    io.emit('users:update', getOnlineUsers());
    io.emit('typing:update', {
      id: socket.id,
      username: user.username,
      isTyping: false,
    });

    const leaveMessage = createSystemMessage(`${user.username} left the chat`);
    addMessageToHistory(leaveMessage);
    socket.broadcast.emit('notification:system', leaveMessage);
  });
});

server.listen(PORT, () => {
  console.log(`Chat server running on http://localhost:${PORT}`);
});
