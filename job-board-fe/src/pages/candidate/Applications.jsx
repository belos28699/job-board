import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import { applicationsApi } from "../../api/applications";
import { formatDate, getStatusLabel } from "../../utils/helpers";

export default function CandidateApplications() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await applicationsApi.myList();
      setApps(res.data.data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const cancelApplication = async (id) => {
    if (!confirm("Bạn chắc chắn muốn hủy đơn ứng tuyển này?")) return;
    await applicationsApi.cancel(id);
    toast.success("Đã hủy đơn ứng tuyển");
    fetchData();
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="candidate" activeLabel="Đã ứng tuyển" />
      <div className="main-content">
        <Topbar title="Đơn đã ứng tuyển" />
        <div className="content">
          <div className="section-card">
            {loading ? (
              <LoadingSpinner />
            ) : (
              <div className="table-responsive">
                <table className="table mb-0">
                  <thead>
                    <tr>
                      <th>Vị trí</th>
                      <th>Công ty</th>
                      <th>Ngày nộp</th>
                      <th>Trạng thái</th>
                      <th>Hành động</th>
                    </tr>
                  </thead>
                  <tbody>
                    {apps.map((app) => {
                      const st = getStatusLabel(app.status);
                      return (
                        <tr key={app.id}>
                          <td>{app.job?.title || "-"}</td>
                          <td>{app.job?.company?.name || "-"}</td>
                          <td>{formatDate(app.created_at)}</td>
                          <td>
                            <span className={`status-badge status-${st.css}`}>
                              {st.label}
                            </span>
                          </td>
                          <td>
                            {app.status === "pending" && (
                              <button
                                className="action-btn danger"
                                onClick={() => cancelApplication(app.id)}
                              >
                                Hủy
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                    {apps.length === 0 && (
                      <tr>
                        <td colSpan={5} style={{ textAlign: "center", padding: "2rem" }}>
                          Bạn chưa ứng tuyển công việc nào.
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
