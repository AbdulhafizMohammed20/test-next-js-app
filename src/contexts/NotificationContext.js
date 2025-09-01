// contexts/NotificationContext.js
import { createContext, useContext, useState, useEffect } from 'react';
import { apiService } from '../services/api';

const NotificationContext = createContext();

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchNotifications();
    fetchUnreadCount();
    
    // Initialize WebSocket for real-time notifications
    // Only initialize if the user is authenticated
    const token = apiService.getToken();
    if (token) {
      apiService.initializeWebSocket();
      apiService.setNotificationCallback(handleNewNotification);
    }
    
    return () => {
      apiService.closeWebSocket();
    };
  }, []);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getNotifications();
      
      // Handle different possible response structures
      if (Array.isArray(data)) {
        setNotifications(data);
      } else if (data && Array.isArray(data.notifications)) {
        setNotifications(data.notifications);
      } else if (data && Array.isArray(data.items)) {
        setNotifications(data.items);
      } else {
        // If backend endpoint doesn't exist or returns unexpected format
        setNotifications([]);
        console.warn('Unexpected notifications response format:', data);
      }
    } catch (error) {
      console.error('Failed to fetch notifications:', error);
      setError(error.message);
      setNotifications([]); // Set empty array on error
    } finally {
      setLoading(false);
    }
  };

  const fetchUnreadCount = async () => {
    try {
      const data = await apiService.getUnreadCount();
      
      // Handle different possible response structures
      if (typeof data === 'number') {
        setUnreadCount(data);
      } else if (data && typeof data.count === 'number') {
        setUnreadCount(data.count);
      } else if (data && typeof data.unreadCount === 'number') {
        setUnreadCount(data.unreadCount);
      } else {
        // If backend endpoint doesn't exist or returns unexpected format
        setUnreadCount(0);
        console.warn('Unexpected unread count response format:', data);
      }
    } catch (error) {
      console.error('Failed to fetch unread count:', error);
      setUnreadCount(0); // Set to 0 on error
    }
  };

  const handleNewNotification = (notification) => {
    if (notification && typeof notification === 'object') {
      setNotifications(prev => [notification, ...prev]);
      setUnreadCount(prev => prev + 1);
    }
  };

  const markAsRead = async (notificationId) => {
    try {
      await apiService.markAsRead(notificationId);
      setNotifications(prev => 
        prev.map(notif => 
          notif.id === notificationId ? { ...notif, read: true } : notif
        )
      );
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (error) {
      console.error('Failed to mark notification as read:', error);
      // Revert the optimistic update if the API call fails
      fetchNotifications();
      fetchUnreadCount();
    }
  };

  const markAllAsRead = async () => {
    try {
      await apiService.markAllAsRead();
      setNotifications(prev => 
        prev.map(notif => ({ ...notif, read: true }))
      );
      setUnreadCount(0);
    } catch (error) {
      console.error('Failed to mark all notifications as read:', error);
      // Revert the optimistic update if the API call fails
      fetchNotifications();
      fetchUnreadCount();
    }
  };

  const value = {
    notifications,
    unreadCount,
    loading,
    error,
    markAsRead,
    markAllAsRead,
    refreshNotifications: fetchNotifications,
    refreshUnreadCount: fetchUnreadCount
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
}