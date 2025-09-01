// components/MessageInput.js
import { useState } from 'react';
import { useChat } from '../contexts/ChatContext';
import styles from '../styles/MessageInput.module.css'

export default function MessageInput() {
  const [message, setMessage] = useState('');
  const { sendMessage, activeConversation } = useChat();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim() || !activeConversation) return;
    
    try {
      await sendMessage(message);
      setMessage('');
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className={styles.messageInputContainer}>
      <form onSubmit={handleSubmit} className={styles.messageForm}>
        <div className={styles.inputWrapper}>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type a message..."
            rows={1}
            className={styles.messageTextarea}
          />
          <button 
            type="submit" 
            disabled={!message.trim()}
            className={styles.sendButton}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
}