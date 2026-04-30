// src/pages/admin/Dashboard.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import { IC } from "../../constants/icons";
import {
  getStatusLabel,
  getRoleLabel,
  formatDate,
  formatSalary,
} from "../../utils/helpers";
import api from "../../api/axios";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/admin/dashboard")
      .then((res) => setStats(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  const statCards = stats
    ? [
        {
          icon: "👥",
          bg: "#EEF2FF",
          num: stats.total_users,
          label: "Tổng người dùng",
          trend: null,
        },
        {
          icon: "📋",
          bg: "#ECFDF5",
          num: stats.total_jobs,
          label: "Tin đang hoạt động",
          trend: null,
        },
        {
          icon: "📝",
          bg: "#FFF7ED",
          num: stats.total_applications,
          label: "Đơn ứng tuyển",
          trend: null,
        },
        {
          icon: "🏢",
          bg: "#F0FDF4",
          num: stats.total_companies,
          label: "Công ty",
          trend: null,
        },
      ]
    : [];

  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="admin" activeLabel="Dashboard" />
      <div className="main-content">
        <Topbar title="Admin Dashboard" showSearch={true} />
        <div className="content">
          <div className="mb-4">
            <h3
              style={{
                fontSize: "1.5rem",
                color: "var(--navy)",
                marginBottom: "0.2rem",
              }}
            >
              Tổng quan hệ thống
            </h3>
          </div>

          {loading ? (
            <LoadingSpinner />
          ) : (
            <>
              {/* STATS */}
              <div className="row g-3 mb-4">
                {statCards.map(({ icon, bg, num, label }) => (
                  <div key={label} className="col-6 col-lg-3">
                    <div className="stat-card">
                      <div className="stat-icon" style={{ background: bg }}>
                        {icon}
                      </div>
                      <div className="stat-number">
                        {num?.toLocaleString() ?? 0}
                      </div>
                      <div className="stat-label">{label}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="row g-4">
                <div className="col-lg-8">
                  {/* RECENT USERS */}
                  <div className="section-card">
                    <div className="section-header">
                      <h5>Người dùng mới nhất</h5>
                      <Link
                        to="/admin/users"
                        style={{
                          fontSize: "0.85rem",
                          color: "var(--navy)",
                          textDecoration: "none",
                        }}
                      >
                        Xem tất cả →
                      </Link>
                    </div>
                    <div className="table-responsive">
                      <table className="table mb-0">
                        <thead>
                          <tr>
                            <th>Người dùng</th>
                            <th>Role</th>
                            <th>Trạng thái</th>
                            <th>Ngày tạo</th>
                            <th>Hành động</th>
                          </tr>
                        </thead>
                        <tbody>
                          {(stats?.recent_users || []).map((u) => {
                            const st = getStatusLabel(u.status || "active");
                            return (
                              <tr key={u.id}>
                                <td>
                                  <div
                                    style={{
                                      fontWeight: 600,
                                      fontSize: "0.88rem",
                                    }}
                                  >
                                    {u.name}
                                  </div>
                                  <div
                                    style={{
                                      fontSize: "0.75rem",
                                      color: "var(--gray-400)",
                                    }}
                                  >
                                    {u.email}
                                  </div>
                                </td>
                                <td>
                                  <span className={`role-badge role-${u.role}`}>
                                    {getRoleLabel(u.role)}
                                  </span>
                                </td>
                                <td>
                                  <span
                                    className={`status-badge status-${st.css}`}
                                  >
                                    ● {st.label}
                                  </span>
                                </td>
                                <td
                                  style={{
                                    fontSize: "0.8rem",
                                    color: "var(--gray-400)",
                                  }}
                                >
                                  {formatDate(u.created_at)}
                                </td>
                                <td>
                                  <div className="d-flex gap-1">
                                    <button className="action-btn">
                                      <i className={IC.eyeAction}></i>
                                    </button>
                                    {u.role !== "admin" && (
                                      <button className="action-btn warn">
                                        <i className={IC.lock}></i>
                                      </button>
                                    )}
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* RECENT JOBS */}
                  <div className="section-card">
                    <div className="section-header">
                      <h5>Tin tuyển dụng gần đây</h5>
                      <Link
                        to="/admin/jobs"
                        style={{
                          fontSize: "0.85rem",
                          color: "var(--navy)",
                          textDecoration: "none",
                        }}
                      >
                        Xem tất cả →
                      </Link>
                    </div>
                    <div className="table-responsive">
                      <table className="table mb-0">
                        <thead>
                          <tr>
                            <th>Tiêu đề</th>
                            <th>Công ty</th>
                            <th>Lương</th>
                            <th>Ứng viên</th>
                            <th>Trạng thái</th>
                          </tr>
                        </thead>
                        <tbody>
                          {(stats?.recent_jobs || []).map((job) => {
                            const st = getStatusLabel(job.status || "open");
                            return (
                              <tr key={job.id}>
                                <td
                                  style={{
                                    fontWeight: 600,
                                    fontSize: "0.85rem",
                                    color: "var(--navy)",
                                  }}
                                >
                                  {job.title}
                                </td>
                                <td style={{ fontSize: "0.82rem" }}>
                                  {job.company?.name}
                                </td>
                                <td style={{ fontSize: "0.82rem" }}>
                                  {formatSalary(job.salary_min, job.salary_max)}
                                </td>
                                <td style={{ fontWeight: 600 }}>
                                  {job.applications_count ?? 0}
                                </td>
                                <td>
                                  <span
                                    className={`status-badge status-${st.css}`}
                                  >
                                    ● {st.label}
                                  </span>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                <div className="col-lg-4">
                  {/* QUICK LINKS */}
                  <div className="section-card mb-4">
                    <h5 style={{ marginBottom: "1rem" }}>Quản lý nhanh</h5>
                    <div className="d-grid gap-2">
                      {[
                        {
                          icon: IC.people,
                          label: "Quản lý người dùng",
                          to: "/admin/users",
                        },
                        {
                          icon: IC.briefcase,
                          label: "Tin tuyển dụng",
                          to: "/admin/jobs",
                        },
                        {
                          icon: IC.fileText,
                          label: "Đơn ứng tuyển",
                          to: "/admin/applications",
                        },
                        {
                          icon: IC.barChart,
                          label: "Thống kê chi tiết",
                          to: "/admin/stats",
                        },
                      ].map(({ icon, label, to }) => (
                        <Link
                          key={label}
                          to={to}
                          style={{
                            background: "var(--off-white)",
                            border: "1.5px solid var(--gray-100)",
                            borderRadius: 10,
                            padding: "0.75rem 1rem",
                            textDecoration: "none",
                            color: "var(--navy)",
                            fontSize: "0.88rem",
                            fontWeight: 500,
                            display: "flex",
                            alignItems: "center",
                            gap: "0.6rem",
                          }}
                        >
                          <i className={icon}></i> {label}
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* RECENT APPLICATIONS */}
                  {stats?.recent_applications?.length > 0 && (
                    <div className="section-card">
                      <div className="section-header">
                        <h5>Đơn ứng tuyển mới</h5>
                      </div>
                      {stats.recent_applications.map((app, i) => (
                        <div
                          key={app.id}
                          style={{
                            display: "flex",
                            gap: "0.8rem",
                            padding: "0.7rem 0",
                            borderBottom:
                              i < stats.recent_applications.length - 1
                                ? "1px solid var(--gray-100)"
                                : "none",
                          }}
                        >
                          <div
                            style={{
                              width: 32,
                              height: 32,
                              borderRadius: "50%",
                              background: "#EEF2FF",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: "0.85rem",
                              flexShrink: 0,
                            }}
                          >
                            📝
                          </div>
                          <div>
                            <div
                              style={{
                                fontSize: "0.85rem",
                                color: "var(--gray-700)",
                                fontWeight: 500,
                              }}
                            >
                              {app.candidate?.name}
                            </div>
                            <div
                              style={{
                                fontSize: "0.75rem",
                                color: "var(--gray-400)",
                              }}
                            >
                              → {app.job?.title}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
