// src/pages/public/JobDetail.jsx
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import { useJob } from "../../hooks/useJobs";
import { applicationsApi } from "../../api/applications";
import { IC } from "../../constants/icons";
import { formatSalary, formatDate, getInitials } from "../../utils/helpers";
import useAuthStore from "../../store/authStore";

export default function JobDetail() {
  const { id } = useParams();
  const { job, loading } = useJob(id);
  const { isAuth, user } = useAuthStore();
  const [showModal, setShowModal] = useState(false);
  const [saved, setSaved] = useState(false);
  const [applying, setApplying] = useState(false);
  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    if (!job) return;
    const items = JSON.parse(localStorage.getItem("saved_jobs") || "[]");
    setSaved(items.some((item) => item.id === job.id));
  }, [job]);

  const onApply = async (data) => {
    if (!isAuth) {
      toast.error("Vui lòng đăng nhập để ứng tuyển");
      return;
    }
    setApplying(true);
    try {
      const form = new FormData();
      if (data.cover_letter) form.append("cover_letter", data.cover_letter);
      if (data.cv?.[0]) form.append("cv", data.cv[0]);
      await applicationsApi.apply(id, form);
      toast.success("Ứng tuyển thành công!");
      setShowModal(false);
      reset();
    } finally {
      setApplying(false);
    }
  };

  if (loading)
    return (
      <>
        <Navbar />
        <LoadingSpinner text="Đang tải thông tin việc làm..." />
        <Footer />
      </>
    );
  if (!job)
    return (
      <>
        <Navbar />
        <div className="container py-5 text-center">
          <h4>Không tìm thấy việc làm</h4>
          <Link to="/jobs">← Quay lại</Link>
        </div>
        <Footer />
      </>
    );

  const initials = getInitials(job.company?.name || "");
  const salary = formatSalary(job.salary_min, job.salary_max);
  const toggleSavedJob = () => {
    const items = JSON.parse(localStorage.getItem("saved_jobs") || "[]");
    const exists = items.some((item) => item.id === job.id);
    const next = exists
      ? items.filter((item) => item.id !== job.id)
      : [{ ...job, saved_at: new Date().toISOString() }, ...items];
    localStorage.setItem("saved_jobs", JSON.stringify(next));
    setSaved(!exists);
  };

  return (
    <>
      <Navbar />

      {/* BREADCRUMB */}
      <div className="breadcrumb-wrap">
        <div className="container">
          <ol className="breadcrumb mb-0">
            <li className="breadcrumb-item">
              <Link to="/">Trang chủ</Link>
            </li>
            <li className="breadcrumb-item">
              <Link to="/jobs">Việc làm</Link>
            </li>
            <li className="breadcrumb-item active">{job.title}</li>
          </ol>
        </div>
      </div>

      {/* HEADER */}
      <div className="job-header">
        <div className="container">
          <div className="d-flex align-items-start gap-4">
            <div
              className="company-logo-big d-none d-md-flex"
              style={{ background: "#EEF2FF", color: "#4338CA" }}
            >
              {initials}
            </div>
            <div>
              <h1>{job.title}</h1>
              <div className="company-name">
                <i className={`${IC.building} me-1`}></i>
                {job.company?.name}
              </div>
              <div className="d-flex flex-wrap gap-2">
                <span className="job-badge badge-type">
                  <i className={`${IC.briefcase} me-1`}></i>
                  {job.type}
                </span>
                <span className="job-badge badge-salary">
                  <i className={`${IC.currency} me-1`}></i>
                  {salary}
                </span>
                <span className="job-badge badge-location">
                  <i className={`${IC.geoAlt} me-1`}></i>
                  {job.location}
                </span>
                {job.deadline && (
                  <span className="job-badge badge-deadline">
                    <i className={`${IC.calendar} me-1`}></i>Deadline:{" "}
                    {formatDate(job.deadline)}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-4">
        <div className="row g-4">
          <div className="col-lg-8">
            {job.description && (
              <div className="content-card">
                <h5>Mô tả công việc</h5>
                <div
                  dangerouslySetInnerHTML={{
                    __html: job.description.replace(/\n/g, "<br/>"),
                  }}
                />
              </div>
            )}

            {job.requirements && (
              <div className="content-card">
                <h5>Yêu cầu ứng viên</h5>
                <div
                  dangerouslySetInnerHTML={{
                    __html: job.requirements.replace(/\n/g, "<br/>"),
                  }}
                />
              </div>
            )}

            {job.benefits && (
              <div className="content-card">
                <h5>Quyền lợi</h5>
                <div
                  dangerouslySetInnerHTML={{
                    __html: job.benefits.replace(/\n/g, "<br/>"),
                  }}
                />
              </div>
            )}

            {job.skills?.length > 0 && (
              <div className="content-card">
                <h5>Kỹ năng yêu cầu</h5>
                <div>
                  {job.skills.map((s) => (
                    <span key={s} className="skill-tag">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {job.company && (
              <div className="content-card">
                <h5>Về công ty</h5>
                <div className="d-flex gap-3 align-items-start">
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 12,
                      background: "#EEF2FF",
                      color: "#4338CA",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                    }}
                  >
                    {initials}
                  </div>
                  <div>
                    <h6 style={{ fontWeight: 600, color: "var(--navy)" }}>
                      {job.company.name}
                    </h6>
                    {job.company.description && (
                      <p className="mb-2">{job.company.description}</p>
                    )}
                    <div className="d-flex flex-wrap gap-3">
                      {job.company.size && (
                        <span
                          style={{
                            fontSize: "0.82rem",
                            color: "var(--gray-400)",
                          }}
                        >
                          <i className={`${IC.people} me-1`}></i>
                          {job.company.size}
                        </span>
                      )}
                      {job.company.website && (
                        <a
                          href={job.company.website}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            fontSize: "0.82rem",
                            color: "var(--gray-400)",
                          }}
                        >
                          <i className={`${IC.globe} me-1`}></i>
                          {job.company.website}
                        </a>
                      )}
                      {job.company.address && (
                        <span
                          style={{
                            fontSize: "0.82rem",
                            color: "var(--gray-400)",
                          }}
                        >
                          <i className={`${IC.geoAlt} me-1`}></i>
                          {job.company.address}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* SIDEBAR */}
          <div className="col-lg-4">
            <div className="apply-card mb-4">
              <div className="mb-3">
                <div className="price">{salary}</div>
                <div className="price-label">VNĐ / tháng</div>
              </div>
              {user?.role === "candidate" || !isAuth ? (
                <button
                  className="btn-apply-main"
                  onClick={() => setShowModal(true)}
                >
                  <i className={`${IC.send} me-2`}></i>Ứng tuyển ngay
                </button>
              ) : null}
              <button
                className="btn-save-main"
                onClick={toggleSavedJob}
              >
                <i
                  className={`${saved ? IC.bookmarkFill : IC.bookmark} me-2`}
                  style={saved ? { color: "var(--gold)" } : {}}
                ></i>
                {saved ? "Đã lưu" : "Lưu việc làm"}
              </button>
              <hr
                style={{ borderColor: "var(--gray-100)", margin: "1.2rem 0" }}
              />
              {[
                [IC.briefcase, "Loại hình", job.type],
                [IC.geoAlt, "Địa điểm", job.location],
                job.quantity && [
                  IC.people,
                  "Số lượng tuyển",
                  `${job.quantity} người`,
                ],
                job.deadline && [
                  IC.calendarCheck,
                  "Deadline nộp",
                  formatDate(job.deadline),
                ],
              ]
                .filter(Boolean)
                .map(([icon, label, value]) => (
                  <div key={label} className="apply-info-item">
                    <i className={icon}></i>
                    <div>
                      <span className="label">{label}</span>
                      <span className="value">{value}</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>

      {/* APPLY MODAL */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            zIndex: 1050,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1rem",
          }}
        >
          <div
            style={{
              background: "var(--white)",
              borderRadius: 16,
              padding: "2rem",
              width: "100%",
              maxWidth: 480,
            }}
          >
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5
                style={{
                  fontFamily: "Playfair Display, serif",
                  color: "var(--navy)",
                  margin: 0,
                }}
              >
                Ứng tuyển: {job.title}
              </h5>
              <button
                onClick={() => setShowModal(false)}
                style={{
                  background: "none",
                  border: "none",
                  fontSize: "1.5rem",
                  cursor: "pointer",
                  color: "var(--gray-400)",
                }}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit(onApply)}>
              <div className="mb-3">
                <label className="form-label">Thư giới thiệu</label>
                <textarea
                  className="form-control"
                  rows="5"
                  placeholder="Giới thiệu bản thân và lý do bạn phù hợp..."
                  style={{
                    border: "1.5px solid var(--gray-100)",
                    borderRadius: 10,
                    fontSize: "0.9rem",
                  }}
                  {...register("cover_letter")}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">CV (PDF, DOC — tối đa 5MB)</label>
                <input
                  type="file"
                  className="form-control"
                  accept=".pdf,.doc,.docx"
                  style={{
                    border: "1.5px solid var(--gray-100)",
                    borderRadius: 10,
                    fontSize: "0.9rem",
                  }}
                  {...register("cv")}
                />
              </div>
              <div className="d-flex gap-2 justify-content-end">
                <button
                  type="button"
                  className="btn btn-light"
                  onClick={() => setShowModal(false)}
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={applying}
                  style={{
                    background: "var(--navy)",
                    color: "var(--white)",
                    border: "none",
                    borderRadius: 10,
                    padding: "0.75rem 2rem",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  {applying ? (
                    "Đang gửi..."
                  ) : (
                    <>
                      <i className={`${IC.send} me-1`}></i>Gửi hồ sơ
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
