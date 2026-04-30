// src/components/job/JobCard.jsx
import { Link } from "react-router-dom";
import { IC } from "../../constants/icons";
import { formatSalary, timeAgo, getInitials } from "../../utils/helpers";

export default function JobCard({ job, saved, onSave }) {
  const initials = job.company?.name ? getInitials(job.company.name) : "??";
  const salary = formatSalary(job.salary_min, job.salary_max);
  const posted = timeAgo(job.created_at);

  const handleSave = (e) => {
    e.preventDefault();
    onSave?.(job);
  };

  return (
    <Link
      to={`/jobs/${job.id}`}
      className={`job-card ${job.is_featured ? "featured" : ""}`}
    >
      <div className="d-flex align-items-start gap-3">
        <div
          className="company-avatar"
          style={{ background: "#EEF2FF", color: "#4338CA" }}
        >
          {initials}
        </div>
        <div className="flex-grow-1">
          <div className="d-flex align-items-start justify-content-between">
            <div>
              <div className="job-title">{job.title}</div>
              <div className="job-company">
                {job.company?.name} · {job.location}
              </div>
            </div>
            {job.is_featured && (
              <span className="job-tag tag-featured ms-2">⭐ Nổi bật</span>
            )}
          </div>
        </div>
      </div>

      <div className="job-meta">
        <span className="job-tag tag-type">{job.type}</span>
        <span className="job-tag tag-salary">
          <i className={IC.currency}></i> {salary}
        </span>
        <span className="job-tag tag-location">
          <i className={IC.geoAlt}></i> {job.location}
        </span>
        {job.skills?.length > 0 && (
          <span
            className="job-tag"
            style={{ background: "#F0F9FF", color: "#0369A1" }}
          >
            {job.skills.slice(0, 3).join(" · ")}
          </span>
        )}
      </div>

      <div className="job-footer">
        <span className="job-time">
          <i className={`${IC.clock} me-1`}></i>
          {posted}
          {job.deadline &&
            ` · Deadline: ${new Date(job.deadline).toLocaleDateString("vi-VN")}`}
        </span>
        <div className="d-flex gap-2">
          <button className="btn-save-sm" onClick={handleSave}>
            <i
              className={saved ? IC.bookmarkFill : IC.bookmark}
              style={saved ? { color: "var(--gold)" } : {}}
            ></i>
          </button>
          <button className="btn-apply-sm">Ứng tuyển ngay</button>
        </div>
      </div>
    </Link>
  );
}
