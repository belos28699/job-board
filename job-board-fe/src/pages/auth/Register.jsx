// src/pages/auth/Register.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { authApi } from "../../api/auth";
import { IC } from "../../constants/icons";

const schema = z
  .object({
    name: z.string().min(2, "Họ tên tối thiểu 2 ký tự"),
    email: z.string().email("Email không hợp lệ"),
    password: z.string().min(8, "Mật khẩu tối thiểu 8 ký tự"),
    password_confirmation: z.string(),
  })
  .refine((d) => d.password === d.password_confirmation, {
    message: "Mật khẩu xác nhận không khớp",
    path: ["password_confirmation"],
  });

function calcStrength(val) {
  let score = 0;
  if (val.length >= 8) score++;
  if (/[A-Z]/.test(val)) score++;
  if (/[0-9]/.test(val)) score++;
  if (/[^A-Za-z0-9]/.test(val)) score++;
  const levels = [
    { w: "25%", bg: "#EF4444", label: "Yếu" },
    { w: "50%", bg: "#F97316", label: "Trung bình" },
    { w: "75%", bg: "#EAB308", label: "Khá" },
    { w: "100%", bg: "#22C55E", label: "Mạnh" },
  ];
  return val.length === 0 ? null : levels[score - 1] || levels[0];
}

export default function Register() {
  const navigate = useNavigate();
  const [role, setRole] = useState("candidate");
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [passVal, setPassVal] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await authApi.register({ ...data, role });
      toast.success("Đăng ký thành công! Vui lòng đăng nhập.");
      navigate("/login");
    } catch (err) {
      toast.error(err.response?.data?.message || "Đăng ký thất bại");
    } finally {
      setLoading(false);
    }
  };

  const strength = calcStrength(passVal);

  return (
    <>
      <nav className="navbar">
        <div className="container">
          <Link className="navbar-brand" to="/">
            Job<span>Board</span>
          </Link>
        </div>
      </nav>

      <div className="auth-wrap">
        <div className="auth-card" style={{ maxWidth: 480 }}>
          <div className="auth-logo">
            Job<span>Board</span>
          </div>
          <h2>Tạo tài khoản</h2>
          <p className="subtitle">Bắt đầu hành trình sự nghiệp của bạn</p>

          <div className="role-selector">
            <div
              className={`role-option ${role === "candidate" ? "active" : ""}`}
              onClick={() => setRole("candidate")}
            >
              <span className="role-icon">🎯</span>
              <span className="role-name">Ứng viên</span>
              <span className="role-desc">Tìm việc làm mơ ước</span>
            </div>
            <div
              className={`role-option ${role === "employer" ? "active" : ""}`}
              onClick={() => setRole("employer")}
            >
              <span className="role-icon">🏢</span>
              <span className="role-name">Nhà tuyển dụng</span>
              <span className="role-desc">Đăng tin & tuyển dụng</span>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="form-group">
              <label className="form-label">Họ và tên</label>
              <div className="input-wrap">
                <i className={`${IC.person} input-icon`}></i>
                <input
                  type="text"
                  placeholder="Nguyễn Văn A"
                  {...register("name")}
                />
              </div>
              {errors.name && (
                <small style={{ color: "#DC2626" }}>
                  {errors.name.message}
                </small>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Email</label>
              <div className="input-wrap">
                <i className={`${IC.envelope} input-icon`}></i>
                <input
                  type="email"
                  placeholder="email@example.com"
                  {...register("email")}
                />
              </div>
              {errors.email && (
                <small style={{ color: "#DC2626" }}>
                  {errors.email.message}
                </small>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Mật khẩu</label>
              <div className="input-wrap">
                <i className={`${IC.lock} input-icon`}></i>
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="Tối thiểu 8 ký tự"
                  {...register("password", {
                    onChange: (e) => setPassVal(e.target.value),
                  })}
                />
                <i
                  className={`${showPass ? IC.eyeSlash : IC.eye} toggle-pass`}
                  onClick={() => setShowPass(!showPass)}
                ></i>
              </div>
              <div className="password-strength mt-2">
                <div
                  className="strength-bar"
                  style={{
                    width: strength?.w || "0",
                    background: strength?.bg,
                  }}
                ></div>
              </div>
              {strength && (
                <div
                  style={{
                    fontSize: "0.75rem",
                    color: strength.bg,
                    marginTop: 2,
                  }}
                >
                  Độ mạnh: {strength.label}
                </div>
              )}
              {errors.password && (
                <small style={{ color: "#DC2626" }}>
                  {errors.password.message}
                </small>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Xác nhận mật khẩu</label>
              <div className="input-wrap">
                <i className={`${IC.lockFill} input-icon`}></i>
                <input
                  type={showConfirm ? "text" : "password"}
                  placeholder="Nhập lại mật khẩu"
                  {...register("password_confirmation")}
                />
                <i
                  className={`${showConfirm ? IC.eyeSlash : IC.eye} toggle-pass`}
                  onClick={() => setShowConfirm(!showConfirm)}
                ></i>
              </div>
              {errors.password_confirmation && (
                <small style={{ color: "#DC2626" }}>
                  {errors.password_confirmation.message}
                </small>
              )}
            </div>

            <button className="btn-auth" type="submit" disabled={loading}>
              {loading ? (
                "Đang tạo tài khoản..."
              ) : (
                <span>
                  Tạo tài khoản <i className={`${IC.arrowRight} ms-1`}></i>
                </span>
              )}
            </button>
          </form>

          <p
            style={{
              fontSize: "0.8rem",
              color: "var(--gray-400)",
              textAlign: "center",
              marginTop: "1rem",
            }}
          >
            Bằng cách đăng ký, bạn đồng ý với{" "}
            <Link to="/blog" style={{ color: "var(--navy)" }}>
              Điều khoản
            </Link>{" "}
            và{" "}
            <Link to="/blog" style={{ color: "var(--navy)" }}>
              Chính sách
            </Link>
          </p>

          <div className="auth-footer">
            Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
          </div>
        </div>
      </div>
    </>
  );
}
