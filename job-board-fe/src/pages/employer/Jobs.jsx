import { useEffect } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import useJobStore from "../../store/jobStore";
import { formatDate, getStatusLabel } from "../../utils/helpers";

export default function EmployerJobs() {
  const { myJobs, loading, fetchMyJobs, deleteJob } = useJobStore();

  useEffect(() => {
    fetchMyJobs();
  }, []);

  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="employer" activeLabel="Tin đã đăng" />
      <div className="main-content">
        <Topbar title="Tin tuyển dụng đã đăng" />
        <div className="content">
          <div className="section-card">
            {loading ? (
              <LoadingSpinner />
            ) : (
              <div className="table-responsive">
                <table className="table mb-0">
                  <thead>
                    <tr>
                      <th>Tiêu đề</th>
                      <th>Loại</th>
                      <th>Ngày đăng</th>
                      <th>Trạng thái</th>
                      <th>Hành động</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myJobs.map((job) => {
                      const st = getStatusLabel(job.status);
                      return (
                        <tr key={job.id}>
                          <td>{job.title}</td>
                          <td>{job.type}</td>
                          <td>{formatDate(job.created_at)}</td>
                          <td>
                            <span className={`status-badge status-${st.css}`}>
                              {st.label}
                            </span>
                          </td>
                          <td>
                            <div className="d-flex gap-2">
                              <Link to={`/jobs/${job.id}`} className="action-btn">
                                Xem
                              </Link>
                              <button
                                className="action-btn danger"
                                onClick={() => deleteJob(job.id)}
                              >
                                Xóa
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                    {myJobs.length === 0 && (
                      <tr>
                        <td colSpan={5} style={{ textAlign: "center", padding: "2rem" }}>
                          Chưa có tin tuyển dụng nào.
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
