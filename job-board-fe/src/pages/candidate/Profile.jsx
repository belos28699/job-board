import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";
import useAuthStore from "../../store/authStore";

export default function CandidateProfile() {
  const { user } = useAuthStore();

  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="candidate" activeLabel="Hồ sơ cá nhân" />
      <div className="main-content">
        <Topbar title="Hồ sơ cá nhân" />
        <div className="content">
          <div className="section-card">
            <h5>Thông tin tài khoản</h5>
            <p>
              <strong>Họ tên:</strong> {user?.name || "-"}
            </p>
            <p>
              <strong>Email:</strong> {user?.email || "-"}
            </p>
            <p>
              <strong>Vai trò:</strong> Ứng viên
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
