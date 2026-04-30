// src/api/admin.js
import api from './axios';

export const adminApi = {
    dashboard: () => api.get('/admin/dashboard'),
    users: (params) => api.get('/admin/users', { params }),
    storeUser: (data) => api.post('/admin/users', data),
    updateUser: (id, data) => api.put(`/admin/users/${id}`, data),
    destroyUser: (id) => api.delete(`/admin/users/${id}`),
    toggleBan: (id) => api.patch(`/admin/users/${id}/ban`),
    adminJobs: (params) => api.get('/admin/jobs', { params }),
    toggleJob: (id) => api.patch(`/admin/jobs/${id}/toggle-status`),
    destroyJob: (id) => api.delete(`/admin/jobs/${id}`),
    applications: (params) => api.get('/admin/applications', { params }),
};