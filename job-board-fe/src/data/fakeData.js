// src/data/fakeData.js
// Tất cả mock data dùng tạm trong khi chưa có API thật

// ─── COMPANIES ──────────────────────────────────────────────
export const COMPANIES = {
    VNG: { initials: 'VN', style: { background: '#FFF3E0', color: '#E65100' }, name: 'VNG Corporation', location: 'TP.HCM', size: '1000+', web: 'vng.com.vn' },
    FPT: { initials: 'FP', style: { background: '#E8F5E9', color: '#2E7D32' }, name: 'FPT Software', location: 'Hà Nội' },
    TIKI: { initials: 'TK', style: { background: '#E3F2FD', color: '#1565C0' }, name: 'Tiki Corporation', location: 'Toàn quốc' },
    MOMO: { initials: 'MM', style: { background: '#FCE4EC', color: '#880E4F' }, name: 'MoMo', location: 'TP.HCM' },
    SHOPEE: { initials: 'SP', style: { background: '#F3E5F5', color: '#6A1B9A' }, name: 'Shopee Vietnam', location: 'TP.HCM' },
    GRAB: { initials: 'GB', style: { background: '#E0F7FA', color: '#006064' }, name: 'Grab Vietnam', location: 'Hà Nội' },
};

// ─── JOBS ────────────────────────────────────────────────────
export const JOBS = [
    {
        id: 1,
        title: 'Senior Laravel Developer',
        company: COMPANIES.VNG,
        type: 'Full-time',
        location: 'TP.HCM',
        salary: '25M – 45M',
        deadline: '30/06/2026',
        posted: '2 giờ trước',
        skills: ['Laravel', 'PHP', 'MySQL', 'Redis', 'Docker'],
        featured: true,
    },
    {
        id: 2,
        title: 'ReactJS Frontend Developer',
        company: COMPANIES.FPT,
        type: 'Full-time',
        location: 'Hà Nội',
        salary: '18M – 30M',
        deadline: '15/07/2026',
        posted: '5 giờ trước',
        skills: ['React', 'TypeScript', 'Vite'],
    },
    {
        id: 3,
        title: 'DevOps Engineer (AWS)',
        company: COMPANIES.TIKI,
        type: 'Remote',
        typeStyle: { background: '#F0FDF4', color: '#166534' },
        location: 'Toàn quốc',
        salary: '30M – 50M',
        deadline: '01/07/2026',
        posted: '1 ngày trước',
        skills: ['AWS', 'Docker', 'Kubernetes'],
    },
    {
        id: 4,
        title: 'Data Engineer',
        company: COMPANIES.MOMO,
        type: 'Full-time',
        location: 'TP.HCM',
        salary: '20M – 35M',
        deadline: '20/06/2026',
        posted: '1 ngày trước',
        skills: ['Python', 'Spark', 'Airflow'],
    },
    {
        id: 5,
        title: 'iOS Developer (Swift)',
        company: COMPANIES.SHOPEE,
        type: 'Full-time',
        location: 'TP.HCM',
        salary: '22M – 40M',
        deadline: '10/07/2026',
        posted: '2 ngày trước',
        skills: ['Swift', 'SwiftUI', 'iOS'],
    },
    {
        id: 6,
        title: 'Backend Engineer (Node.js)',
        company: COMPANIES.GRAB,
        type: 'Part-time',
        typeStyle: { background: '#FFF7ED', color: '#C2410C' },
        location: 'Hà Nội',
        salary: '15M – 25M',
        deadline: '25/06/2026',
        posted: '3 ngày trước',
        skills: ['Node.js', 'MongoDB', 'Redis'],
    },
];

// ─── CATEGORIES ──────────────────────────────────────────────
export const CATEGORIES = [
    { icon: '💻', name: 'Backend Dev', count: 342, bg: '#EEF2FF' },
    { icon: '🎨', name: 'Frontend Dev', count: 218, bg: '#FFF7ED' },
    { icon: '📱', name: 'Mobile Dev', count: 156, bg: '#ECFDF5' },
    { icon: '⚙️', name: 'DevOps / Cloud', count: 98, bg: '#FFF1F2' },
    { icon: '📊', name: 'Data / AI', count: 124, bg: '#F0FDF4' },
    { icon: '✏️', name: 'UI/UX Design', count: 87, bg: '#FEFCE8' },
    { icon: '🔍', name: 'QA / Testing', count: 65, bg: '#F5F3FF' },
    { icon: '➕', name: 'Xem tất cả', count: 1200, bg: 'var(--gray-100)', dashed: true },
];

