// src/pages/admin/Stats.jsx
import { useState, useEffect } from "react";
import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import api from "../../api/axios";

export default function AdminStats() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/admin/dashboard")
      .then((res) => {
        setStats(res.data.data);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <div style={{ display: "flex" }}>
        <Sidebar role="admin" activeLabel="Thống kê" />
        <div className="main-content">
          <Topbar title="Thống kê" />
          <LoadingSpinner />
        </div>
      </div>
    );

  const cards = stats
    ? [
        {
          icon: "👥",
          bg: "#EEF2FF",
          num: stats.total_users ?? 0,
          label: "Tổng người dùng",
        },
        {
          icon: "📋",
          bg: "#ECFDF5",
          num: stats.total_jobs ?? 0,
          label: "Tổng tin tuyển dụng",
        },
        {
          icon: "📝",
          bg: "#FFF7ED",
          num: stats.total_applications ?? 0,
          label: "Tổng đơn ứng tuyển",
        },
        {
          icon: "🏢",
          bg: "#F0FDF4",
          num: stats.total_companies ?? 0,
          label: "Công ty",
        },
      ]
    : [];

  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="admin" activeLabel="Thống kê" />
      <div className="main-content">
        <Topbar title="Thống kê hệ thống" />
        <div className="content">
          <div className="row g-3 mb-4">
            {cards.map(({ icon, bg, num, label }) => (
              <div key={label} className="col-6 col-lg-3">
                <div className="stat-card">
                  <div className="stat-icon" style={{ background: bg }}>
                    {icon}
                  </div>
                  <div className="stat-number">{num?.toLocaleString()}</div>
                  <div className="stat-label">{label}</div>
                </div>
              </div>
            ))}
          </div>

          {stats?.recent_jobs?.length > 0 && (
            <div className="section-card">
              <div className="section-header">
                <h5>Tin tuyển dụng mới nhất</h5>
              </div>
              <div className="table-responsive">
                <table className="table mb-0">
                  <thead>
                    <tr>
                      <th>Tiêu đề</th>
                      <th>Công ty</th>
                      <th>Địa điểm</th>
                      <th>Ứng viên</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.recent_jobs.map((job) => (
                      <tr key={job.id}>
                        <td
                          style={{
                            fontWeight: 600,
                            color: "var(--navy)",
                            fontSize: "0.88rem",
                          }}
                        >
                          {job.title}
                        </td>
                        <td style={{ fontSize: "0.82rem" }}>
                          {job.company?.name}
                        </td>
                        <td style={{ fontSize: "0.82rem" }}>{job.location}</td>
                        <td style={{ fontWeight: 600 }}>
                          {job.applications_count ?? 0}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {stats?.recent_users?.length > 0 && (
            <div className="section-card">
              <div className="section-header">
                <h5>Người dùng đăng ký gần đây</h5>
              </div>
              <div className="table-responsive">
                <table className="table mb-0">
                  <thead>
                    <tr>
                      <th>Tên</th>
                      <th>Email</th>
                      <th>Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.recent_users.map((u) => (
                      <tr key={u.id}>
                        <td style={{ fontWeight: 600, fontSize: "0.88rem" }}>
                          {u.name}
                        </td>
                        <td
                          style={{
                            fontSize: "0.82rem",
                            color: "var(--gray-400)",
                          }}
                        >
                          {u.email}
                        </td>
                        <td>
                          <span className={`role-badge role-${u.role}`}>
                            {u.role}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
