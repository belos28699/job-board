// src/pages/candidate/Dashboard.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import { IC } from "../../constants/icons";
import { getStatusLabel, formatDate } from "../../utils/helpers";
import { applicationsApi } from "../../api/applications";
import useAuthStore from "../../store/authStore";
import { PROFILE_CHECKLIST } from "../../data/fakeData";

const QUICK_ACTIONS = [
  { icon: IC.search, label: "Tìm việc làm mới", to: "/jobs" },
  { icon: IC.filePerson, label: "Cập nhật hồ sơ", to: "/candidate/profile" },
  { icon: IC.bell, label: "Cài đặt thông báo", to: "/candidate/settings" },
];

export default function CandidateDashboard() {
  const { user } = useAuthStore();
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    applicationsApi
      .myList({ per_page: 5 })
      .then((res) => setApps(res.data.data || []))
      .finally(() => setLoading(false));
  }, []);

  const name = user?.name || "Ứng viên";
  const stats = [
    { icon: "📋", bg: "#EEF2FF", num: apps.length, label: "Đã ứng tuyển" },
    {
      icon: "✅",
      bg: "#ECFDF5",
      num: apps.filter((a) => a.status === "reviewed").length,
      label: "Được xem xét",
    },
    {
      icon: "🎉",
      bg: "#ECFDF5",
      num: apps.filter((a) => a.status === "accepted").length,
      label: "Chấp nhận",
    },
    {
      icon: "⏳",
      bg: "#FFF7ED",
      num: apps.filter((a) => a.status === "pending").length,
      label: "Đang chờ",
    },
  ];

  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="candidate" activeLabel="Dashboard" />
      <div className="main-content">
        <Topbar title="Dashboard" />
        <div className="content">
          <div className="mb-4">
            <h3
              style={{
                fontSize: "1.5rem",
                color: "var(--navy)",
                marginBottom: "0.2rem",
              }}
            >
              Xin chào, {name}! 👋
            </h3>
            <p style={{ color: "var(--gray-400)", fontSize: "0.9rem" }}>
              Quản lý đơn ứng tuyển và tìm kiếm cơ hội mới.
            </p>
          </div>

          {/* STATS */}
          <div className="row g-3 mb-4">
            {stats.map(({ icon, bg, num, label }) => (
              <div key={label} className="col-6 col-lg-3">
                <div className="stat-card">
                  <div className="stat-icon" style={{ background: bg }}>
                    {icon}
                  </div>
                  <div className="stat-number">{num}</div>
                  <div className="stat-label">{label}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="row g-4">
            <div className="col-lg-8">
              <div className="section-card">
                <div className="section-header">
                  <h5>Đơn ứng tuyển gần đây</h5>
                  <Link
                    to="/candidate/applications"
                    style={{
                      fontSize: "0.85rem",
                      color: "var(--navy)",
                      textDecoration: "none",
                    }}
                  >
                    Xem tất cả →
                  </Link>
                </div>
                {loading ? (
                  <LoadingSpinner />
                ) : (
                  <div className="table-responsive">
                    <table className="table mb-0">
                      <thead>
                        <tr>
                          <th>Vị trí</th>
                          <th>Ngày nộp</th>
                          <th>Trạng thái</th>
                        </tr>
                      </thead>
                      <tbody>
                        {apps.length === 0 ? (
                          <tr>
                            <td
                              colSpan={3}
                              style={{
                                textAlign: "center",
                                padding: "2rem",
                                color: "var(--gray-400)",
                              }}
                            >
                              Chưa có đơn ứng tuyển nào.{" "}
                              <Link to="/jobs" style={{ color: "var(--navy)" }}>
                                Tìm việc ngay →
                              </Link>
                            </td>
                          </tr>
                        ) : (
                          apps.map((app, i) => {
                            const st = getStatusLabel(app.status);
                            return (
                              <tr key={app.id || i}>
                                <td>
                                  <div
                                    style={{
                                      fontWeight: 600,
                                      color: "var(--navy)",
                                    }}
                                  >
                                    {app.job?.title}
                                  </div>
                                  <div
                                    style={{
                                      fontSize: "0.78rem",
                                      color: "var(--gray-400)",
                                    }}
                                  >
                                    {app.job?.company?.name}
                                  </div>
                                </td>
                                <td
                                  style={{
                                    color: "var(--gray-400)",
                                    fontSize: "0.85rem",
                                  }}
                                >
                                  {formatDate(app.created_at)}
                                </td>
                                <td>
                                  <span
                                    className={`status-badge status-${st.css}`}
                                  >
                                    {st.label}
                                  </span>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>

            <div className="col-lg-4">
              {/* PROFILE COMPLETION */}
              <div className="profile-card mb-4">
                <h6
                  style={{
                    fontSize: "0.9rem",
                    color: "rgba(255,255,255,0.7)",
                    marginBottom: "0.5rem",
                  }}
                >
                  Độ hoàn thiện hồ sơ
                </h6>
                <div className="profile-pct">65%</div>
                <div className="progress-bar-custom">
                  <div className="progress-fill" style={{ width: "65%" }}></div>
                </div>
                <p
                  style={{
                    fontSize: "0.82rem",
                    color: "rgba(255,255,255,0.5)",
                    marginBottom: "1rem",
                  }}
                >
                  Hoàn thiện hồ sơ để tăng cơ hội
                </p>
                {PROFILE_CHECKLIST.map(({ done, label }) => (
                  <div
                    key={label}
                    className={`profile-item ${done ? "done" : ""}`}
                  >
                    <i
                      className={done ? IC.checkCircleFill : IC.circle}
                      style={{
                        color: done ? "var(--gold)" : "rgba(255,255,255,0.3)",
                      }}
                    ></i>
                    {label}
                  </div>
                ))}
                <Link
                  to="/candidate/profile"
                  style={{
                    display: "block",
                    textAlign: "center",
                    background: "var(--gold)",
                    color: "var(--navy)",
                    borderRadius: 10,
                    padding: "0.6rem",
                    fontWeight: 700,
                    fontSize: "0.88rem",
                    textDecoration: "none",
                    marginTop: "1rem",
                  }}
                >
                  Hoàn thiện ngay
                </Link>
              </div>

              {/* QUICK ACTIONS */}
              <div className="section-card">
                <h5 style={{ marginBottom: "1rem" }}>Thao tác nhanh</h5>
                <div className="d-grid gap-2">
                  {QUICK_ACTIONS.map(({ icon, label, to }) => (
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
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
