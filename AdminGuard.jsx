import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

const AdminGuard = ({ children }) => {
  const { user } = useAuth();
  if (!user || !user.role.includes("ADMIN")) {
    return <Navigate to="/" />;
  }
  return children;
};

export default AdminGuard;
