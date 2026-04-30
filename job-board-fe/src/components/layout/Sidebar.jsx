// src/components/layout/Sidebar.jsx
import { Link, useNavigate } from "react-router-dom";
import useAuthStore from "../../store/authStore";
import { IC } from "../../constants/icons";

const MENUS = {
  candidate: [
    {
      section: "Tổng quan",
      items: [
        { icon: IC.dashboard, label: "Dashboard", to: "/candidate/dashboard" },
      ],
    },
    {
      section: "Việc làm",
      items: [
        { icon: IC.search, label: "Tìm việc làm", to: "/jobs" },
        {
          icon: IC.send,
          label: "Đã ứng tuyển",
          to: "/candidate/applications",
          badge: 3,
        },
        { icon: IC.bookmark, label: "Việc đã lưu", to: "/candidate/saved" },
      ],
    },
    {
      section: "Tài khoản",
      items: [
        { icon: IC.person, label: "Hồ sơ cá nhân", to: "/candidate/profile" },
        {
          icon: IC.bell,
          label: "Thông báo",
          to: "/candidate/notifications",
          badge: 2,
        },
        { icon: IC.gear, label: "Cài đặt", to: "/candidate/settings" },
      ],
    },
  ],
  employer: [
    {
      section: "Tổng quan",
      items: [
        { icon: IC.dashboard, label: "Dashboard", to: "/employer/dashboard" },
      ],
    },
    {
      section: "Tuyển dụng",
      items: [
        {
          icon: IC.plusCircle,
          label: "Đăng tin mới",
          to: "/employer/post-job",
        },
        {
          icon: IC.listUl,
          label: "Tin đã đăng",
          to: "/employer/jobs",
          badge: 4,
        },
        {
          icon: IC.people,
          label: "Ứng viên",
          to: "/employer/applicants",
          badge: 12,
        },
      ],
    },
    {
      section: "Công ty",
      items: [
        { icon: IC.building, label: "Hồ sơ công ty", to: "/employer/company" },
      ],
    },
    {
      section: "Tài khoản",
      items: [
        {
          icon: IC.bell,
          label: "Thông báo",
          to: "/employer/notifications",
          badge: 3,
        },
        { icon: IC.gear, label: "Cài đặt", to: "/employer/settings" },
      ],
    },
  ],
  admin: [
    {
      section: "Tổng quan",
      items: [
        { icon: IC.speedometer, label: "Dashboard", to: "/admin/dashboard" },
      ],
    },
    {
      section: "Xem theo role",
      items: [
        {
          icon: IC.dashboard,
          label: "Dashboard Employer",
          to: "/employer/dashboard",
        },
        {
          icon: IC.dashboard,
          label: "Dashboard Candidate",
          to: "/candidate/dashboard",
        },
      ],
    },
    {
      section: "Quản lý",
      items: [
        {
          icon: IC.people,
          label: "Người dùng",
          to: "/admin/users",
          badge: 5,
          badgeRed: true,
        },
        { icon: IC.briefcase, label: "Tin tuyển dụng", to: "/admin/jobs" },
        { icon: IC.building, label: "Công ty", to: "/admin/companies" },
        {
          icon: IC.fileText,
          label: "Đơn ứng tuyển",
          to: "/admin/applications",
        },
      ],
    },
    {
      section: "Hệ thống",
      items: [
        { icon: IC.barChart, label: "Thống kê", to: "/admin/stats" },
        { icon: IC.gear, label: "Cấu hình", to: "/admin/settings" },
      ],
    },
  ],
};

export default function Sidebar({
  role = "candidate",
  activeLabel = "Dashboard",
}) {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const menu = MENUS[role] || MENUS.candidate;
  const isAdmin = role === "admin";

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((w) => w[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : isAdmin
      ? "AD"
      : role === "employer"
        ? "AB"
        : "NA";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="sidebar" id="sidebar">
      <div className="sidebar-brand">
        <Link to="/" className="logo">
          Job<span>Board</span>
        </Link>
        {isAdmin && <span className="admin-badge">Admin Panel</span>}
      </div>

      <div className="sidebar-user">
        <div className="d-flex align-items-center gap-3">
          <div className={isAdmin ? "user-avatar-admin" : "user-avatar"}>
            {initials}
          </div>
          <div>
            <div className="user-name">
              {user?.name ||
                (isAdmin
                  ? "Administrator"
                  : role === "employer"
                    ? "Công ty ABC Tech"
                    : "Nguyễn Văn A")}
            </div>
            <div
              className="user-role"
              style={{
                color: isAdmin ? "var(--gold)" : "rgba(255,255,255,0.4)",
              }}
            >
              {isAdmin
                ? "Super Admin"
                : role === "employer"
                  ? "Nhà tuyển dụng"
                  : "Ứng viên"}
            </div>
          </div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {menu.map(({ section, items }) => (
          <div key={section}>
            <div className="nav-section-label">{section}</div>
            {items.map(({ icon, label, to, badge, badgeRed }) => (
              <Link
                key={label}
                to={to}
                className={`sidebar-link ${activeLabel === label ? "active" : ""}`}
              >
                <i className={icon}></i> {label}
                {badge && (
                  <span
                    className={`badge-count ${badgeRed ? "badge-count-red" : ""}`}
                  >
                    {badge}
                  </span>
                )}
              </Link>
            ))}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="btn-logout" onClick={handleLogout}>
          <i className={IC.logout}></i> Đăng xuất
        </button>
      </div>
    </div>
  );
}
