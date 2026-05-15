import Avatar from './Avatar.jsx';
import { formatMessageTime } from '../utils/date.js';

function MessageBubble({ message, isCurrentUser }) {
  if (message.type === 'system') {
    return (
      <li className="system-message">
        <span>{message.text}</span>
        <time dateTime={message.timestamp}>{formatMessageTime(message.timestamp)}</time>
      </li>
    );
  }

  return (
    <li className={`message-row ${isCurrentUser ? 'sent' : 'received'}`}>
      {!isCurrentUser && <Avatar name={message.senderName} color={message.avatarColor} />}
      <article className="message-bubble">
        <div className="message-meta">
          <strong>{isCurrentUser ? 'You' : message.senderName}</strong>
          <time dateTime={message.timestamp}>{formatMessageTime(message.timestamp)}</time>
        </div>
        <p>{message.text}</p>
      </article>
    </li>
  );
}

export default MessageBubble;
