import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";

export default function CandidateSettings() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="candidate" activeLabel="Cài đặt" />
      <div className="main-content">
        <Topbar title="Cài đặt tài khoản" />
        <div className="content">
          <div className="section-card">
            Cấu hình thông báo và quyền riêng tư sẽ hiển thị ở đây.
          </div>
        </div>
      </div>
    </div>
  );
}
