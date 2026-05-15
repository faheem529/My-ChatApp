import { useEffect, useMemo, useRef } from 'react';
import MessageBubble from './MessageBubble.jsx';

function MessageList({ messages, currentUserId, typingUsers }) {
  const bottomRef = useRef(null);
  const activeTypingUsers = useMemo(() => Object.values(typingUsers), [typingUsers]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, activeTypingUsers.length]);

  return (
    <div className="message-list-wrap">
      <ol className="message-list" aria-live="polite">
        {messages.length === 0 && (
          <li className="empty-state">
            <span>Start the conversation</span>
            <p>Open this app in another tab, join with a second name, and send a message.</p>
          </li>
        )}
        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            message={message}
            isCurrentUser={message.senderId === currentUserId}
          />
        ))}
        {activeTypingUsers.length > 0 && (
          <li className="typing-indicator">
            <span className="typing-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            {activeTypingUsers.join(', ')} {activeTypingUsers.length === 1 ? 'is' : 'are'} typing
          </li>
        )}
        <li ref={bottomRef} aria-hidden="true" />
      </ol>
    </div>
  );
}

export default MessageList;
