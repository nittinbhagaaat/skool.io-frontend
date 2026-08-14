import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, roles = [] }) => {
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");
  const authenticated = !!user && !!token;

  // Not logged in
  if (!authenticated) {
    return <Navigate to="/" />;
  }

  const userRole = user?.role;
  const isAuthorized =
    roles.length === 0 ||
    roles.includes(userRole) ||
    (userRole === "OPERATOR" && (roles.includes("SCHOOL") || roles.includes("OPERATOR")));

  // Logged in, but not authorized
  if (!isAuthorized) {
    return <Navigate to="/" />;
  }

  // Logged in and authorized
  return children;
};

export default ProtectedRoute;