// ─── NOTIFICATIONS ───────────────────────────────────────────
export const NOTIFICATIONS = [
    { id: 1, icon: '📋', bg: '#EEF2FF', text: 'VNG Corp đăng tin tuyển dụng mới', time: '2 phút trước', read: false },
    { id: 2, icon: '✅', bg: '#ECFDF5', text: 'Đơn ứng tuyển của bạn đã được xem xét', time: '1 giờ trước', read: false },
    { id: 3, icon: '📝', bg: '#FFF7ED', text: 'Trần Thị B ứng tuyển vào ReactJS Dev', time: '3 giờ trước', read: true },
    { id: 4, icon: '🆕', bg: '#F0FDF4', text: 'Nguyễn Văn A đăng ký tài khoản mới', time: '5 giờ trước', read: true },
];

// ─── CANDIDATE ───────────────────────────────────────────────
export const CANDIDATE_APPLICATIONS = [
    { company: COMPANIES.VNG, title: 'Senior Laravel Dev', date: '27/04/2026', status: 'reviewed', statusLabel: 'Đã xem xét', icon: 'bi-eye' },
    { company: COMPANIES.FPT, title: 'ReactJS Developer', date: '25/04/2026', status: 'pending', statusLabel: 'Chờ duyệt', icon: 'bi-clock' },
    { company: COMPANIES.TIKI, title: 'Backend Engineer', date: '20/04/2026', status: 'rejected', statusLabel: 'Từ chối', icon: 'bi-x-circle' },
];

export const CANDIDATE_RECOMMENDED = [
    { company: COMPANIES.MOMO, title: 'Data Engineer', meta: 'MoMo · TP.HCM · Full-time', salary: '20M–35M' },
    { company: COMPANIES.SHOPEE, title: 'PHP Developer', meta: 'Shopee · TP.HCM · Full-time', salary: '18M–32M' },
    { company: COMPANIES.GRAB, title: 'Node.js Developer', meta: 'Grab · Hà Nội · Remote', salary: '22M–38M' },
];

export const CANDIDATE_STATS = [
    { icon: '📋', bg: '#EEF2FF', num: 3, label: 'Đã ứng tuyển', trend: '+1 tuần này' },
    { icon: '✅', bg: '#ECFDF5', num: 1, label: 'Được xem xét', trend: 'Mới cập nhật' },
    { icon: '🔖', bg: '#FFF7ED', num: 8, label: 'Đã lưu', trend: null },
    { icon: '👁️', bg: '#F0FDF4', num: 24, label: 'Việc phù hợp', trend: 'Hôm nay' },
];

export const PROFILE_CHECKLIST = [
    { done: true, label: 'Thông tin cơ bản' },
    { done: true, label: 'Avatar' },
    { done: false, label: 'Upload CV' },
    { done: false, label: 'Kinh nghiệm làm việc' },
    { done: false, label: 'Kỹ năng' },
];

// ─── EMPLOYER ────────────────────────────────────────────────
export const EMPLOYER_JOBS = [
    { title: 'Senior Laravel Dev', meta: 'Full-time · TP.HCM · Deadline 30/06', count: 8, status: 'open', statusLabel: 'Đang mở' },
    { title: 'ReactJS Developer', meta: 'Full-time · Hà Nội · Deadline 15/07', count: 12, status: 'open', statusLabel: 'Đang mở' },
    { title: 'DevOps Engineer', meta: 'Remote · Toàn quốc · Deadline 01/07', count: 5, status: 'open', statusLabel: 'Đang mở' },
    { title: 'UI/UX Designer', meta: 'Full-time · TP.HCM · Hết hạn', count: 3, status: 'closed', statusLabel: 'Đã đóng' },
];

