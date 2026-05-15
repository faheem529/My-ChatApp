import { useEffect, useMemo, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import ChatHeader from './components/ChatHeader.jsx';
import ChatInput from './components/ChatInput.jsx';
import MessageList from './components/MessageList.jsx';
import OnlineUsers from './components/OnlineUsers.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';
import UserJoinForm from './components/UserJoinForm.jsx';
import { AVATAR_COLORS, SOCKET_URL } from './utils/constants.js';

const getStoredTheme = () => localStorage.getItem('pulse-chat-theme') || 'dark';

function App() {
  const socketRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const [theme, setTheme] = useState(getStoredTheme);
  const [currentUser, setCurrentUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [typingUsers, setTypingUsers] = useState({});
  const [connectionStatus, setConnectionStatus] = useState('offline');

  // Create the socket only after the visitor chooses a display name.
  const socket = useMemo(() => {
    if (!currentUser) {
      return null;
    }

    return io(SOCKET_URL, {
      transports: ['websocket'],
      autoConnect: true,
    });
  }, [currentUser]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('pulse-chat-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!socket || !currentUser) {
      return undefined;
    }

    socketRef.current = socket;

    socket.on('connect', () => {
      setConnectionStatus('online');
      socket.emit('user:join', currentUser);
    });

    socket.on('disconnect', () => {
      setConnectionStatus('offline');
    });

    socket.on('chat:history', setMessages);

    socket.on('message:receive', (message) => {
      setMessages((previous) => [...previous, message]);
    });

    socket.on('notification:system', (message) => {
      setMessages((previous) => [...previous, message]);
    });

    socket.on('users:update', setOnlineUsers);

    socket.on('typing:update', ({ id, username, isTyping }) => {
      setTypingUsers((previous) => {
        const next = { ...previous };

        if (isTyping) {
          next[id] = username;
        } else {
          delete next[id];
        }

        return next;
      });
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [currentUser, socket]);

  const handleJoin = (username) => {
    const avatarColor = AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)];

    setCurrentUser({
      username,
      avatarColor,
    });
  };

  const handleSendMessage = (text) => {
    socketRef.current?.emit('message:send', { text });
    socketRef.current?.emit('typing:stop');
  };

  const handleTyping = () => {
    socketRef.current?.emit('typing:start');

    // Debounce typing-stop so fast keystrokes do not flicker the indicator.
    window.clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = window.setTimeout(() => {
      socketRef.current?.emit('typing:stop');
    }, 900);
  };

  const handleToggleTheme = () => {
    setTheme((previous) => (previous === 'dark' ? 'light' : 'dark'));
  };

  if (!currentUser) {
    return (
      <main className="app-shell auth-shell">
        <ThemeToggle theme={theme} onToggleTheme={handleToggleTheme} />
        <section className="join-panel" aria-labelledby="join-title">
          <div className="brand-mark" aria-hidden="true">
            Pulse
          </div>
          <p className="eyebrow">Real-time chat</p>
          <h1 id="join-title">Pulse Chat</h1>
          <p className="join-copy">
            A clean Socket.io chat room with live messages, typing status, online users, and message history.
          </p>
          <UserJoinForm onJoin={handleJoin} />
        </section>
      </main>
    );
  }

  return (
    <main className="app-shell chat-shell">
      <section className="chat-layout" aria-label="Pulse Chat application">
        <OnlineUsers users={onlineUsers} currentUserId={socketRef.current?.id} />

        <section className="chat-panel">
          <ChatHeader
            connectionStatus={connectionStatus}
            onlineCount={onlineUsers.length}
            theme={theme}
            onToggleTheme={handleToggleTheme}
          />
          <MessageList
            messages={messages}
            currentUserId={socketRef.current?.id}
            typingUsers={typingUsers}
          />
          <ChatInput onSendMessage={handleSendMessage} onTyping={handleTyping} />
        </section>
      </section>
    </main>
  );
}

export default App;
