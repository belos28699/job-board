import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";

export default function CandidateNotifications() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="candidate" activeLabel="Thông báo" />
      <div className="main-content">
        <Topbar title="Thông báo" />
        <div className="content">
          <div className="section-card">Bạn chưa có thông báo mới.</div>
        </div>
      </div>
    </div>
  );
}
