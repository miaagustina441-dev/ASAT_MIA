import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, role }) => {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  // kalau belum login → arahkan ke /login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // kalau role tidak cocok → tolak akses
  if (role && userRole !== role) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
