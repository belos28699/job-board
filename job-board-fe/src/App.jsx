// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import useAuthStore from "./store/authStore";

// Public pages
import Home from "./pages/public/Home";
import Jobs from "./pages/public/Jobs";
import JobDetail from "./pages/public/JobDetail";

// Auth pages
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";

// Candidate pages
import CandidateDashboard from "./pages/candidate/Dashboard";
import CandidateApplications from "./pages/candidate/Applications";
import CandidateProfile from "./pages/candidate/Profile";
import CandidateSaved from "./pages/candidate/Saved";
import CandidateNotifications from "./pages/candidate/Notifications";
import CandidateSettings from "./pages/candidate/Settings";

// Employer pages
import EmployerDashboard from "./pages/employer/Dashboard";
import PostJob from "./pages/employer/PostJob";
import EmployerJobs from "./pages/employer/Jobs";
import EmployerApplicants from "./pages/employer/Applicants";
import EmployerCompany from "./pages/employer/Company";
import EmployerNotifications from "./pages/employer/Notifications";
import EmployerSettings from "./pages/employer/Settings";

import Companies from "./pages/public/Companies";
import CompanyDetail from "./pages/public/CompanyDetail";
import Blog from "./pages/public/Blog";

// Admin pages
import AdminDashboard from "./pages/admin/Dashboard";
import AdminUsers from "./pages/admin/Users";
import AdminJobs from "./pages/admin/AdminJobs";
import AdminCompanies from "./pages/admin/Companies";
import AdminApplications from "./pages/admin/Applications";
import AdminStats from "./pages/admin/Stats";
import AdminSettings from "./pages/admin/Settings";

// Protected Route — admin được phép vào tất cả route
function ProtectedRoute({ children, roles }) {
  const { isAuth, user } = useAuthStore();
  if (!isAuth) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user?.role) && user?.role !== "admin")
    return <Navigate to="/" replace />;
  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetail />} />
        <Route path="/companies" element={<Companies />} />
        <Route path="/companies/:id" element={<CompanyDetail />} />
        <Route path="/blog" element={<Blog />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Candidate */}
        <Route
          path="/candidate/dashboard"
          element={
            <ProtectedRoute roles={["candidate"]}>
              <CandidateDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/candidate/applications"
          element={
            <ProtectedRoute roles={["candidate"]}>
              <CandidateApplications />
            </ProtectedRoute>
          }
        />
        <Route
          path="/candidate/profile"
          element={
            <ProtectedRoute roles={["candidate"]}>
              <CandidateProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/candidate/saved"
          element={
            <ProtectedRoute roles={["candidate"]}>
              <CandidateSaved />
            </ProtectedRoute>
          }
        />
        <Route
          path="/candidate/notifications"
          element={
            <ProtectedRoute roles={["candidate"]}>
              <CandidateNotifications />
            </ProtectedRoute>
          }
        />
        <Route
          path="/candidate/settings"
          element={
            <ProtectedRoute roles={["candidate"]}>
              <CandidateSettings />
            </ProtectedRoute>
          }
        />

        {/* Employer */}
        <Route
          path="/employer/dashboard"
          element={
            <ProtectedRoute roles={["employer"]}>
              <EmployerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employer/post-job"
          element={
            <ProtectedRoute roles={["employer"]}>
              <PostJob />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employer/jobs"
          element={
            <ProtectedRoute roles={["employer"]}>
              <EmployerJobs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employer/applicants"
          element={
            <ProtectedRoute roles={["employer"]}>
              <EmployerApplicants />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employer/company"
          element={
            <ProtectedRoute roles={["employer"]}>
              <EmployerCompany />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employer/notifications"
          element={
            <ProtectedRoute roles={["employer"]}>
              <EmployerNotifications />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employer/settings"
          element={
            <ProtectedRoute roles={["employer"]}>
              <EmployerSettings />
            </ProtectedRoute>
          }
        />

        {/* Admin — dashboard chính */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute roles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Admin — sub pages */}
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute roles={["admin"]}>
              <AdminUsers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/jobs"
          element={
            <ProtectedRoute roles={["admin"]}>
              <AdminJobs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/companies"
          element={
            <ProtectedRoute roles={["admin"]}>
              <AdminCompanies />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/applications"
          element={
            <ProtectedRoute roles={["admin"]}>
              <AdminApplications />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/stats"
          element={
            <ProtectedRoute roles={["admin"]}>
              <AdminStats />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/settings"
          element={
            <ProtectedRoute roles={["admin"]}>
              <AdminSettings />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