export const EMPLOYER_APPLICANTS = [
    { name: 'Trần Văn B', time: '2 giờ trước', position: 'Laravel Dev', status: 'pending', label: 'Mới' },
    { name: 'Lê Thị C', time: '5 giờ trước', position: 'ReactJS Dev', status: 'reviewed', label: 'Xem xét' },
    { name: 'Phạm Văn D', time: '1 ngày trước', position: 'DevOps', status: 'accepted', label: 'Chấp nhận' },
    { name: 'Nguyễn Thị E', time: '2 ngày trước', position: 'ReactJS Dev', status: 'rejected', label: 'Từ chối' },
];

export const EMPLOYER_STATS = [
    { icon: '📢', bg: '#ECFDF5', num: 4, label: 'Tin đang đăng' },
    { icon: '👥', bg: '#EEF2FF', num: 28, label: 'Tổng ứng viên' },
    { icon: '⏳', bg: '#FFF7ED', num: 12, label: 'Chờ xem xét' },
    { icon: '✅', bg: '#F0FDF4', num: 3, label: 'Đã chấp nhận' },
];

// ─── ADMIN ───────────────────────────────────────────────────
export const ADMIN_USERS = [
    { name: 'Nguyễn Văn A', email: 'candidate@test.com', role: 'candidate', roleLabel: 'Candidate', status: 'active', date: '26/04/2026' },
    { name: 'Công ty ABC', email: 'employer@test.com', role: 'employer', roleLabel: 'Employer', status: 'active', date: '26/04/2026' },
    { name: 'Công ty XYZ', email: 'xyz@company.com', role: 'employer', roleLabel: 'Employer', status: 'banned', date: '27/04/2026' },
    { name: 'Admin', email: 'admin@jobboard.com', role: 'admin', roleLabel: 'Admin', status: 'active', date: '26/04/2026' },
];

export const ADMIN_JOBS = [
    { title: 'Senior Laravel Dev', company: 'VNG Corp', count: 8, status: 'open' },
    { title: 'ReactJS Developer', company: 'FPT Software', count: 12, status: 'open' },
    { title: 'UI/UX Designer', company: 'Shopee VN', count: 3, status: 'closed' },
];

export const ADMIN_ACTIVITIES = [
    { icon: '🆕', bg: '#ECFDF5', text: 'Nguyễn Văn A đăng ký tài khoản mới', time: '2 phút trước' },
    { icon: '📋', bg: '#EEF2FF', text: 'VNG Corp đăng tin tuyển dụng mới', time: '15 phút trước' },
    { icon: '📝', bg: '#FFF7ED', text: 'Trần Thị B ứng tuyển vào ReactJS Dev', time: '1 giờ trước' },
    { icon: '🚫', bg: '#FEF2F2', text: 'Admin khóa tài khoản xyz@company.com', time: '3 giờ trước' },
    { icon: '✅', bg: '#F0FDF4', text: 'FPT Software chấp nhận ứng viên Lê Văn C', time: '5 giờ trước' },
];

export const ADMIN_STATS = [
    { icon: '👥', bg: '#EEF2FF', num: '1,284', label: 'Tổng người dùng', trend: '+24 tuần này' },
    { icon: '📋', bg: '#ECFDF5', num: '342', label: 'Tin đang hoạt động', trend: '+12 hôm nay' },
    { icon: '📝', bg: '#FFF7ED', num: '2,841', label: 'Đơn ứng tuyển', trend: '+87 tuần này' },
    { icon: '🚫', bg: '#FEF2F2', num: '3', label: 'Tài khoản bị khóa', trend: null },
];

export const ADMIN_USER_DISTRIBUTION = [
    { label: 'Candidates', value: '856 (67%)', pct: 67, color: 'var(--navy)' },
    { label: 'Employers', value: '425 (33%)', pct: 33, color: 'var(--gold)' },
    { label: 'Admins', value: '3 (<1%)', pct: 2, color: '#4F46E5' },
];

// ─── HOME ────────────────────────────────────────────────────
export const HERO_STATS = [
    { num: '8,400+', label: 'Việc làm' },
    { num: '2,100+', label: 'Công ty' },
    { num: '94%', label: 'Tìm được việc' },
];

export const PARTNER_COMPANIES = ['VNG', 'FPT', 'VNPT', 'Tiki', 'Shopee', 'Momo', 'Grab'];