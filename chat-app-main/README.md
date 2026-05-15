# Pulse Chat

A full-stack real-time chat application built with React, Node.js, Express, and Socket.io. The project is split into `frontend/` and `backend/` folders so it is easy to run locally, extend, and publish on GitHub.

## Features

- Real-time messaging with Socket.io
- User join and leave notifications
- Message history for the latest 100 messages
- Auto-scroll to the newest message
- Typing indicator
- Message timestamps
- Different sender and receiver message styles
- Dark and light mode toggle with local preference storage
- Emoji quick reactions
- Online users list
- Responsive desktop and mobile chat layout
- Smooth UI animations

## Tech Stack

**Frontend**

- React.js
- Vite
- Socket.io Client
- Modern CSS with responsive layout and theme variables

**Backend**

- Node.js
- Express
- Socket.io
- CORS
- dotenv

## Project Structure

```text
.
├── backend/
│   ├── src/
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── styles/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   └── package.json
├── .gitignore
└── README.md
```

## Installation

From the main project folder:

```powershell
cd C:\Users\shafe\OneDrive\Desktop\internship\chat
npm.cmd install
```

Then start both frontend and backend together:

```powershell
npm.cmd run dev
```

Open:

```text
http://127.0.0.1:5173
```

If you prefer running each app manually, use the separate commands below.

Install backend dependencies:

```bash
cd backend
npm install
```

Install frontend dependencies:

```bash
cd ../frontend
npm install
```

On Windows PowerShell, use `npm.cmd` if `npm` is blocked:

```powershell
cd backend
npm.cmd install
cd ../frontend
npm.cmd install
```

## Environment Setup

Create a `.env` file in `backend/`:

```bash
PORT=4000
CLIENT_URL=http://localhost:5173
```

Create a `.env` file in `frontend/`:

```bash
VITE_SOCKET_URL=http://localhost:4000
```

You can copy the included `.env.example` files as a starting point.

## Run Locally

Start the backend server:

```bash
cd backend
npm run dev
```

Start the frontend development server in another terminal:

```bash
cd frontend
npm run dev
```

Windows PowerShell version:

```powershell
cd backend
npm.cmd run dev
```

Open a second terminal:

```powershell
cd frontend
npm.cmd run dev -- --host 127.0.0.1
```

Open the frontend URL shown by Vite, usually:

```text
http://127.0.0.1:5173
```

Open that URL in two browser tabs, join with two different names, and send messages.

## Production Build

Build the frontend:

```bash
cd frontend
npm run build
```

Run the backend:

```bash
cd backend
npm start
```

## Socket Events

| Event | Direction | Description |
| --- | --- | --- |
| `user:join` | Client to server | Registers a user in the chat room |
| `chat:history` | Server to client | Sends saved message history |
| `message:send` | Client to server | Sends a new chat message |
| `message:receive` | Server to client | Broadcasts a chat message |
| `notification:system` | Server to client | Broadcasts join and leave notifications |
| `users:update` | Server to client | Sends the current online user list |
| `typing:start` | Client to server | Starts typing presence |
| `typing:stop` | Client to server | Stops typing presence |
| `typing:update` | Server to client | Broadcasts typing state |

## GitHub-Ready Notes

- Keep real `.env` files out of Git.
- Commit `.env.example` files so other developers can configure the app quickly.
- The backend keeps message history in memory for simplicity. For production persistence, connect a database such as PostgreSQL, MongoDB, or Redis.
- For deployment, set `CLIENT_URL` on the backend to your deployed frontend URL and `VITE_SOCKET_URL` on the frontend to your deployed backend URL.
