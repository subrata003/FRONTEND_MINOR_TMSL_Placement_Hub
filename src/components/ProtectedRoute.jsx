import { Navigate, Outlet } from "react-router-dom";
import { getAuthToken, getUserRole } from "../utils/auth";

export function ProtectedRoute({ allowedRole }) {
  const token = getAuthToken();
  const role = getUserRole();

  if (!token || !role) {
    return <Navigate to="/" replace />;
  }

  if (allowedRole && role !== allowedRole) {
    return (
      <Navigate
        to={role === "admin" ? "/admin/dashboard" : "/student/dashboard"}
        replace
      />
    );
  }

  return <Outlet />;
}

export function GuestRoute() {
  const token = getAuthToken();
  const role = getUserRole();

  if (token && role) {
    return (
      <Navigate
        to={role === "admin" ? "/admin/dashboard" : "/student/dashboard"}
        replace
      />
    );
  }

  return <Outlet />;
}
