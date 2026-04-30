// src/pages/auth/Login.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { authApi } from "../../api/auth";
import useAuthStore from "../../store/authStore";
import { IC } from "../../constants/icons";

const schema = z.object({
  email: z.string().email("Email không hợp lệ"),
  password: z.string().min(8, "Mật khẩu tối thiểu 8 ký tự"),
});

export default function Login() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    setLoading(true);
    setError("");
    try {
      const res = await authApi.login(data);
      const { user, access_token, refresh_token } = res.data.data;
      setAuth(user, access_token, refresh_token);
      toast.success("Đăng nhập thành công!");
      if (user.role === "admin") navigate("/admin/dashboard");
      else if (user.role === "employer") navigate("/employer/dashboard");
      else navigate("/candidate/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message || "Email hoặc mật khẩu không đúng.",
      );
    } finally {
      setLoading(false);
    }
  };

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
        <div className="auth-card">
          <div className="auth-logo">
            Job<span>Board</span>
          </div>
          <h2>Chào mừng trở lại</h2>
          <p className="subtitle">Đăng nhập để tiếp tục hành trình sự nghiệp</p>

          {error && (
            <div className="alert-error">
              <i className={`${IC.xCircle} me-1`}></i>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)}>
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
              <div className="d-flex justify-content-between align-items-center mb-1">
                <label className="form-label mb-0">Mật khẩu</label>
                <Link to="/forgot-password" className="forgot-link">
                  Quên mật khẩu?
                </Link>
              </div>
              <div className="input-wrap">
                <i className={`${IC.lock} input-icon`}></i>
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="••••••••"
                  {...register("password")}
                />
                <i
                  className={`${showPass ? IC.eyeSlash : IC.eye} toggle-pass`}
                  onClick={() => setShowPass(!showPass)}
                ></i>
              </div>
              {errors.password && (
                <small style={{ color: "#DC2626" }}>
                  {errors.password.message}
                </small>
              )}
            </div>

            <div className="d-flex align-items-center gap-2 mb-3">
              <input
                type="checkbox"
                id="remember"
                style={{ accentColor: "var(--navy)", width: 15, height: 15 }}
              />
              <label
                htmlFor="remember"
                style={{
                  fontSize: "0.85rem",
                  color: "var(--gray-700)",
                  cursor: "pointer",
                }}
              >
                Ghi nhớ đăng nhập
              </label>
            </div>

            <button className="btn-auth" type="submit" disabled={loading}>
              {loading ? (
                "Đang đăng nhập..."
              ) : (
                <span>
                  Đăng nhập <i className={`${IC.arrowRight} ms-1`}></i>
                </span>
              )}
            </button>
          </form>

          <div className="divider-or">hoặc đăng nhập với</div>

          <button className="btn-social">
            <svg width="18" height="18" viewBox="0 0 18 18">
              <path
                fill="#4285F4"
                d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"
              />
              <path
                fill="#34A853"
                d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z"
              />
              <path
                fill="#FBBC05"
                d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"
              />
              <path
                fill="#EA4335"
                d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"
              />
            </svg>
            Tiếp tục với Google
          </button>

          <div className="auth-footer">
            Chưa có tài khoản? <Link to="/register">Đăng ký ngay</Link>
          </div>
        </div>
      </div>
    </>
  );
}
