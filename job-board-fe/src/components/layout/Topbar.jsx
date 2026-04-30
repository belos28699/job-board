// src/components/layout/Topbar.jsx
import { useState, useRef, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import useAuthStore from "../../store/authStore";
import { IC } from "../../constants/icons";
import { NOTIFICATIONS } from "../../data/fakeData";

function useClickOutside(ref, handler) {
  useEffect(() => {
    const listener = (e) => {
      if (!ref.current || ref.current.contains(e.target)) return;
      handler();
    };
    document.addEventListener("mousedown", listener);
    return () => document.removeEventListener("mousedown", listener);
  }, [ref, handler]);
}

export default function Topbar({ title, showSearch = false, extra = null }) {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const [showNotif, setShowNotif] = useState(false);
  const [showUser, setShowUser] = useState(false);
  const [notifs, setNotifs] = useState(NOTIFICATIONS);

  const notifRef = useRef(null);
  const userRef = useRef(null);

  useClickOutside(notifRef, () => setShowNotif(false));
  useClickOutside(userRef, () => setShowUser(false));

  const unread = notifs.filter((n) => !n.read).length;

  const markAllRead = () =>
    setNotifs((n) => n.map((x) => ({ ...x, read: true })));
  const clearAll = () => setNotifs([]);
  const markRead = (id) =>
    setNotifs((n) => n.map((x) => (x.id === id ? { ...x, read: true } : x)));

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((w) => w[0])
        .slice(-2)
        .join("")
        .toUpperCase()
    : "U";

  const isAdmin = user?.role === "admin";
  const avatarClass = isAdmin ? "user-avatar-admin" : "user-avatar";

  const dashboardPath =
    user?.role === "admin"
      ? "/admin/dashboard"
      : user?.role === "employer"
        ? "/employer/dashboard"
        : "/candidate/dashboard";
  const profilePath = user?.role === "employer" ? "/employer/company" : "/candidate/profile";
  const settingsPath =
    user?.role === "admin"
      ? "/admin/settings"
      : user?.role === "employer"
        ? "/employer/settings"
        : "/candidate/settings";
  const notificationsPath =
    user?.role === "employer" ? "/employer/notifications" : "/candidate/notifications";

  return (
    <div className="topbar">
      <div className="d-flex align-items-center gap-3">
        <button
          className="btn-notif d-lg-none"
          onClick={() =>
            document.getElementById("sidebar").classList.toggle("show")
          }
        >
          <i className={IC.list}></i>
        </button>
        <h4>{title}</h4>
      </div>

      <div className="topbar-right">
        {/* SEARCH (admin only) */}
        {showSearch && (
          <div style={{ position: "relative" }}>
            <input
              type="text"
              placeholder="Tìm kiếm..."
              style={{
                border: "1.5px solid var(--gray-100)",
                borderRadius: 8,
                padding: "0.4rem 0.8rem 0.4rem 2rem",
                fontSize: "0.85rem",
                outline: "none",
                background: "var(--off-white)",
                width: 200,
              }}
            />
            <i
              className="bi bi-search"
              style={{
                position: "absolute",
                left: "0.6rem",
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--gray-400)",
                fontSize: "0.9rem",
              }}
            ></i>
          </div>
        )}

        {/* EXTRA (e.g. employer post job button) */}
        {extra && extra}

        {/* NOTIFICATION */}
        <div ref={notifRef} style={{ position: "relative" }}>
          <div
            className="btn-notif"
            onClick={() => {
              setShowNotif(!showNotif);
              setShowUser(false);
            }}
          >
            <i className={IC.bell}></i>
            {unread > 0 && <span className="dot"></span>}
          </div>

          {showNotif && (
            <div
              style={{
                position: "absolute",
                top: "calc(100% + 10px)",
                right: 0,
                width: 340,
                background: "var(--white)",
                border: "1.5px solid var(--gray-100)",
                borderRadius: 14,
                boxShadow: "0 12px 40px rgba(11,30,61,0.12)",
                zIndex: 200,
                overflow: "hidden",
              }}
            >
              {/* Header */}
              <div
                style={{
                  padding: "1rem 1.2rem",
                  borderBottom: "1px solid var(--gray-100)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span
                    style={{
                      fontWeight: 600,
                      fontSize: "0.95rem",
                      color: "var(--navy)",
                    }}
                  >
                    Thông báo
                  </span>
                  {unread > 0 && (
                    <span
                      style={{
                        background: "#EF4444",
                        color: "#fff",
                        borderRadius: 100,
                        padding: "0.1rem 0.5rem",
                        fontSize: "0.7rem",
                        fontWeight: 700,
                      }}
                    >
                      {unread}
                    </span>
                  )}
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  {unread > 0 && (
                    <button
                      onClick={markAllRead}
                      style={{
                        background: "none",
                        border: "none",
                        fontSize: "0.78rem",
                        color: "var(--navy)",
                        cursor: "pointer",
                        fontWeight: 500,
                      }}
                    >
                      <i className={`${IC.check} me-1`}></i>Đọc tất cả
                    </button>
                  )}
                  {notifs.length > 0 && (
                    <button
                      onClick={clearAll}
                      style={{
                        background: "none",
                        border: "none",
                        fontSize: "0.78rem",
                        color: "var(--gray-400)",
                        cursor: "pointer",
                      }}
                    >
                      <i className={`${IC.trash} me-1`}></i>Xóa tất cả
                    </button>
                  )}
                </div>
              </div>

              {/* List */}
              <div style={{ maxHeight: 320, overflowY: "auto" }}>
                {notifs.length === 0 ? (
                  <div
                    style={{
                      padding: "2.5rem 1rem",
                      textAlign: "center",
                      color: "var(--gray-400)",
                    }}
                  >
                    <i
                      className={IC.bellSlash}
                      style={{
                        fontSize: "2rem",
                        display: "block",
                        marginBottom: 8,
                      }}
                    ></i>
                    Không có thông báo nào
                  </div>
                ) : (
                  notifs.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => markRead(n.id)}
                      style={{
                        display: "flex",
                        gap: 12,
                        padding: "0.85rem 1.2rem",
                        borderBottom: "1px solid var(--gray-100)",
                        background: n.read
                          ? "transparent"
                          : "rgba(11,30,61,0.03)",
                        cursor: "pointer",
                        transition: "background 0.15s",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.background = "var(--off-white)")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.background = n.read
                          ? "transparent"
                          : "rgba(11,30,61,0.03)")
                      }
                    >
                      <div
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: "50%",
                          background: n.bg,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "0.9rem",
                          flexShrink: 0,
                        }}
                      >
                        {n.icon}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div
                          style={{
                            fontSize: "0.85rem",
                            color: "var(--text)",
                            lineHeight: 1.5,
                            fontWeight: n.read ? 400 : 600,
                          }}
                        >
                          {n.text}
                        </div>
                        <div
                          style={{
                            fontSize: "0.75rem",
                            color: "var(--gray-400)",
                            marginTop: 3,
                          }}
                        >
                          {n.time}
                        </div>
                      </div>
                      {!n.read && (
                        <div
                          style={{
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            background: "var(--navy)",
                            flexShrink: 0,
                            marginTop: 6,
                          }}
                        ></div>
                      )}
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              {notifs.length > 0 && (
                <div
                  style={{
                    padding: "0.75rem 1.2rem",
                    borderTop: "1px solid var(--gray-100)",
                    textAlign: "center",
                  }}
                >
                  <Link
                    to={notificationsPath}
                    onClick={() => setShowNotif(false)}
                    style={{
                      fontSize: "0.82rem",
                      color: "var(--navy)",
                      textDecoration: "none",
                      fontWeight: 500,
                    }}
                  >
                    Xem tất cả thông báo{" "}
                    <i className={`${IC.arrowRight} ms-1`}></i>
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>

        {/* USER AVATAR */}
        <div ref={userRef} style={{ position: "relative" }}>
          <div
            className={avatarClass}
            style={{ cursor: "pointer" }}
            onClick={() => {
              setShowUser(!showUser);
              setShowNotif(false);
            }}
          >
            {initials}
          </div>

          {showUser && (
            <div
              style={{
                position: "absolute",
                top: "calc(100% + 10px)",
                right: 0,
                width: 220,
                background: "var(--white)",
                border: "1.5px solid var(--gray-100)",
                borderRadius: 14,
                boxShadow: "0 12px 40px rgba(11,30,61,0.12)",
                zIndex: 200,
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
                    className={`role-badge role-${user?.role || "candidate"}`}
                  >
                    {user?.role === "admin"
                      ? "Admin"
                      : user?.role === "employer"
                        ? "Employer"
                        : "Candidate"}
                  </span>
                </div>
              </div>

              {/* Menu items */}
              <div style={{ padding: "0.5rem 0" }}>
                {[
                  {
                    icon: "bi-grid-1x2",
                    label: "Dashboard",
                    to: dashboardPath,
                  },
                  { icon: "bi-person", label: "Hồ sơ cá nhân", to: profilePath },
                  { icon: "bi-gear", label: "Cài đặt", to: settingsPath },
                ].map(({ icon, label, to }) => (
                  <Link
                    key={label}
                    to={to}
                    onClick={() => setShowUser(false)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "0.55rem 1.2rem",
                      textDecoration: "none",
                      color: "var(--gray-700)",
                      fontSize: "0.88rem",
                      transition: "background 0.15s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.background = "var(--off-white)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background = "transparent")
                    }
                  >
                    <i
                      className={`bi ${icon}`}
                      style={{
                        width: 16,
                        textAlign: "center",
                        color: "var(--gray-400)",
                      }}
                    ></i>
                    {label}
                  </Link>
                ))}

                <div
                  style={{
                    borderTop: "1px solid var(--gray-100)",
                    marginTop: "0.5rem",
                    paddingTop: "0.5rem",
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
                      transition: "background 0.15s",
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
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
