// src/store/jobStore.js
import { create } from 'zustand';
import { jobsApi } from '../api/jobs';
import toast from 'react-hot-toast';

const useJobStore = create((set, get) => ({
    // State
    jobs: [],
    job: null,
    myJobs: [],
    adminJobs: [],
    loading: false,
    total: 0,
    currentPage: 1,
    lastPage: 1,

    filters: {
        search: '',
        location: '',
        type: '',
        field: '',
        salary_min: '',
        salary_max: '',
    },

    setFilters: (filters) => set({ filters: { ...get().filters, ...filters } }),
    resetFilters: () => set({ filters: { search: '', location: '', type: '', field: '', salary_min: '', salary_max: '' } }),

    // Public — fetch danh sách jobs
    fetchJobs: async (params = {}) => {
        set({ loading: true });
        try {
            const res = await jobsApi.list({ ...get().filters, ...params });
            const { data, meta } = res.data;
            set({
                jobs: data,
                total: meta?.total || data.length,
                currentPage: meta?.current_page || 1,
                lastPage: meta?.last_page || 1,
            });
        } catch {
            // axios interceptor đã hiển thị toast
        } finally {
            set({ loading: false });
        }
    },

    // Public — fetch 1 job
    fetchJob: async (id) => {
        set({ loading: true, job: null });
        try {
            const res = await jobsApi.detail(id);
            set({ job: res.data.data });
        } finally {
            set({ loading: false });
        }
    },

    // Employer — jobs của mình
    fetchMyJobs: async () => {
        set({ loading: true });
        try {
            const res = await jobsApi.myJobs();
            set({ myJobs: res.data.data || [] });
        } finally {
            set({ loading: false });
        }
    },

    // Employer — tạo job
    createJob: async (data) => {
        const res = await jobsApi.store(data);
        toast.success('Đăng tin thành công!');
        await get().fetchMyJobs();
        return res.data.data;
    },

    // Employer — cập nhật job
    updateJob: async (id, data) => {
        await jobsApi.update(id, data);
        toast.success('Cập nhật thành công!');
        await get().fetchMyJobs();
    },

    // Employer — xóa job
    deleteJob: async (id) => {
        await jobsApi.delete(id);
        toast.success('Đã xóa tin tuyển dụng!');
        set({ myJobs: get().myJobs.filter(j => j.id !== id) });
    },

    // Admin
    fetchAdminJobs: async (params = {}) => {
        set({ loading: true });
        try {
            const res = await jobsApi.adminList(params);
            set({ adminJobs: res.data.data || [] });
        } finally {
            set({ loading: false });
        }
    },

    toggleJobStatus: async (id) => {
        await jobsApi.toggleStatus(id);
        toast.success('Đã cập nhật trạng thái!');
        await get().fetchAdminJobs();
    },
}));

export default useJobStore;