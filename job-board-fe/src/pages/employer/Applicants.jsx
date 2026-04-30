import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import { applicationsApi } from "../../api/applications";
import { jobsApi } from "../../api/jobs";
import { formatDate, getStatusLabel } from "../../utils/helpers";

export default function EmployerApplicants() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadApplicants = async () => {
    setLoading(true);
    try {
      const jobsRes = await jobsApi.myJobs();
      const jobs = jobsRes.data.data || [];
      const appResponses = await Promise.all(
        jobs.map((job) => applicationsApi.jobApps(job.id)),
      );
      const all = appResponses.flatMap((res) =>
        (res.data.data || []).map((application) => ({
          ...application,
          job_title: application.job?.title || "-",
        })),
      );
      setRows(all);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApplicants();
  }, []);

  const updateStatus = async (id, status) => {
    await applicationsApi.updateStatus(id, { status });
    setRows((current) =>
      current.map((row) => (row.id === id ? { ...row, status } : row)),
    );
    toast.success("Đã cập nhật trạng thái ứng viên");
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="employer" activeLabel="Ứng viên" />
      <div className="main-content">
        <Topbar title="Danh sách ứng viên" />
        <div className="content">
          <div className="section-card">
            {loading ? (
              <LoadingSpinner />
            ) : (
              <div className="table-responsive">
                <table className="table mb-0">
                  <thead>
                    <tr>
                      <th>Ứng viên</th>
                      <th>Công việc</th>
                      <th>Ngày nộp</th>
                      <th>Trạng thái</th>
                      <th>Hành động</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row) => {
                      const status = getStatusLabel(row.status);
                      return (
                        <tr key={row.id}>
                          <td>
                            {row.user?.name || "-"}
                            <div style={{ fontSize: "0.78rem", color: "var(--gray-400)" }}>
                              {row.user?.email || ""}
                            </div>
                          </td>
                          <td>{row.job_title}</td>
                          <td>{formatDate(row.created_at)}</td>
                          <td>
                            <span className={`status-badge status-${status.css}`}>
                              {status.label}
                            </span>
                          </td>
                          <td>
                            <select
                              className="sort-select"
                              value={row.status}
                              onChange={(event) => updateStatus(row.id, event.target.value)}
                            >
                              <option value="pending">Chờ duyệt</option>
                              <option value="reviewed">Đã xem xét</option>
                              <option value="accepted">Chấp nhận</option>
                              <option value="rejected">Từ chối</option>
                            </select>
                          </td>
                        </tr>
                      );
                    })}
                    {rows.length === 0 && (
                      <tr>
                        <td colSpan={5} style={{ textAlign: "center", padding: "2rem" }}>
                          Chưa có ứng viên nào.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
