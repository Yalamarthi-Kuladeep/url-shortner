import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }

    return Promise.reject(error);
  }
);

export const authApi = {
  register: (payload) => api.post('/auth/register', payload),
  login: (payload) => api.post('/auth/login', payload),
  me: () => api.get('/auth/me')
};

export const urlApi = {
  create: (payload) => api.post('/url', payload),
  list: (params) => api.get('/url/my', { params }),
  analytics: (id) => api.get(`/url/${id}`),
  update: (id, payload) => api.put(`/url/${id}`, payload),
  remove: (id) => api.delete(`/url/${id}`),
  stats: () => api.get('/url/stats')
};

export default api;
