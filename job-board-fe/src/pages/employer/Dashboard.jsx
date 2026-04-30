// src/pages/employer/Dashboard.jsx
import { Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";
import useAuthStore from "../../store/authStore";
import { IC } from "../../constants/icons";
import useJobStore from "../../store/jobStore";
import { applicationsApi } from "../../api/applications";
import { formatDate, getStatusLabel } from "../../utils/helpers";

export default function EmployerDashboard() {
  const { user } = useAuthStore();
  const { myJobs, fetchMyJobs } = useJobStore();
  const [latestApps, setLatestApps] = useState([]);

  useEffect(() => {
    fetchMyJobs();
  }, []);

  useEffect(() => {
    const run = async () => {
      const appResponses = await Promise.all(
        (myJobs || []).slice(0, 5).map((j) => applicationsApi.jobApps(j.id)),
      );
      const all = appResponses
        .flatMap((res) => res.data.data || [])
        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
        .slice(0, 5);
      setLatestApps(all);
    };

    if (myJobs.length > 0) run();
    else setLatestApps([]);
  }, [myJobs]);

  const stats = useMemo(
    () => [
      { icon: "📋", bg: "#EEF2FF", num: myJobs.length, label: "Tin đã đăng" },
      {
        icon: "✅",
        bg: "#ECFDF5",
        num: myJobs.filter((j) => j.status === "open").length,
        label: "Tin đang mở",
      },
      {
        icon: "⏸️",
        bg: "#FFF7ED",
        num: myJobs.filter((j) => j.status === "closed").length,
        label: "Tin đã đóng",
      },
      {
        icon: "👤",
        bg: "#ECFDF5",
        num: latestApps.length,
        label: "Ứng viên mới",
      },
    ],
    [myJobs, latestApps],
  );

  const name = user?.name || "Công ty ABC Tech";

  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="employer" activeLabel="Dashboard" />
      <div className="main-content">
        <Topbar
          title="Dashboard Nhà tuyển dụng"
          extra={
            <Link to="/employer/post-job" className="btn-gold-sm">
              <i className={IC.plus}></i> Đăng tin mới
            </Link>
          }
        />
        <div className="content">
          <div className="mb-4">
            <h3
              style={{
                fontSize: "1.5rem",
                color: "var(--navy)",
                marginBottom: "0.2rem",
              }}
            >
              Xin chào, {name}! 🏢
            </h3>
            <p style={{ color: "var(--gray-400)", fontSize: "0.9rem" }}>
              Bạn có{" "}
              <strong style={{ color: "var(--navy)" }}>
                {latestApps.length} ứng viên mới
              </strong>{" "}
              đang chờ xem xét.
            </p>
          </div>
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
            <div className="col-lg-7">
              <div className="section-card">
                <div className="section-header">
                  <h5>Tin tuyển dụng của bạn</h5>
                  <Link to="/employer/post-job" className="btn-gold-sm">
                    <i className={IC.plus}></i> Đăng tin mới
                  </Link>
                </div>
                <div className="table-responsive">
                  <table className="table mb-0">
                    <thead>
                      <tr>
                        <th>Vị trí</th>
                        <th>Ứng viên</th>
                        <th>Trạng thái</th>
                        <th>Hành động</th>
                      </tr>
                    </thead>
                    <tbody>
                      {myJobs.slice(0, 5).map((job) => (
                        <tr key={job.id}>
                          <td>
                            <div
                              style={{
                                fontWeight: 600,
                                color: "var(--navy)",
                                fontSize: "0.88rem",
                              }}
                            >
                              {job.title}
                            </div>
                            <div
                              style={{
                                fontSize: "0.75rem",
                                color: "var(--gray-400)",
                              }}
                            >
                              {job.location}
                            </div>
                          </td>
                          <td>
                            <span
                              style={{ fontWeight: 600, color: "var(--navy)" }}
                            >
                              {job.applications_count ?? 0}
                            </span>{" "}
                            <span
                              style={{
                                color: "var(--gray-400)",
                                fontSize: "0.78rem",
                              }}
                            >
                              ứng viên
                            </span>
                          </td>
                          <td>
                            <span
                              className={`status-badge status-${job.status}`}
                            >
                              ● {getStatusLabel(job.status).label}
                            </span>
                          </td>
                          <td>
                            <div className="d-flex gap-1">
                              <button className="action-btn">
                                <i className={IC.eyeAction}></i>
                              </button>
                              <button className="action-btn">
                                <i className={IC.pencil}></i>
                              </button>
                              <button className="action-btn danger">
                                <i className={IC.trash}></i>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {myJobs.length === 0 && (
                        <tr>
                          <td colSpan={4} style={{ textAlign: "center", padding: "1rem" }}>
                            Chưa có tin tuyển dụng.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="section-card">
                <div className="section-header">
                  <h5>Ứng viên mới nhất</h5>
                  <Link
                    to="/employer/applicants"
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
                        <th>Ứng viên</th>
                        <th>Vị trí</th>
                        <th>Trạng thái</th>
                      </tr>
                    </thead>
                    <tbody>
                      {latestApps.map((a) => (
                        <tr key={a.id}>
                          <td>
                            <div
                              style={{ fontWeight: 600, fontSize: "0.85rem" }}
                            >
                              {a.user?.name || "-"}
                            </div>
                            <div
                              style={{
                                fontSize: "0.75rem",
                                color: "var(--gray-400)",
                              }}
                            >
                              {formatDate(a.created_at)}
                            </div>
                          </td>
                          <td
                            style={{
                              fontSize: "0.82rem",
                              color: "var(--gray-700)",
                            }}
                          >
                            {a.job?.title || "-"}
                          </td>
                          <td>
                            <span className={`status-badge status-${a.status}`}>
                              {getStatusLabel(a.status).label}
                            </span>
                          </td>
                        </tr>
                      ))}
                      {latestApps.length === 0 && (
                        <tr>
                          <td colSpan={3} style={{ textAlign: "center", padding: "1rem" }}>
                            Chưa có ứng viên mới.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
