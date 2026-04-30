// src/components/auth/ProtectedRoute.jsx
import { Navigate } from "react-router-dom";
import useAuthStore from "../../store/authStore";

const ProtectedRoute = ({ children, roles = [] }) => {
  const { isAuth, user } = useAuthStore();

  // Chưa đăng nhập → về login
  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }

  // Không đúng role → về trang chủ
  if (roles.length > 0 && !roles.includes(user?.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
