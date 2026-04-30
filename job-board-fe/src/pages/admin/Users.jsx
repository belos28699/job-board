// src/pages/admin/Users.jsx
import { useState, useEffect } from "react";
import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import Pagination from "../../components/common/Pagination";
import { IC } from "../../constants/icons";
import { getStatusLabel, getRoleLabel, formatDate } from "../../utils/helpers";
import api from "../../api/axios";
import toast from "react-hot-toast";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [roleFilter, setRoleFilter] = useState("");
  const [search, setSearch] = useState("");

  const fetchUsers = async (p = page) => {
    setLoading(true);
    try {
      const res = await api.get("/admin/users", {
        params: { page: p, role: roleFilter, search },
      });
      const { data, meta } = res.data;
      setUsers(data);
      setLastPage(meta?.last_page || 1);
      setTotal(meta?.total || data.length);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers(1);
  }, [roleFilter]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchUsers(1);
  };

  const toggleBan = async (id) => {
    await api.patch(`/admin/users/${id}/ban`);
    toast.success("Đã cập nhật trạng thái!");
    fetchUsers();
  };

  const deleteUser = async (id) => {
    if (!confirm("Xác nhận xóa người dùng này?")) return;
    await api.delete(`/admin/users/${id}`);
    toast.success("Đã xóa người dùng!");
    fetchUsers();
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="admin" activeLabel="Người dùng" />
      <div className="main-content">
        <Topbar title="Quản lý người dùng" showSearch={false} />
        <div className="content">
          {/* Filter bar */}
          <div className="section-card mb-0">
            <div className="d-flex flex-wrap gap-3 align-items-center justify-content-between">
              <form onSubmit={handleSearch} style={{ display: "flex", gap: 8 }}>
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Tìm theo tên, email..."
                  style={{
                    border: "1.5px solid var(--gray-100)",
                    borderRadius: 8,
                    padding: "0.4rem 0.8rem",
                    fontSize: "0.88rem",
                    outline: "none",
                    width: 240,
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
              <div className="d-flex gap-2 align-items-center">
                <span style={{ fontSize: "0.82rem", color: "var(--gray-400)" }}>
                  Role:
                </span>
                {["", "admin", "employer", "candidate"].map((r) => (
                  <button
                    key={r}
                    onClick={() => setRoleFilter(r)}
                    style={{
                      border: "1.5px solid",
                      borderColor:
                        roleFilter === r ? "var(--navy)" : "var(--gray-100)",
                      borderRadius: 8,
                      padding: "0.3rem 0.8rem",
                      fontSize: "0.82rem",
                      cursor: "pointer",
                      background:
                        roleFilter === r ? "var(--navy)" : "transparent",
                      color: roleFilter === r ? "#fff" : "var(--gray-700)",
                      fontWeight: roleFilter === r ? 600 : 400,
                    }}
                  >
                    {r || "Tất cả"}
                  </button>
                ))}
              </div>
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
                      <th>Người dùng</th>
                      <th>Role</th>
                      <th>Trạng thái</th>
                      <th>Ngày tạo</th>
                      <th>Hành động</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => {
                      const status = u.status || (u.banned_at ? "banned" : "active");
                      const st = getStatusLabel(status);
                      return (
                        <tr key={u.id}>
                          <td>
                            <div
                              style={{ fontWeight: 600, fontSize: "0.88rem" }}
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
                            {formatDate(u.created_at)}
                          </td>
                          <td>
                            <div className="d-flex gap-1">
                              <button className="action-btn" title="Xem">
                                <i className={IC.eyeAction}></i>
                              </button>
                              {u.role !== "admin" && (
                                <button
                                  className="action-btn warn"
                                  title={
                                    status === "banned" ? "Mở khóa" : "Khóa"
                                  }
                                  onClick={() => toggleBan(u.id)}
                                >
                                  <i
                                    className={
                                      status === "banned"
                                        ? IC.unlock
                                        : IC.lock
                                    }
                                  ></i>
                                </button>
                              )}
                              {u.role !== "admin" && (
                                <button
                                  className="action-btn danger"
                                  title="Xóa"
                                  onClick={() => deleteUser(u.id)}
                                >
                                  <i className={IC.trash}></i>
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                    {users.length === 0 && (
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
                fetchUsers(p);
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
