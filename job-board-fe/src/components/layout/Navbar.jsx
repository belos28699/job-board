// src/components/layout/Navbar.jsx
import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuthStore from "../../store/authStore";
import { IC } from "../../constants/icons";

const DASHBOARD_PATH = {
  admin: "/admin/dashboard",
  employer: "/employer/dashboard",
  candidate: "/candidate/dashboard",
};

const ROLE_LABEL = {
  admin: "Admin",
  employer: "Nhà tuyển dụng",
  candidate: "Ứng viên",
};

export default function Navbar() {
  const navigate = useNavigate();
  const { isAuth, user, logout } = useAuthStore();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const dashboardPath = DASHBOARD_PATH[user?.role] || "/candidate/dashboard";

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((w) => w[0])
        .slice(-2)
        .join("")
        .toUpperCase()
    : "U";

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg">
      <div className="container">
        <Link className="navbar-brand" to="/">
          <span style={{ color: "inherit" }}>Job</span>
          <span>Board</span>
        </Link>
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
        >
          <i className={`${IC.list} text-white fs-4`}></i>
        </button>
        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav mx-auto gap-1">
            <li className="nav-item">
              <Link className="nav-link" to="/jobs">
                Việc làm
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/companies">
                Công ty
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/blog">
                Blog
              </Link>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-2 mt-3 mt-lg-0">
            {isAuth ? (
              <div ref={ref} style={{ position: "relative" }}>
                {/* Avatar button */}
                <button
                  onClick={() => setOpen(!open)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    background: "rgba(255,255,255,0.1)",
                    border: "1.5px solid rgba(255,255,255,0.2)",
                    borderRadius: 10,
                    padding: "0.4rem 0.9rem",
                    cursor: "pointer",
                    color: "#fff",
                  }}
                >
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      background: "var(--gold)",
                      color: "var(--navy)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    {initials}
                  </div>
                  <span
                    style={{
                      fontSize: "0.88rem",
                      fontWeight: 500,
                      maxWidth: 120,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {user?.name || "Tài khoản"}
                  </span>
                  <i
                    className={IC.arrowRight}
                    style={{
                      fontSize: "0.7rem",
                      opacity: 0.6,
                      transform: open ? "rotate(90deg)" : "rotate(0)",
                      transition: "transform 0.2s",
                    }}
                  ></i>
                </button>

                {/* Dropdown */}
                {open && (
                  <div
                    style={{
                      position: "absolute",
                      top: "calc(100% + 10px)",
                      right: 0,
                      minWidth: 210,
                      background: "var(--white)",
                      border: "1.5px solid var(--gray-100)",
                      borderRadius: 14,
                      boxShadow: "0 12px 40px rgba(11,30,61,0.15)",
                      zIndex: 300,
                      overflow: "hidden",
                    }}
                  >
                    {/* User info */}
                    <div
                      style={{
                        padding: "1rem 1.2rem",
                        borderBottom: "1px solid var(--gray-100)",
                      }}
                    >
                      <div
                        style={{
                          fontWeight: 600,
                          fontSize: "0.9rem",
                          color: "var(--navy)",
                        }}
                      >
                        {user?.name || "Người dùng"}
                      </div>
                      <div
                        style={{
                          fontSize: "0.78rem",
                          color: "var(--gray-400)",
                          marginTop: 2,
                        }}
                      >
                        {user?.email || ""}
                      </div>
                      <div style={{ marginTop: 6 }}>
                        <span
                          style={{
                            fontSize: "0.72rem",
                            fontWeight: 600,
                            borderRadius: 20,
                            padding: "0.15rem 0.6rem",
                            background:
                              user?.role === "admin"
                                ? "#EEF2FF"
                                : user?.role === "employer"
                                  ? "#ECFDF5"
                                  : "#FFF7ED",
                            color:
                              user?.role === "admin"
                                ? "#4F46E5"
                                : user?.role === "employer"
                                  ? "#16A34A"
                                  : "#EA580C",
                          }}
                        >
                          {ROLE_LABEL[user?.role] || "Ứng viên"}
                        </span>
                      </div>
                    </div>

                    {/* Menu */}
                    <div style={{ padding: "0.4rem 0" }}>
                      {[
                        {
                          icon: IC.dashboard,
                          label: "Dashboard",
                          to: dashboardPath,
                        },
                        {
                          icon: IC.person,
                          label: "Hồ sơ cá nhân",
                          to:
                            user?.role === "employer"
                              ? "/employer/company"
                              : "/candidate/profile",
                        },
                        {
                          icon: IC.gear,
                          label: "Cài đặt",
                          to:
                            user?.role === "admin"
                              ? "/admin/settings"
                              : user?.role === "employer"
                                ? "/employer/settings"
                                : "/candidate/settings",
                        },
                      ].map(({ icon, label, to }) => (
                        <Link
                          key={label}
                          to={to}
                          onClick={() => setOpen(false)}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            padding: "0.55rem 1.2rem",
                            textDecoration: "none",
                            color: "var(--gray-700)",
                            fontSize: "0.88rem",
                          }}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.background =
                              "var(--off-white)")
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.background = "transparent")
                          }
                        >
                          <i
                            className={icon}
                            style={{
                              width: 16,
                              textAlign: "center",
                              color: "var(--gray-400)",
                            }}
                          ></i>
                          {label}
                        </Link>
                      ))}
                    </div>

                    {/* Logout */}
                    <div
                      style={{
                        borderTop: "1px solid var(--gray-100)",
                        padding: "0.4rem 0",
                      }}
                    >
                      <button
                        onClick={handleLogout}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          padding: "0.55rem 1.2rem",
                          background: "none",
                          border: "none",
                          width: "100%",
                          textAlign: "left",
                          color: "#DC2626",
                          fontSize: "0.88rem",
                          cursor: "pointer",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.background = "#FEF2F2")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.background = "transparent")
                        }
                      >
                        <i
                          className={IC.logout}
                          style={{ width: 16, textAlign: "center" }}
                        ></i>
                        Đăng xuất
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link to="/login" className="nav-link btn-nav-login">
                  Đăng nhập
                </Link>
                <Link to="/register" className="nav-link btn-nav-register">
                  Đăng ký
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
