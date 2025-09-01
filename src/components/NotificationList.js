// components/NotificationList.js
import { useNotifications } from '../contexts/NotificationContext';
import styles from   '../styles/NotificationList.module.css'

export default function NotificationList({ onClose }) {
  const { notifications, unreadCount, markAsRead, markAllAsRead, loading } = useNotifications();

  const handleNotificationClick = (notification) => {
    if (!notification.read) {
      markAsRead(notification.id);
    }
    onClose();
    // Handle navigation based on notification type
    if (notification.link) {
      window.location.href = notification.link;
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'evaluation':
        return '📊';
      case 'reminder':
        return '⏰';
      case 'message':
        return '💬';
      case 'approval':
        return '✅';
      case 'alert':
        return '⚠️';
      default:
        return '🔔';
    }
  };

  const formatTime = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInHours = (now - time) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`;
    } else {
      return time.toLocaleDateString();
    }
  };

  if (loading) {
    return (
      <div className={styles.list}>
        <div className={styles.header}>
          <h3>Notifications</h3>
        </div>
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>Loading notifications...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.list}>
      <div className={styles.header}>
        <h3>Notifications</h3>
        {unreadCount > 0 && (
          <button onClick={markAllAsRead} className={styles.markAllRead}>
            Mark all as read
          </button>
        )}
      </div>
      
      <div className={styles.content}>
        {notifications.length === 0 ? (
          <div className={styles.emptyState}>
            <p>No notifications yet</p>
            <span>You're all caught up!</span>
          </div>
        ) : (
          <div className={styles.items}>
            {notifications.map(notification => (
              <div
                key={notification.id}
                className={`${styles.item} ${notification.read ? '' : styles.unread}`}
                onClick={() => handleNotificationClick(notification)}
              >
                <div className={styles.icon}>
                  {getNotificationIcon(notification.type)}
                </div>
                <div className={styles.details}>
                  <p className={styles.message}>{notification.message}</p>
                  <span className={styles.time}>
                    {formatTime(notification.createdAt)}
                  </span>
                </div>
                {!notification.read && <div className={styles.unreadDot}></div>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}