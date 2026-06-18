import axios, { AxiosInstance } from 'axios';
import * as SecureStore from 'expo-secure-store';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:8000/api/v1';

const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - add auth token
api.interceptors.request.use(
  async (config) => {
    try {
      const token = await SecureStore.getItemAsync('userToken');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error('Error retrieving token:', error);
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handle errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Token expired, clear it
      try {
        await SecureStore.deleteItemAsync('userToken');
      } catch (e) {
        console.error('Error clearing token:', e);
      }
    }
    return Promise.reject(error);
  }
);

export const ticketAPI = {
  getTickets: (skip: number = 0, limit: number = 10) =>
    api.get(`/tickets`, { params: { skip, limit } }),
  getTicket: (id: string) =>
    api.get(`/tickets/${id}`),
  createTicket: (data: any) =>
    api.post('/tickets', data),
  updateTicket: (id: string, data: any) =>
    api.put(`/tickets/${id}`, data),
  deleteTicket: (id: string) =>
    api.delete(`/tickets/${id}`),
};

export const messageAPI = {
  getTicketMessages: (ticketId: string) =>
    api.get(`/messages/tickets/${ticketId}/messages`),
  addMessage: (ticketId: string, data: any) =>
    api.post(`/messages/tickets/${ticketId}/messages`, data),
  sendOmnichannel: (data: any) =>
    api.post('/messages/send-omnichannel', data),
};

export const aiAPI = {
  categorize: (ticketId: string) =>
    api.post('/ai/categorize', { ticket_id: ticketId }),
  analyzeSentiment: (ticketId: string) =>
    api.post('/ai/sentiment', { ticket_id: ticketId }),
  getSuggestion: (ticketId: string) =>
    api.post('/ai/suggest', { ticket_id: ticketId }),
  ragQuery: (query: string) =>
    api.post('/ai/rag-query', { query }),
};

export const analyticsAPI = {
  getDashboard: () =>
    api.get('/analytics/dashboard'),
  getTicketMetrics: () =>
    api.get('/analytics/tickets'),
  getAgentMetrics: () =>
    api.get('/analytics/agents'),
};

export default api;
