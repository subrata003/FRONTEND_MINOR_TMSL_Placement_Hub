import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Box, CircularProgress, CssBaseline, ThemeProvider } from "@mui/material";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import theme from "./theme";
import ErrorBoundary from "./components/ErrorBoundary";
import { GuestRoute, ProtectedRoute } from "./components/ProtectedRoute";

// Layouts
import AdminSidebar from "./admin/components/AdminSidebar";
import StudentSidebar from "./student/components/StudentSidebar";

// Auth Pages
const Login = lazy(() => import("./loginpage/Login"));
const Register = lazy(() => import("./loginpage/Register"));
const ForgotPassword = lazy(() => import("./loginpage/ForgotPassword"));

// Admin Pages
const AdminDashboard = lazy(() => import("./admin/pages/AdminDashboard"));
const ManageStudents = lazy(() => import("./admin/pages/ManageStudents"));
const JobManagement = lazy(() => import("./admin/pages/JobManagement"));
const ApplicationManagement = lazy(() =>
  import("./admin/pages/ApplicationManagement")
);
const Company = lazy(() => import("./admin/pages/Company"));
const Interview = lazy(() => import("./admin/pages/Interview"));
const Reports = lazy(() => import("./admin/pages/Reports"));

// Student Pages
const Dashboard = lazy(() => import("./student/pages/Dashboard"));
const Jobs = lazy(() => import("./student/pages/Jobs"));
const Applications = lazy(() => import("./student/pages/Applications"));
const Interviews = lazy(() => import("./student/pages/Interviews"));
const Results = lazy(() => import("./student/pages/Results"));
const Profile = lazy(() => import("./student/pages/Profile"));
const Notifications = lazy(() => import("./student/pages/Notifications"));

function PageLoader() {
  return (
    <Box
      sx={{
        minHeight: "60vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <CircularProgress />
    </Box>
  );
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ErrorBoundary>
        <BrowserRouter>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* ================= PUBLIC / AUTH ================= */}
              <Route element={<GuestRoute />}>
                <Route path="/" element={<Login />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
              </Route>

              {/* ================= ADMIN ================= */}
              <Route element={<ProtectedRoute allowedRole="admin" />}>
                <Route path="/admin" element={<AdminSidebar />}>
                  <Route
                    index
                    element={<Navigate to="/admin/dashboard" replace />}
                  />
                  <Route path="dashboard" element={<AdminDashboard />} />
                  <Route path="students" element={<ManageStudents />} />
                  <Route path="jobs" element={<JobManagement />} />
                  <Route
                    path="applications"
                    element={<ApplicationManagement />}
                  />
                  <Route path="companies" element={<Company />} />
                  <Route path="Interview" element={<Interview />} />
                  <Route path="interview" element={<Interview />} />
                  <Route path="Reports" element={<Reports />} />
                  <Route path="reports" element={<Reports />} />
                  <Route
                    path="*"
                    element={<Navigate to="/admin/dashboard" replace />}
                  />
                </Route>
              </Route>

              {/* ================= STUDENT ================= */}
              <Route element={<ProtectedRoute allowedRole="student" />}>
                <Route path="/student" element={<StudentSidebar />}>
                  <Route
                    index
                    element={<Navigate to="/student/dashboard" replace />}
                  />
                  <Route path="dashboard" element={<Dashboard />} />
                  <Route path="jobs" element={<Jobs />} />
                  <Route path="applications" element={<Applications />} />
                  <Route path="interviews" element={<Interviews />} />
                  <Route path="results" element={<Results />} />
                  <Route path="profile" element={<Profile />} />
                  <Route path="notifications" element={<Notifications />} />
                  <Route
                    path="*"
                    element={<Navigate to="/student/dashboard" replace />}
                  />
                </Route>
              </Route>

              {/* ================= FALLBACK ================= */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          newestOnTop
          closeOnClick
          pauseOnHover
        />
      </ErrorBoundary>
    </ThemeProvider>
  );
}

export default App;
