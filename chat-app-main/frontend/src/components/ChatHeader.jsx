function ChatHeader({ connectionStatus, onlineCount, theme, onToggleTheme }) {
  const isOnline = connectionStatus === 'online';

  return (
    <header className="chat-header">
      <div>
        <p className="eyebrow">Live room</p>
        <h1>Team Room</h1>
      </div>

      <div className="header-actions">
        <span className={`status-pill ${isOnline ? 'online' : 'offline'}`}>
          {isOnline ? 'Online' : 'Offline'}
        </span>
        <span className="status-pill">{onlineCount} users</span>
        <button className="text-button" type="button" onClick={onToggleTheme}>
          {theme === 'dark' ? 'Light' : 'Dark'}
        </button>
      </div>
    </header>
  );
}

export default ChatHeader;
