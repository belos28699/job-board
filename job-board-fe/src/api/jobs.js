// src/api/jobs.js
import api from './axios';

export const jobsApi = {
    list: (params) => api.get('/jobs', { params }),
    detail: (id) => api.get(`/jobs/${id}`),
    store: (data) => api.post('/jobs', data),
    update: (id, data) => api.put(`/jobs/${id}`, data),
    delete: (id) => api.delete(`/jobs/${id}`),
    myJobs: (params) => api.get('/employer/jobs', { params }),
    adminList: (params) => api.get('/admin/jobs', { params }),
    toggleStatus: (id) => api.patch(`/admin/jobs/${id}/toggle-status`),
};