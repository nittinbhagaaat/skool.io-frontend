import { Navigate } from "react-router-dom";
import { isDualTeacherOperator } from "@/utils/operatorPermissions";

const ProtectedRoute = ({ children, roles = [], allowOperator = true }) => {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const token = localStorage.getItem("token");
  const authenticated = !!user && !!token;

  // Not logged in
  if (!authenticated) {
    return <Navigate to="/" />;
  }

  const userRole = user?.role;
  const isAuthorizedOperator =
    allowOperator &&
    (userRole === "OPERATOR" || isDualTeacherOperator(user)) &&
    (roles.includes("SCHOOL") || roles.includes("OPERATOR"));

  const isAuthorized =
    roles.length === 0 ||
    roles.includes(userRole) ||
    isAuthorizedOperator;

  // Logged in, but not authorized
  if (!isAuthorized) {
    return <Navigate to="/" />;
  }

  // Logged in and authorized
  return children;
};

export default ProtectedRoute;
