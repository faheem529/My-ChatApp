import { useState } from 'react';
import { QUICK_EMOJIS } from '../utils/constants.js';

function ChatInput({ onSendMessage, onTyping }) {
  const [message, setMessage] = useState('');
  const [showEmojiTray, setShowEmojiTray] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!message.trim()) {
      return;
    }

    onSendMessage(message);
    setMessage('');
    setShowEmojiTray(false);
  };

  const handleChange = (event) => {
    setMessage(event.target.value);
    onTyping();
  };

  const appendEmoji = (emoji) => {
    setMessage((previous) => `${previous}${emoji}`);
  };

  return (
    <footer className="chat-input-wrap">
      {showEmojiTray && (
        <div className="emoji-tray" role="toolbar" aria-label="Quick emoji reactions">
          {QUICK_EMOJIS.map((emoji) => (
            <button key={emoji} type="button" onClick={() => appendEmoji(emoji)} aria-label={`Add ${emoji}`}>
              {emoji}
            </button>
          ))}
        </div>
      )}

      <form className="chat-input" onSubmit={handleSubmit}>
        <button
          className="text-button"
          type="button"
          onClick={() => setShowEmojiTray((previous) => !previous)}
        >
          Emoji
        </button>
        <input
          value={message}
          onChange={handleChange}
          placeholder="Write a message..."
          maxLength={1000}
          aria-label="Message"
        />
        <button className="send-button" type="submit" disabled={!message.trim()}>
          Send
        </button>
      </form>
    </footer>
  );
}

export default ChatInput;
