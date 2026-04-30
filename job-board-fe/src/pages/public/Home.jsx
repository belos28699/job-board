// src/pages/public/Home.jsx
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import { IC } from "../../constants/icons";
import {
  CATEGORIES,
  JOBS,
  HERO_STATS,
  PARTNER_COMPANIES,
} from "../../data/fakeData";

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="hero">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <div className="hero-badge animate-in">
                <i className={`${IC.lightning} me-1`}></i> 1,200+ việc làm mới
                mỗi tuần
              </div>
              <h1 className="animate-in animate-delay-1">
                Tìm công việc
                <br />
                <em>phù hợp</em> với
                <br />
                bạn
              </h1>
              <p className="animate-in animate-delay-2">
                Hàng nghìn cơ hội việc làm IT từ các công ty hàng đầu Việt Nam
                và quốc tế.
              </p>

              <div className="search-box animate-in animate-delay-2">
                <span className="input-group-text">
                  <i className={IC.search}></i>
                </span>
                <input type="text" placeholder="Tên công việc, kỹ năng..." />
                <div className="divider"></div>
                <span className="input-group-text">
                  <i className={IC.geoAlt}></i>
                </span>
                <input type="text" placeholder="Địa điểm" />
                <button
                  className="btn-search me-1"
                  onClick={() => navigate("/jobs")}
                >
                  Tìm kiếm
                </button>
              </div>

              <div className="hero-stats animate-in animate-delay-3">
                {HERO_STATS.map(({ num, label }) => (
                  <div
                    key={label}
                    style={{ display: "flex", flexDirection: "column" }}
                  >
                    <span
                      style={{
                        fontFamily: "Playfair Display, serif",
                        fontSize: "1.8rem",
                        fontWeight: 700,
                        color: "var(--white)",
                        lineHeight: 1,
                      }}
                    >
                      {num}
                    </span>
                    <span
                      style={{
                        fontSize: "0.8rem",
                        color: "rgba(255,255,255,0.5)",
                        marginTop: "0.2rem",
                      }}
                    >
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-5 d-none d-lg-flex justify-content-center">
              <div className="hero-card-float animate-in animate-delay-2">
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 10,
                    background: "var(--gold)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                    color: "var(--navy)",
                    marginBottom: "1rem",
                  }}
                >
                  VN
                </div>
                <h6
                  style={{
                    fontSize: "1rem",
                    fontWeight: 600,
                    marginBottom: "0.3rem",
                  }}
                >
                  Senior Laravel Developer
                </h6>
                <p
                  style={{
                    fontSize: "0.8rem",
                    color: "rgba(255,255,255,0.6)",
                    margin: 0,
                  }}
                >
                  VNG Corporation · Hồ Chí Minh
                </p>
                <div>
                  <span
                    style={{
                      background: "rgba(201,168,76,0.2)",
                      color: "var(--gold)",
                      borderRadius: 6,
                      padding: "0.25rem 0.7rem",
                      fontSize: "0.75rem",
                      marginTop: "1rem",
                      display: "inline-block",
                    }}
                  >
                    Full-time
                  </span>
                </div>
                <div
                  style={{
                    fontSize: "0.85rem",
                    color: "rgba(255,255,255,0.8)",
                    marginTop: "0.5rem",
                  }}
                >
                  <i className={IC.currency}></i> 25M – 45M VNĐ/tháng
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPANIES */}
      <div className="companies-strip">
        <div className="container text-center">
          <p
            style={{
              fontSize: "0.8rem",
              textTransform: "uppercase",
              letterSpacing: 1,
              color: "var(--gray-400)",
              marginBottom: "1.5rem",
              fontWeight: 600,
            }}
          >
            Đối tác tuyển dụng tin cậy
          </p>
          <div className="d-flex align-items-center justify-content-center flex-wrap gap-4">
            {PARTNER_COMPANIES.map((c) => (
              <div key={c} className="company-logo-placeholder">
                {c}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CATEGORIES */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="section-title">Khám phá theo lĩnh vực</h2>
            <p className="section-sub">
              Tìm việc làm theo chuyên ngành bạn yêu thích
            </p>
          </div>
          <div className="row g-3">
            {CATEGORIES.map((c) => (
              <div key={c.name} className="col-6 col-md-4 col-lg-3">
                <button
                  type="button"
                  onClick={() => navigate("/jobs")}
                  className="category-card"
                  style={
                    c.dashed
                      ? { borderStyle: "dashed", background: "transparent" }
                      : {}
                  }
                >
                  <div className="category-icon" style={{ background: c.bg }}>
                    {c.icon}
                  </div>
                  <h6>{c.name}</h6>
                  <small>{c.count}+ việc làm</small>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED JOBS */}
      <section
        className="section"
        style={{ background: "var(--white)", paddingTop: 0 }}
      >
        <div className="container">
          <div className="d-flex align-items-end justify-content-between mb-4">
            <div>
              <h2 className="section-title mb-1">Việc làm nổi bật</h2>
              <p className="section-sub mb-0">
                Cơ hội hàng đầu từ các công ty uy tín
              </p>
            </div>
            <button
              onClick={() => navigate("/jobs")}
              className="btn btn-outline-secondary btn-sm d-none d-md-block"
              style={{ borderRadius: 8 }}
            >
              Xem tất cả <i className={`${IC.arrowRight} ms-1`}></i>
            </button>
          </div>

          <div className="row g-3">
            {JOBS.map((job, i) => (
              <div key={i} className="col-md-6 col-lg-4">
                <Link
                  to="/jobs"
                  className={`job-card ${job.featured ? "featured" : ""}`}
                >
                  <div className="d-flex align-items-start gap-3">
                    <div className="company-avatar" style={job.company.style}>
                      {job.company.initials}
                    </div>
                    <div className="flex-grow-1">
                      <div className="job-title">{job.title}</div>
                      <div className="job-company">{job.company.name}</div>
                    </div>
                    {job.featured && (
                      <span className="job-tag tag-featured">Nổi bật</span>
                    )}
                  </div>
                  <div className="job-meta">
                    <span className="job-tag tag-type" style={job.typeStyle}>
                      {job.type}
                    </span>
                    <span className="job-tag tag-location">
                      <i className="bi bi-geo-alt me-1"></i>
                      {job.location}
                    </span>
                    <span className="job-tag tag-salary">{job.salary}</span>
                  </div>
                  <div className="job-footer">
                    <span className="job-time">
                      <i className={`${IC.clock} me-1`}></i>
                      {job.posted}
                    </span>
                    <button className="btn-apply-sm">Ứng tuyển</button>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="cta-banner">
            <div className="row align-items-center">
              <div className="col-lg-7">
                <h2>Bạn là nhà tuyển dụng?</h2>
                <p>
                  Đăng tin tuyển dụng miễn phí và tiếp cận hàng nghìn ứng viên
                  IT tiềm năng.
                </p>
                <div>
                  <button
                    className="btn-cta-primary"
                    onClick={() => navigate("/register")}
                  >
                    Đăng tin ngay <i className={`${IC.arrowRight} ms-1`}></i>
                  </button>
                  <button className="btn-cta-secondary">Tìm hiểu thêm</button>
                </div>
              </div>
              <div className="col-lg-5 d-none d-lg-flex justify-content-end">
                <div className="text-end">
                  <div style={{ fontSize: "4rem", lineHeight: 1 }}>🚀</div>
                  <div
                    style={{
                      color: "rgba(255,255,255,0.4)",
                      fontSize: "0.85rem",
                      marginTop: "0.5rem",
                    }}
                  >
                    2,100+ công ty đã tin tưởng
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
