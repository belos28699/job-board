// src/utils/helpers.js

export const formatSalary = (min, max) => {
    if (!min && !max) return 'Thỏa thuận';
    const fmt = (n) => n >= 1000000 ? `${(n / 1000000).toFixed(0)}M` : `${(n / 1000).toFixed(0)}K`;
    if (min && max) return `${fmt(min)} – ${fmt(max)}`;
    if (min) return `Từ ${fmt(min)}`;
    return `Đến ${fmt(max)}`;
};

export const timeAgo = (dateStr) => {
    const diff = Math.floor((Date.now() - new Date(dateStr)) / 1000);
    if (diff < 60) return 'Vừa xong';
    if (diff < 3600) return `${Math.floor(diff / 60)} phút trước`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} giờ trước`;
    if (diff < 604800) return `${Math.floor(diff / 86400)} ngày trước`;
    return new Date(dateStr).toLocaleDateString('vi-VN');
};

export const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('vi-VN', {
        day: '2-digit', month: '2-digit', year: 'numeric',
    });
};

export const getInitials = (name = '') =>
    name.split(' ').map(w => w[0]).filter(Boolean).slice(-2).join('').toUpperCase();

export const getStatusLabel = (status) => ({
    pending: { label: 'Chờ duyệt', css: 'pending' },
    reviewed: { label: 'Đã xem xét', css: 'reviewed' },
    accepted: { label: 'Chấp nhận', css: 'accepted' },
    rejected: { label: 'Từ chối', css: 'rejected' },
    open: { label: 'Đang mở', css: 'open' },
    closed: { label: 'Đã đóng', css: 'closed' },
    active: { label: 'Active', css: 'active' },
    banned: { label: 'Banned', css: 'banned' },
}[status] || { label: status, css: 'pending' });

export const getRoleLabel = (role) => ({
    admin: 'Admin',
    employer: 'Employer',
    candidate: 'Candidate',
}[role] || role);

export const JOB_TYPES = ['full-time', 'part-time', 'remote', 'internship'];
export const LOCATIONS = ['Hà Nội', 'Hồ Chí Minh', 'Đà Nẵng', 'Toàn quốc'];
export const FIELDS = ['Backend', 'Frontend', 'Mobile', 'DevOps', 'Data/AI', 'UI/UX', 'QA'];