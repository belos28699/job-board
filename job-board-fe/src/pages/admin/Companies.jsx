// src/pages/admin/Companies.jsx
import { useEffect, useState } from "react";
import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import { companyApi } from "../../api/company";

export default function AdminCompanies() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    companyApi
      .list({ per_page: 50 })
      .then((res) => setList(res.data.data || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="admin" activeLabel="Công ty" />
      <div className="main-content">
        <Topbar title="Quản lý công ty" showSearch />
        <div className="content">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h3
                style={{
                  fontSize: "1.4rem",
                  color: "var(--navy)",
                  marginBottom: "0.2rem",
                }}
              >
                Công ty
              </h3>
              <p style={{ color: "var(--gray-400)", fontSize: "0.88rem" }}>
                {list.length} công ty đã đăng ký
              </p>
            </div>
          </div>

          <div className="row g-3">
            {loading ? (
              <LoadingSpinner />
            ) : (
              list.map((c) => (
                <div key={c.id} className="col-md-6 col-lg-4">
                  <div
                    style={{
                      background: "var(--white)",
                      borderRadius: 14,
                      border: "1.5px solid var(--gray-100)",
                      padding: "1.2rem",
                      display: "flex",
                      gap: "1rem",
                      alignItems: "flex-start",
                    }}
                  >
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 12,
                        background: "#EEF2FF",
                        color: "#4F46E5",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 700,
                        flexShrink: 0,
                      }}
                    >
                      {c.name?.slice(0, 2)?.toUpperCase() || "CO"}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontWeight: 600,
                          color: "var(--navy)",
                          marginBottom: "0.2rem",
                        }}
                      >
                        {c.name}
                      </div>
                      {c.location && (
                        <div
                          style={{
                            fontSize: "0.82rem",
                            color: "var(--gray-400)",
                          }}
                        >
                          {c.location}
                        </div>
                      )}
                      {c.website && (
                        <div
                          style={{
                            fontSize: "0.82rem",
                            color: "var(--gray-400)",
                            marginTop: 2,
                          }}
                        >
                          {c.website}
                        </div>
                      )}
                      {typeof c.jobs_count === "number" && (
                        <div
                          style={{
                            fontSize: "0.82rem",
                            color: "var(--gray-400)",
                            marginTop: 2,
                          }}
                        >
                          {c.jobs_count} vị trí tuyển dụng
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
