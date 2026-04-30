// src/api/applications.js
import api from './axios';

export const applicationsApi = {
    apply: (jobId, data) => api.post(`/jobs/${jobId}/apply`, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
    }),
    myList: (params) => api.get('/candidate/applications', { params }),
    cancel: (id) => api.delete(`/applications/${id}`),
    jobApps: (jobId, params) => api.get(`/employer/jobs/${jobId}/applications`, { params }),
    updateStatus: (id, data) => api.patch(`/applications/${id}/status`, data),
    adminList: (params) => api.get('/admin/applications', { params }),
};