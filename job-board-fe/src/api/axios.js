// src/api/axios.js
import axios from 'axios';
import toast from 'react-hot-toast';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
});

// Request interceptor — tự động thêm token vào header
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Response interceptor — xử lý lỗi tập trung
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const original = error.config;

        // Token hết hạn — tự động refresh
        if (error.response?.status === 401 && !original._retry) {
            original._retry = true;

            try {
                const refreshToken = localStorage.getItem('refresh_token');
                const res = await axios.post(
                    `${import.meta.env.VITE_API_URL}/auth/refresh`,
                    { refresh_token: refreshToken }
                );

                const newToken = res.data.data.access_token;
                localStorage.setItem('access_token', newToken);
                original.headers.Authorization = `Bearer ${newToken}`;

                return api(original); // retry request cũ
            } catch {
                // Refresh token cũng hết hạn → logout
                localStorage.clear();
                window.location.href = '/login';
            }
        }

        // Hiện thông báo lỗi
        const message = error.response?.data?.message || 'Có lỗi xảy ra';
        if (error.response?.status !== 401) {
            toast.error(message);
        }

        return Promise.reject(error);
    }
);

export default api;