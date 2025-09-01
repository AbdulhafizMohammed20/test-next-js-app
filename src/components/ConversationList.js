// components/ConversationList.js
import { useChat } from '../contexts/ChatContext';
import { useAuth } from '../contexts/AuthContext';
import styles from '../styles/ConversationList.module.css'

export default function ConversationList() {
  const { conversations, activeConversation, setActiveConversation, loading, getOtherParticipant } = useChat();
  const { user } = useAuth();

  const formatTime = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInHours = (now - time) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      return 'Now';
    } else if (diffInHours < 24) {
      return time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else {
      return time.toLocaleDateString();
    }
  };

  const truncateMessage = (message, length = 35) => {
    if (!message) return '';
    return message.length > length ? message.substring(0, length) + '...' : message;
  };

  if (loading) {
    return (
      <div className={styles.conversationList}>
        <div className={styles.conversationLoading}>
          <div className={styles.loadingSpinner}></div>
          <p>Loading conversations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.conversationList}>
      <div className={styles.conversationSearch}>
        <input
          type="text"
          placeholder="Search conversations..."
          className={styles.searchInput}
        />
      </div>
      
      <div className={styles.conversationItems}>
        {conversations.length === 0 ? (
          <div className={styles.emptyState}>
            <p>No conversations yet</p>
            <span>Start a conversation to get started!</span>
          </div>
        ) : (
          conversations.map(conversation => {
            const otherParticipant = getOtherParticipant(conversation);
            const displayName = conversation.isGroup 
              ? conversation.name 
              : otherParticipant?.name || 'Unknown User';
            
            const displayAvatar = conversation.isGroup 
              ? '/group-avatar.png' 
              : otherParticipant?.profilePicture || '/default-avatar.png';
            
            return (
              <div
                key={conversation.id}
                className={`${styles.conversationItem} ${activeConversation?.id === conversation.id ? styles.active : ''}`}
                onClick={() => setActiveConversation(conversation)}
              >
                <img 
                  src={displayAvatar} 
                  alt={displayName}
                  className={styles.conversationAvatar}
                />
                
                <div className={styles.conversationDetails}>
                  <div className={styles.conversationHeader}>
                    <h4 className={styles.conversationName}>{displayName}</h4>
                    <span className={styles.conversationTime}>
                      {formatTime(conversation.lastMessageAt || conversation.updatedAt)}
                    </span>
                  </div>
                  
                  <p className={styles.conversationPreview}>
                    {truncateMessage(conversation.lastMessage)}
                  </p>
                </div>
                
                {conversation.unreadCount > 0 && (
                  <span className={styles.unreadBadge}>{conversation.unreadCount}</span>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}