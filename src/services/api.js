// services/api.js
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001';

class ApiService {
  constructor() {
    this.token = null;
    this.socket = null;
    this.chatSocket = null;
    this.notificationCallback = null;
    this.messageCallback = null;
    this.conversationCallback = null;
  }

  setToken(token) {
    this.token = token;
    if (typeof window !== 'undefined') {
      localStorage.setItem('authToken', token);
    }
  }

  getToken() {
    if (!this.token && typeof window !== 'undefined') {
      this.token = localStorage.getItem('authToken');
    }
    return this.token;
  }

  clearToken() {
    this.token = null;
    if (typeof window !== 'undefined') {
      localStorage.removeItem('authToken');
    }
  }

  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const token = this.getToken();
    
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const config = {
      ...options,
      headers,
    };

    // Remove Content-Type header if body is not provided or is FormData
    if (!options.body || options.body instanceof FormData) {
      delete headers['Content-Type'];
    }

    // Stringify body only if it's not FormData and Content-Type is application/json
    if (options.body && typeof options.body === 'object' && !(options.body instanceof FormData) && headers['Content-Type'] === 'application/json') {
      config.body = JSON.stringify(options.body);
    }

    try {
      const response = await fetch(url, config);
      
      // Check if response is OK before trying to parse JSON
      if (!response.ok) {
        let errorMessage = `API request failed with status ${response.status}`;
        
        // Clone response for reading as text if JSON parsing fails
        const responseClone = response.clone();
        
        try {
          // First try to parse error response as JSON
          const errorData = await response.json();
          errorMessage = errorData.message || errorData.error || errorMessage;
        } catch (jsonError) {
          // If JSON parsing fails, fall back to reading as text using the clone
          try {
            const text = await responseClone.text();
            errorMessage = text || errorMessage;
          } catch (textError) {
            // If text parsing also fails, use default message
            console.error('Failed to read error response:', textError);
          }
        }
        
        throw new Error(errorMessage);
      }
      
      // For successful responses, parse as JSON
      // Handle cases where response might be empty (204 No Content)
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        const data = await response.json();
        return data;
      } else {
        // Return appropriate value for non-JSON responses
        return { success: true, status: response.status };
      }
      
    } catch (error) {
      console.error('API request error:', error);
      // Re-throw the error so calling code can handle it
      throw error;
    }
  }

  // Auth endpoints
  async login(credentials) {
    return this.request('/auth/login', {
      method: 'POST',
      body: credentials,
    });
  }

  async getCurrentUser() {
    return this.request('/auth/me');
  }

  // User management endpoints
  async getUsers() {
    return this.request('/users');
  }

  async createUser(userData) {
    return this.request('/users', {
      method: 'POST',
      body: userData,
    });
  }

  async updateUser(userId, userData) {
    return this.request(`/users/${userId}`, {
      method: 'PUT',
      body: userData,
    });
  }

  async deactivateUser(userId) {
    return this.request(`/users/${userId}/deactivate`, {
      method: 'PATCH',
    });
  }

  async assignSupervisor(userId, teamMembers) {
    return this.request(`/users/${userId}/assign-supervisor`, {
      method: 'PATCH',
      body: { teamMembers },
    });
  }

  // Evaluation endpoints
  async getEvaluationCycles() {
    return this.request('/evaluation-cycles');
  }

  async createEvaluationCycle(cycleData) {
    return this.request('/evaluation-cycles', {
      method: 'POST',
      body: cycleData,
    });
  }

  // Dashboard endpoints
  async getAdminDashboard() {
    return this.request('/dashboard/admin');
  }

  async getSupervisorDashboard() {
    return this.request('/dashboard/supervisor');
  }

  async getTeamMembers() {
    return this.request('/team/members');
  }

  async getTeamPerformance() {
    return this.request('/team/performance');
  }

  async sendReminder(employeeId) {
    return this.request(`/employees/${employeeId}/remind`, {
      method: 'POST'
    });
  }

  async getEvaluationStatus() {
    return this.request('/evaluations/status');
  }

  async getEmployeeDashboard() {
    return this.request('/dashboard/employee');
  }

  async getEmployeePerformance() {
    return this.request('/employee/performance');
  }

  async getPendingEvaluations() {
    return this.request('/evaluations/pending');
  }

  async getRecentFeedback() {
    return this.request('/feedback/recent');
  }

  // Notification endpoints
  async getNotifications() {
    return this.request('/notifications');
  }

  async getUnreadCount() {
    return this.request('/notifications/unread-count');
  }

  async markAsRead(notificationId) {
    return this.request(`/notifications/${notificationId}/read`, {
      method: 'PATCH'
    });
  }

  async markAllAsRead() {
    return this.request('/notifications/mark-all-read', {
      method: 'PATCH'
    });
  }

  // WebSocket connection for real-time notifications
  initializeWebSocket() {
    if (this.socket) return;
    
    const token = this.getToken();
    if (!token) return;
    
    const WS_URL = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:3001';
    this.socket = new WebSocket(`${WS_URL}?token=${token}`);
    
    this.socket.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'notification' && this.notificationCallback) {
          this.notificationCallback(data.notification);
        }
      } catch (error) {
        console.error('WebSocket message parsing error:', error);
      }
    };
    
    this.socket.onclose = () => {
      this.socket = null;
      // Attempt to reconnect after 5 seconds
      setTimeout(() => this.initializeWebSocket(), 5000);
    };
    
    this.socket.onerror = (error) => {
      console.error('WebSocket error:', error);
    };
  }

  setNotificationCallback(callback) {
    this.notificationCallback = callback;
  }

  closeWebSocket() {
    if (this.socket) {
      this.socket.close();
      this.socket = null;
    }
  }

  // Chat endpoints
  async getConversations() {
    return this.request('/chat/conversations');
  }

  async getConversation(conversationId) {
    return this.request(`/chat/conversations/${conversationId}`);
  }

  async getMessages(conversationId, page = 1) {
    return this.request(`/chat/conversations/${conversationId}/messages?page=${page}`);
  }

  async sendMessage(conversationId, content) {
    return this.request(`/chat/conversations/${conversationId}/messages`, {
      method: 'POST',
      body: { content }
    });
  }

  async startConversation(participantIds, message = null) {
    return this.request('/chat/conversations', {
      method: 'POST',
      body: { participantIds, message }
    });
  }

  async markAsRead(conversationId) {
    return this.request(`/chat/conversations/${conversationId}/read`, {
      method: 'PATCH'
    });
  }

  // WebSocket connection for real-time messaging
  initializeChatWebSocket() {
    if (this.chatSocket) return;
    
    const token = this.getToken();
    if (!token) return;
    
    const WS_URL = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:3001';
    this.chatSocket = new WebSocket(`${WS_URL}/chat?token=${token}`);
    
    this.chatSocket.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'message' && this.messageCallback) {
          this.messageCallback(data.message);
        } else if (data.type === 'conversation_update' && this.conversationCallback) {
          this.conversationCallback(data.conversation);
        }
      } catch (error) {
        console.error('Chat WebSocket message parsing error:', error);
      }
    };
    
    this.chatSocket.onclose = () => {
      this.chatSocket = null;
      // Attempt to reconnect after 5 seconds
      setTimeout(() => this.initializeChatWebSocket(), 5000);
    };
    
    this.chatSocket.onerror = (error) => {
      console.error('Chat WebSocket error:', error);
    };
  }

  setMessageCallback(callback) {
    this.messageCallback = callback;
  }

  setConversationCallback(callback) {
    this.conversationCallback = callback;
  }

  closeChatWebSocket() {
    if (this.chatSocket) {
      this.chatSocket.close();
      this.chatSocket = null;
    }
  }

  sendWebSocketMessage(message) {
    if (this.chatSocket && this.chatSocket.readyState === WebSocket.OPEN) {
      try {
        this.chatSocket.send(JSON.stringify(message));
      } catch (error) {
        console.error('Failed to send WebSocket message:', error);
      }
    }
  }
}

export const apiService = new ApiService();