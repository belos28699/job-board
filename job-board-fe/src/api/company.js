// src/api/company.js
import api from './axios';

export const companyApi = {
    // Public
    list: (params) => api.get('/companies', { params }),
    detail: (id) => api.get(`/companies/${id}`),

    // Employer (auth required)
    show: () => api.get('/company/profile'),
    store: (data) => api.post('/company/profile', data),
    update: (data) => api.put('/company/profile', data),
    destroy: () => api.delete('/company/profile'),
};