// src/api/auth.js
import api from './axios';

export const authApi = {
    register: (data) => api.post('/auth/register', data),
    login: (data) => api.post('/auth/login', data),
    logout: () => api.post('/auth/logout'),
    me: () => api.get('/auth/me'),
    refresh: (data) => api.post('/auth/refresh', data),
    forgot: (data) => api.post('/auth/forgot-password', data),
    reset: (data) => api.post('/auth/reset-password', data),
};