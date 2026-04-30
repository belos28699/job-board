// src/hooks/useJobs.js
import { useEffect } from 'react';
import useJobStore from '../store/jobStore';

// Hook dùng cho trang Jobs public
export const useJobs = (params = {}) => {
    const { jobs, loading, total, currentPage, lastPage, fetchJobs, filters, setFilters, resetFilters } = useJobStore();

    useEffect(() => {
        fetchJobs(params);
    }, []);

    return { jobs, loading, total, currentPage, lastPage, fetchJobs, filters, setFilters, resetFilters };
};

// Hook dùng cho trang JobDetail
export const useJob = (id) => {
    const { job, loading, fetchJob } = useJobStore();

    useEffect(() => {
        if (id) fetchJob(id);
    }, [id]);

    return { job, loading };
};

// Hook dùng cho Employer dashboard
export const useMyJobs = () => {
    const { myJobs, loading, fetchMyJobs, createJob, updateJob, deleteJob } = useJobStore();

    useEffect(() => {
        fetchMyJobs();
    }, []);

    return { myJobs, loading, fetchMyJobs, createJob, updateJob, deleteJob };
};

// Hook dùng cho Admin
export const useAdminJobs = () => {
    const { adminJobs, loading, fetchAdminJobs, toggleJobStatus } = useJobStore();

    useEffect(() => {
        fetchAdminJobs();
    }, []);

    return { adminJobs, loading, fetchAdminJobs, toggleJobStatus };
};