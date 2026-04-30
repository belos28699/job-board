// src/pages/admin/Settings.jsx
import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";
import { IC } from "../../constants/icons";

const SECTIONS = [
  {
    title: "Bảo mật",
    icon: IC.shieldCheck,
    items: [
      {
        label: "Yêu cầu xác thực 2 bước",
        desc: "Bắt buộc 2FA cho tất cả admin",
        active: true,
      },
      {
        label: "Giới hạn đăng nhập sai",
        desc: "Khóa tài khoản sau 5 lần sai",
        active: true,
      },
      {
        label: "Session timeout",
        desc: "Tự động đăng xuất sau 30 phút không hoạt động",
        active: false,
      },
    ],
  },
  {
    title: "Cấu hình hệ thống",
    icon: IC.gear,
    items: [
      {
        label: "Cho phép đăng ký mới",
        desc: "Người dùng có thể tự tạo tài khoản",
        active: true,
      },
      {
        label: "Duyệt tin trước khi đăng",
        desc: "Tin tuyển dụng cần admin phê duyệt",
        active: false,
      },
      {
        label: "Email thông báo",
        desc: "Gửi email khi có hoạt động mới",
        active: true,
      },
    ],
  },
];

export default function AdminSettings() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="admin" activeLabel="Cấu hình" />
      <div className="main-content">
        <Topbar title="Cài đặt hệ thống" />
        <div className="content">
          <div className="mb-4">
            <h3
              style={{
                fontSize: "1.4rem",
                color: "var(--navy)",
                marginBottom: "0.2rem",
              }}
            >
              Cài đặt & Cấu hình
            </h3>
            <p style={{ color: "var(--gray-400)", fontSize: "0.88rem" }}>
              Quản lý cấu hình bảo mật và hệ thống
            </p>
          </div>

          <div className="row g-4">
            {SECTIONS.map(({ title, icon, items }) => (
              <div key={title} className="col-lg-6">
                <div
                  style={{
                    background: "var(--white)",
                    borderRadius: 14,
                    border: "1.5px solid var(--gray-100)",
                    padding: "1.5rem",
                  }}
                >
                  <div className="d-flex align-items-center gap-2 mb-3">
                    <i
                      className={icon}
                      style={{ color: "var(--navy)", fontSize: "1.1rem" }}
                    ></i>
                    <h6
                      style={{
                        fontWeight: 600,
                        color: "var(--navy)",
                        margin: 0,
                      }}
                    >
                      {title}
                    </h6>
                  </div>
                  {items.map(({ label, desc, active }) => (
                    <div
                      key={label}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        justifyContent: "space-between",
                        padding: "0.75rem 0",
                        borderBottom: "1px solid var(--gray-100)",
                      }}
                    >
                      <div style={{ flex: 1, paddingRight: "1rem" }}>
                        <div
                          style={{
                            fontWeight: 500,
                            fontSize: "0.88rem",
                            color: "var(--navy)",
                          }}
                        >
                          {label}
                        </div>
                        <div
                          style={{
                            fontSize: "0.78rem",
                            color: "var(--gray-400)",
                            marginTop: 2,
                          }}
                        >
                          {desc}
                        </div>
                      </div>
                      <div
                        style={{
                          width: 44,
                          height: 24,
                          borderRadius: 99,
                          cursor: "pointer",
                          flexShrink: 0,
                          marginTop: 2,
                          background: active
                            ? "var(--navy)"
                            : "var(--gray-100)",
                          position: "relative",
                          transition: "background 0.2s",
                        }}
                      >
                        <div
                          style={{
                            position: "absolute",
                            top: 3,
                            width: 18,
                            height: 18,
                            borderRadius: "50%",
                            background: "#fff",
                            transition: "left 0.2s",
                            left: active ? 23 : 3,
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Logs */}
            <div className="col-12">
              <div
                style={{
                  background: "var(--white)",
                  borderRadius: 14,
                  border: "1.5px solid var(--gray-100)",
                  padding: "1.5rem",
                }}
              >
                <div className="d-flex align-items-center gap-2 mb-3">
                  <i
                    className={IC.journal}
                    style={{ color: "var(--navy)", fontSize: "1.1rem" }}
                  ></i>
                  <h6
                    style={{ fontWeight: 600, color: "var(--navy)", margin: 0 }}
                  >
                    Logs hệ thống
                  </h6>
                </div>
                {[
                  {
                    time: "28/04/2026 10:15",
                    action: "Admin đăng nhập",
                    ip: "192.168.1.1",
                    status: "success",
                  },
                  {
                    time: "28/04/2026 09:42",
                    action: "Khóa tài khoản xyz@company.com",
                    ip: "192.168.1.1",
                    status: "warning",
                  },
                  {
                    time: "27/04/2026 16:30",
                    action: "Cập nhật cấu hình email",
                    ip: "192.168.1.1",
                    status: "success",
                  },
                  {
                    time: "27/04/2026 14:10",
                    action: "Đăng nhập thất bại (3 lần)",
                    ip: "10.0.0.55",
                    status: "error",
                  },
                ].map((log, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "1rem",
                      padding: "0.65rem 0",
                      borderBottom: "1px solid var(--gray-100)",
                      fontSize: "0.83rem",
                    }}
                  >
                    <span style={{ color: "var(--gray-400)", minWidth: 140 }}>
                      {log.time}
                    </span>
                    <span style={{ flex: 1, color: "var(--gray-700)" }}>
                      {log.action}
                    </span>
                    <span style={{ color: "var(--gray-400)", minWidth: 100 }}>
                      {log.ip}
                    </span>
                    <span
                      style={{
                        borderRadius: 20,
                        padding: "0.15rem 0.6rem",
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        background:
                          log.status === "success"
                            ? "#ECFDF5"
                            : log.status === "error"
                              ? "#FEF2F2"
                              : "#FFF7ED",
                        color:
                          log.status === "success"
                            ? "#16A34A"
                            : log.status === "error"
                              ? "#DC2626"
                              : "#EA580C",
                      }}
                    >
                      {log.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
