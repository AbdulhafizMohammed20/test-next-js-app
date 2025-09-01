// components/MessageList.js
import { useEffect, useRef } from 'react';
import { useChat } from '../contexts/ChatContext';
import { useAuth } from '../contexts/AuthContext';
import styles from  '../styles/MessageList.module.css'

export default function MessageList() {
  const { messages, activeConversation, hasMoreMessages, loadMoreMessages } = useChat();
  const { user } = useAuth();
  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleScroll = () => {
    if (messagesContainerRef.current) {
      const { scrollTop } = messagesContainerRef.current;
      if (scrollTop === 0 && hasMoreMessages) {
        loadMoreMessages();
      }
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const isSameSender = (currentMessage, previousMessage) => {
    if (!previousMessage) return false;
    return currentMessage.senderId === previousMessage.senderId;
  };

  const shouldShowAvatar = (message, index) => {
    if (message.senderId === user.id) return false;
    if (index === messages.length - 1) return true;
    return !isSameSender(message, messages[index + 1]);
  };

  return (
    <div 
      className={styles.messageList}
      ref={messagesContainerRef}
      onScroll={handleScroll}
    >
      {hasMoreMessages && (
        <div className={styles.loadMore}>
          <button onClick={loadMoreMessages} className={styles.loadMoreBtn}>
            Load earlier messages
          </button>
        </div>
      )}
      
      <div className={styles.messagesContainer}>
        {messages.map((message, index) => {
          const isOwn = message.senderId === user.id;
          const showAvatar = shouldShowAvatar(message, index);
          
          return (
            <div
              key={message.id}
              className={`${styles.message} ${isOwn ? styles.ownMessage : styles.otherMessage} ${showAvatar ? styles.showAvatar : ''}`}
            >
              {showAvatar && !isOwn && (
                <img 
                  src={message.sender?.profilePicture || '/default-avatar.png'} 
                  alt={message.sender?.name}
                  className={styles.messageAvatar}
                />
              )}
              
              <div className={styles.messageContent}>
                <div className={styles.messageBubble}>
                  <p className={styles.messageText}>{message.content}</p>
                  <span className={styles.messageTime}>{formatTime(message.createdAt)}</span>
                </div>
                
                {!isOwn && showAvatar && (
                  <span className={styles.senderName}>{message.sender?.name}</span>
                )}
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}