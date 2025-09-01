// contexts/ChatContext.js
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { apiService } from '../services/api';
import { useAuth } from './AuthContext';

const ChatContext = createContext();

export function useChat() {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
}

export function ChatProvider({ children }) {
  const { user } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [activeConversation, setActiveConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasMoreMessages, setHasMoreMessages] = useState(true);
  const [page, setPage] = useState(1);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchConversations();
    
    // Initialize WebSocket for real-time messaging only if user is authenticated
    const token = apiService.getToken();
    if (token) {
      apiService.initializeChatWebSocket();
      apiService.setMessageCallback(handleNewMessage);
      apiService.setConversationCallback(handleConversationUpdate);
    }
    
    return () => {
      apiService.closeChatWebSocket();
    };
  }, []);

  useEffect(() => {
    if (activeConversation) {
      setMessages([]);
      setPage(1);
      setHasMoreMessages(true);
      fetchMessages(activeConversation.id);
    }
  }, [activeConversation]);

  const fetchConversations = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getConversations();
      
      // Handle different possible response structures
      if (Array.isArray(data)) {
        setConversations(data);
      } else if (data && Array.isArray(data.conversations)) {
        setConversations(data.conversations);
      } else if (data && Array.isArray(data.items)) {
        setConversations(data.items);
      } else {
        // If backend endpoint doesn't exist or returns unexpected format
        setConversations([]);
        console.warn('Chat endpoint not available or unexpected response format');
      }
    } catch (error) {
      console.error('Failed to fetch conversations:', error);
      setError(error.message);
      setConversations([]); // Set empty array on error
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async (conversationId, pageNum = 1) => {
    try {
      const data = await apiService.getMessages(conversationId, pageNum);
      
      // Handle different response formats
      let messagesArray = [];
      let hasMore = false;
      
      if (Array.isArray(data)) {
        messagesArray = data;
        hasMore = data.length === 20; // Assuming 20 messages per page
      } else if (data && Array.isArray(data.messages)) {
        messagesArray = data.messages;
        hasMore = data.hasMore || data.has_more || false;
      } else if (data && Array.isArray(data.items)) {
        messagesArray = data.items;
        hasMore = data.hasMore || data.has_more || false;
      } else {
        console.warn('Unexpected messages response format:', data);
        messagesArray = [];
        hasMore = false;
      }
      
      if (pageNum === 1) {
        setMessages(messagesArray.reverse());
      } else {
        setMessages(prev => [...messagesArray.reverse(), ...prev]);
      }
      
      setHasMoreMessages(hasMore);
      setPage(pageNum);
      
      // Mark conversation as read if we have messages
      if (messagesArray.length > 0) {
        markAsRead(conversationId);
      }
    } catch (error) {
      console.error('Failed to fetch messages:', error);
      setMessages([]);
    }
  };

  const loadMoreMessages = async () => {
    if (hasMoreMessages && activeConversation) {
      await fetchMessages(activeConversation.id, page + 1);
    }
  };

  const handleNewMessage = useCallback((message) => {
    if (!message || typeof message !== 'object') return;
    
    // If the message belongs to the active conversation
    if (activeConversation && message.conversationId === activeConversation.id) {
      setMessages(prev => [...prev, message]);
      markAsRead(message.conversationId);
    }
    
    // Update conversation list with latest message
    setConversations(prev => 
      prev.map(conv => 
        conv.id === message.conversationId 
          ? { 
              ...conv, 
              lastMessage: message.content,
              lastMessageAt: message.createdAt || new Date().toISOString(),
              unreadCount: conv.id === activeConversation?.id ? 0 : (conv.unreadCount || 0) + 1
            } 
          : conv
      )
    );
  }, [activeConversation]);

  const handleConversationUpdate = useCallback((conversation) => {
    if (!conversation || typeof conversation !== 'object') return;
    
    setConversations(prev => 
      prev.map(conv => 
        conv.id === conversation.id ? conversation : conv
      )
    );
  }, []);

  const sendMessage = async (content) => {
    if (!activeConversation || !content.trim()) return;
    
    try {
      const message = await apiService.sendMessage(activeConversation.id, content.trim());
      
      // Handle different response formats
      const sentMessage = message.message || message;
      
      if (sentMessage) {
        setMessages(prev => [...prev, sentMessage]);
        
        // Update conversation with latest message
        setConversations(prev => 
          prev.map(conv => 
            conv.id === activeConversation.id 
              ? { 
                  ...conv, 
                  lastMessage: sentMessage.content,
                  lastMessageAt: sentMessage.createdAt || new Date().toISOString()
                } 
              : conv
          )
        );
      }
    } catch (error) {
      console.error('Failed to send message:', error);
      throw error;
    }
  };

  const startConversation = async (participantIds, message = null) => {
    try {
      const conversation = await apiService.startConversation(participantIds, message);
      
      // Handle different response formats
      const newConversation = conversation.conversation || conversation;
      
      if (newConversation) {
        setConversations(prev => [newConversation, ...prev]);
        setActiveConversation(newConversation);
        return newConversation;
      }
    } catch (error) {
      console.error('Failed to start conversation:', error);
      throw error;
    }
  };

  const markAsRead = async (conversationId) => {
    try {
      await apiService.markAsRead(conversationId);
      setConversations(prev => 
        prev.map(conv => 
          conv.id === conversationId 
            ? { ...conv, unreadCount: 0 } 
            : conv
        )
      );
    } catch (error) {
      console.error('Failed to mark conversation as read:', error);
      // Still update UI optimistically
      setConversations(prev => 
        prev.map(conv => 
          conv.id === conversationId 
            ? { ...conv, unreadCount: 0 } 
            : conv
        )
      );
    }
  };

  const getOtherParticipant = (conversation) => {
    if (!conversation || !conversation.participants || !Array.isArray(conversation.participants)) return null;
    return conversation.participants.find(p => p.id !== user?.id);
  };

  const clearError = () => {
    setError(null);
  };

  const value = {
    conversations,
    activeConversation,
    messages,
    loading,
    hasMoreMessages,
    error,
    setActiveConversation,
    sendMessage,
    startConversation,
    loadMoreMessages,
    getOtherParticipant,
    refreshConversations: fetchConversations,
    clearError
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
}