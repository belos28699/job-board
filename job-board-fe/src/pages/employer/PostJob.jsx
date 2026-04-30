// src/pages/employer/PostJob.jsx
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";
import useJobStore from "../../store/jobStore";
import { IC } from "../../constants/icons";
import { JOB_TYPES, LOCATIONS } from "../../utils/helpers";

const schema = z.object({
  title: z.string().min(5, "Tiêu đề tối thiểu 5 ký tự"),
  description: z.string().min(20, "Mô tả tối thiểu 20 ký tự"),
  requirements: z.string().optional(),
  benefits: z.string().optional(),
  type: z.string().min(1, "Chọn loại hình"),
  location: z.string().min(1, "Chọn địa điểm"),
  salary_min: z.coerce.number().min(0).optional(),
  salary_max: z.coerce.number().min(0).optional(),
  quantity: z.coerce.number().min(1).optional(),
  deadline: z.string().optional(),
  skills: z.string().optional(),
});

export default function PostJob() {
  const navigate = useNavigate();
  const { createJob } = useJobStore();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    const payload = {
      ...data,
      skills: data.skills
        ? data.skills
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
        : [],
    };
    await createJob(payload);
    navigate("/employer/dashboard");
  };

  const inputStyle = {
    border: "1.5px solid var(--gray-100)",
    borderRadius: 10,
    padding: "0.65rem 0.9rem",
    fontSize: "0.9rem",
    width: "100%",
    outline: "none",
  };
  const errStyle = { color: "#DC2626", fontSize: "0.78rem", marginTop: 3 };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="employer" activeLabel="Đăng tin mới" />
      <div className="main-content">
        <Topbar title="Đăng tin tuyển dụng" />
        <div className="content">
          <div style={{ maxWidth: 760, margin: "0 auto" }}>
            <div className="section-card">
              <form onSubmit={handleSubmit(onSubmit)}>
                {/* Title */}
                <div className="mb-3">
                  <label className="form-label">Tiêu đề vị trí *</label>
                  <input
                    style={inputStyle}
                    placeholder="VD: Senior Laravel Developer"
                    {...register("title")}
                  />
                  {errors.title && (
                    <p style={errStyle}>{errors.title.message}</p>
                  )}
                </div>

                {/* Type + Location */}
                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <label className="form-label">Loại hình *</label>
                    <select style={inputStyle} {...register("type")}>
                      <option value="">-- Chọn loại hình --</option>
                      {JOB_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    {errors.type && (
                      <p style={errStyle}>{errors.type.message}</p>
                    )}
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Địa điểm *</label>
                    <select style={inputStyle} {...register("location")}>
                      <option value="">-- Chọn địa điểm --</option>
                      {LOCATIONS.map((l) => (
                        <option key={l} value={l}>
                          {l}
                        </option>
                      ))}
                    </select>
                    {errors.location && (
                      <p style={errStyle}>{errors.location.message}</p>
                    )}
                  </div>
                </div>

                {/* Salary */}
                <div className="row g-3 mb-3">
                  <div className="col-md-4">
                    <label className="form-label">Lương tối thiểu (VNĐ)</label>
                    <input
                      type="number"
                      style={inputStyle}
                      placeholder="VD: 15000000"
                      {...register("salary_min")}
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Lương tối đa (VNĐ)</label>
                    <input
                      type="number"
                      style={inputStyle}
                      placeholder="VD: 30000000"
                      {...register("salary_max")}
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Số lượng tuyển</label>
                    <input
                      type="number"
                      style={inputStyle}
                      placeholder="1"
                      defaultValue={1}
                      {...register("quantity")}
                    />
                  </div>
                </div>

                {/* Deadline */}
                <div className="mb-3">
                  <label className="form-label">Deadline nộp hồ sơ</label>
                  <input
                    type="date"
                    style={inputStyle}
                    {...register("deadline")}
                  />
                </div>

                {/* Skills */}
                <div className="mb-3">
                  <label className="form-label">
                    Kỹ năng yêu cầu{" "}
                    <span style={{ color: "var(--gray-400)", fontWeight: 400 }}>
                      (phân cách bằng dấu phẩy)
                    </span>
                  </label>
                  <input
                    style={inputStyle}
                    placeholder="VD: PHP, Laravel, MySQL, Redis"
                    {...register("skills")}
                  />
                </div>

                {/* Description */}
                <div className="mb-3">
                  <label className="form-label">Mô tả công việc *</label>
                  <textarea
                    style={{ ...inputStyle, resize: "vertical" }}
                    rows={6}
                    placeholder="Mô tả chi tiết công việc, trách nhiệm..."
                    {...register("description")}
                  />
                  {errors.description && (
                    <p style={errStyle}>{errors.description.message}</p>
                  )}
                </div>

                {/* Requirements */}
                <div className="mb-3">
                  <label className="form-label">Yêu cầu ứng viên</label>
                  <textarea
                    style={{ ...inputStyle, resize: "vertical" }}
                    rows={5}
                    placeholder="Kinh nghiệm, kỹ năng bắt buộc, ưu tiên..."
                    {...register("requirements")}
                  />
                </div>

                {/* Benefits */}
                <div className="mb-4">
                  <label className="form-label">Quyền lợi</label>
                  <textarea
                    style={{ ...inputStyle, resize: "vertical" }}
                    rows={4}
                    placeholder="Lương thưởng, bảo hiểm, môi trường làm việc..."
                    {...register("benefits")}
                  />
                </div>

                <div className="d-flex gap-3 justify-content-end">
                  <button
                    type="button"
                    onClick={() => navigate("/employer/dashboard")}
                    style={{
                      background: "transparent",
                      border: "1.5px solid var(--gray-100)",
                      borderRadius: 10,
                      padding: "0.75rem 1.5rem",
                      fontWeight: 600,
                      cursor: "pointer",
                      color: "var(--gray-700)",
                    }}
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    style={{
                      background: "var(--navy)",
                      color: "var(--white)",
                      border: "none",
                      borderRadius: 10,
                      padding: "0.75rem 2rem",
                      fontWeight: 700,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <i className={IC.plus}></i>
                    {isSubmitting ? "Đang đăng..." : "Đăng tin tuyển dụng"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
