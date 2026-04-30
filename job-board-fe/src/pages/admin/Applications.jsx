// src/pages/admin/Applications.jsx
import { useState, useEffect } from "react";
import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import Pagination from "../../components/common/Pagination";
import { getStatusLabel, formatDate } from "../../utils/helpers";
import api from "../../api/axios";

export default function AdminApplications() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [total, setTotal] = useState(0);

  const fetchApps = async (p = page) => {
    setLoading(true);
    try {
      const res = await api.get("/admin/applications", { params: { page: p } });
      const { data, meta } = res.data;
      setApps(data);
      setLastPage(meta?.last_page || 1);
      setTotal(meta?.total || data.length);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApps(1);
  }, []);

  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="admin" activeLabel="Đơn ứng tuyển" />
      <div className="main-content">
        <Topbar title="Quản lý đơn ứng tuyển" />
        <div className="content">
          <div className="section-card">
            <div className="section-header">
              <h5>Tất cả đơn ứng tuyển</h5>
              <span style={{ fontSize: "0.85rem", color: "var(--gray-400)" }}>
                Tổng: <strong style={{ color: "var(--navy)" }}>{total}</strong>
              </span>
            </div>
            {loading ? (
              <LoadingSpinner />
            ) : (
              <div className="table-responsive">
                <table className="table mb-0">
                  <thead>
                    <tr>
                      <th>Ứng viên</th>
                      <th>Vị trí</th>
                      <th>Công ty</th>
                      <th>Ngày nộp</th>
                      <th>Trạng thái</th>
                    </tr>
                  </thead>
                  <tbody>
                    {apps.map((app) => {
                      const st = getStatusLabel(app.status);
                      return (
                        <tr key={app.id}>
                          <td>
                            <div
                              style={{ fontWeight: 600, fontSize: "0.88rem" }}
                            >
                              {app.candidate?.name}
                            </div>
                            <div
                              style={{
                                fontSize: "0.75rem",
                                color: "var(--gray-400)",
                              }}
                            >
                              {app.candidate?.email}
                            </div>
                          </td>
                          <td
                            style={{
                              fontSize: "0.85rem",
                              color: "var(--navy)",
                              fontWeight: 500,
                            }}
                          >
                            {app.job?.title}
                          </td>
                          <td style={{ fontSize: "0.82rem" }}>
                            {app.job?.company?.name}
                          </td>
                          <td
                            style={{
                              fontSize: "0.8rem",
                              color: "var(--gray-400)",
                            }}
                          >
                            {formatDate(app.created_at)}
                          </td>
                          <td>
                            <span className={`status-badge status-${st.css}`}>
                              {st.label}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                    {apps.length === 0 && (
                      <tr>
                        <td
                          colSpan={5}
                          style={{
                            textAlign: "center",
                            padding: "2rem",
                            color: "var(--gray-400)",
                          }}
                        >
                          Không có dữ liệu
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
            <Pagination
              currentPage={page}
              lastPage={lastPage}
              onPageChange={(p) => {
                setPage(p);
                fetchApps(p);
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
