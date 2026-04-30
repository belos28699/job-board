// src/pages/admin/AdminJobs.jsx
import { useState, useEffect } from "react";
import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import Pagination from "../../components/common/Pagination";
import { IC } from "../../constants/icons";
import { getStatusLabel, formatDate, formatSalary } from "../../utils/helpers";
import api from "../../api/axios";
import toast from "react-hot-toast";

export default function AdminJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");

  const fetchJobs = async (p = page) => {
    setLoading(true);
    try {
      const res = await api.get("/admin/jobs", { params: { page:p, search } });
      const { data, meta } = res.data;
      setJobs(data);
      setLastPage(meta?.last_page || 1);
      setTotal(meta?.total || data.length);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs(1);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchJobs(1);
  };

  const toggleStatus = async (id) => {
    await api.patch(`/admin/jobs/${id}/toggle-status`);
    toast.success("Đã cập nhật trạng thái!");
    fetchJobs();
  };

  const deleteJob = async (id) => {
    if (!confirm("Xác nhận xóa tin này?")) return;
    await api.delete(`/admin/jobs/${id}`);
    toast.success("Đã xóa tin tuyển dụng!");
    fetchJobs();
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="admin" activeLabel="Tin tuyển dụng" />
      <div className="main-content">
        <Topbar title="Quản lý tin tuyển dụng" />
        <div className="content">
          <div className="section-card mb-0">
            <div className="d-flex gap-3 align-items-center justify-content-between">
              <form onSubmit={handleSearch} style={{ display: "flex", gap: 8 }}>
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Tìm theo tiêu đề, công ty..."
                  style={{
                    border: "1.5px solid var(--gray-100)",
                    borderRadius: 8,
                    padding: "0.4rem 0.8rem",
                    fontSize: "0.88rem",
                    outline: "none",
                    width: 280,
                  }}
                />
                <button
                  type="submit"
                  style={{
                    background: "var(--navy)",
                    color: "#fff",
                    border: "none",
                    borderRadius: 8,
                    padding: "0.4rem 1rem",
                    cursor: "pointer",
                  }}
                >
                  <i className={IC.search}></i>
                </button>
              </form>
              <span style={{ fontSize: "0.85rem", color: "var(--gray-400)" }}>
                Tổng: <strong style={{ color: "var(--navy)" }}>{total}</strong>
              </span>
            </div>
          </div>
          <div className="section-card">
            {loading ? (
              <LoadingSpinner />
            ) : (
              <div className="table-responsive">
                <table className="table mb-0">
                  <thead>
                    <tr>
                      <th>Tiêu đề</th>
                      <th>Công ty</th>
                      <th>Lương</th>
                      <th>Ứng viên</th>
                      <th>Trạng thái</th>
                      <th>Ngày đăng</th>
                      <th>Hành động</th>
                    </tr>
                  </thead>
                  <tbody>
                    {jobs.map((job) => {
                      const st = getStatusLabel(job.status || "open");
                      return (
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
                          <td style={{ fontSize: "0.82rem" }}>
                            {formatSalary(job.salary_min, job.salary_max)}
                          </td>
                          <td style={{ fontWeight: 600 }}>
                            {job.applications_count ?? 0}
                          </td>
                          <td>
                            <span className={`status-badge status-${st.css}`}>
                              ● {st.label}
                            </span>
                          </td>
                          <td
                            style={{
                              fontSize: "0.8rem",
                              color: "var(--gray-400)",
                            }}
                          >
                            {formatDate(job.created_at)}
                          </td>
                          <td>
                            <div className="d-flex gap-1">
                              <button
                                className="action-btn"
                                onClick={() => toggleStatus(job.id)}
                                title="Toggle status"
                              >
                                <i
                                  className={
                                    job.status === "open"
                                      ? IC.slash
                                      : IC.checkCircle
                                  }
                                ></i>
                              </button>
                              <button
                                className="action-btn danger"
                                onClick={() => deleteJob(job.id)}
                              >
                                <i className={IC.trash}></i>
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                    {jobs.length === 0 && (
                      <tr>
                        <td
                          colSpan={7}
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
                fetchJobs(p);
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
