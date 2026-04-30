import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";

export default function EmployerSettings() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="employer" activeLabel="Cài đặt" />
      <div className="main-content">
        <Topbar title="Cài đặt nhà tuyển dụng" />
        <div className="content">
          <div className="section-card">
            Các tùy chọn nhận thông báo và bảo mật tài khoản sẽ hiển thị ở đây.
          </div>
        </div>
      </div>
    </div>
  );
}
