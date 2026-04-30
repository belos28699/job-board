// src/components/layout/Footer.jsx
import { Link } from "react-router-dom";
import { IC } from "../../constants/icons";

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4">
            <div className="footer-brand">
              Job<span>Board</span>
            </div>
            <p style={{ fontSize: "0.88rem", lineHeight: 1.7, maxWidth: 280 }}>
              Nền tảng kết nối việc làm IT hàng đầu Việt Nam.
            </p>
            <div className="d-flex gap-3 mt-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                style={{ color: "rgba(255,255,255,0.5)", fontSize: "1.2rem" }}
              >
                <i className={IC.facebook}></i>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                style={{ color: "rgba(255,255,255,0.5)", fontSize: "1.2rem" }}
              >
                <i className={IC.linkedin}></i>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                style={{ color: "rgba(255,255,255,0.5)", fontSize: "1.2rem" }}
              >
                <i className={IC.twitter}></i>
              </a>
            </div>
          </div>
          <div className="col-6 col-lg-2">
            <h6>Ứng viên</h6>
            <Link to="/jobs">Tìm việc làm</Link>
            <Link to="/candidate/profile">Hồ sơ của tôi</Link>
            <Link to="/candidate/applications">Việc đã ứng tuyển</Link>
          </div>
          <div className="col-6 col-lg-2">
            <h6>Nhà tuyển dụng</h6>
            <Link to="/employer/post-job">Đăng tin tuyển dụng</Link>
            <Link to="/employer/jobs">Quản lý tin đăng</Link>
            <Link to="/employer/applicants">Tìm ứng viên</Link>
          </div>
          <div className="col-6 col-lg-2">
            <h6>Về chúng tôi</h6>
            <Link to="/">Giới thiệu</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/companies">Liên hệ</Link>
          </div>
          <div className="col-6 col-lg-2">
            <h6>Hỗ trợ</h6>
            <Link to="/blog">FAQ</Link>
            <Link to="/blog">Điều khoản</Link>
            <Link to="/blog">Chính sách</Link>
          </div>
        </div>
        <hr className="footer-divider" />
        <div className="d-flex flex-wrap justify-content-between align-items-center footer-bottom">
          <span>© 2026 JobBoard. All rights reserved.</span>
          <span>Made with ❤️ in Vietnam</span>
        </div>
      </div>
    </footer>
  );
}
