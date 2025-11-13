import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const settingsAPI = {
  get: () => api.get('/settings'),
  update: (data) => api.put('/settings', data)
};

export const clientsAPI = {
  getAll: (limit = 100, offset = 0) => api.get(`/clients?limit=${limit}&offset=${offset}`),
  getById: (id) => api.get(`/clients/${id}`),
  update: (id, data) => api.put(`/clients/${id}`, data),
  delete: (id) => api.delete(`/clients/${id}`)
};

export const conversationsAPI = {
  getAll: (limit = 100, offset = 0) => api.get(`/conversations?limit=${limit}&offset=${offset}`),
  getByClientId: (clientId) => api.get(`/conversations/client/${clientId}`)
};

export const meetingsAPI = {
  getAll: (limit = 100, offset = 0) => api.get(`/meetings?limit=${limit}&offset=${offset}`),
  getUpcoming: () => api.get('/meetings/upcoming'),
  create: (data) => api.post('/meetings', data),
  updateStatus: (id, status) => api.put(`/meetings/${id}/status`, { status }),
  delete: (id) => api.delete(`/meetings/${id}`)
};

export const followUpsAPI = {
  getAll: (limit = 100, offset = 0) => api.get(`/followups?limit=${limit}&offset=${offset}`),
  getPending: () => api.get('/followups/pending')
};

export const messagesAPI = {
  send: (clientId, message) => api.post('/messages/send', { client_id: clientId, message })
};

export const statsAPI = {
  get: () => api.get('/stats')
};

export default api;
