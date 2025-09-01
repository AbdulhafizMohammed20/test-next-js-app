// components/ChatInterface.js
import { useState } from 'react';
import { useChat } from '../contexts/ChatContext';
import ConversationList from './ConversationList';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import styles from '../styles/ChatInterface.module.css'

export default function ChatInterface({ onClose }) {
  const { activeConversation } = useChat();
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className={`${styles.chatInterface} ${isExpanded ? styles.expanded : ''}`}>
      <div className={styles.chatHeader}>
        <div className={styles.headerLeft}>
          <h3>Messages</h3>
          {activeConversation && (
            <span className={styles.activeConversation}>
              {activeConversation.isGroup 
                ? activeConversation.name 
                : activeConversation.otherParticipant?.name}
            </span>
          )}
        </div>
        <div className={styles.headerRight}>
          <button 
            className={styles.expandBtn}
            onClick={() => setIsExpanded(!isExpanded)}
            aria-label={isExpanded ? "Collapse chat" : "Expand chat"}
          >
            {isExpanded ? '↗' : '↙'}
          </button>
          <button 
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close chat"
          >
            ×
          </button>
        </div>
      </div>

      <div className={styles.chatContent}>
        <ConversationList />
        {activeConversation && (
          <div className={styles.messagePanel}>
            <MessageList />
            <MessageInput />
          </div>
        )}
      </div>
    </div>
  );
}