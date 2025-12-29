import { Navigate } from "react-router-dom";
import { isAdminLoggedIn } from "../api";

export default function AdminRoute({ children }) {
  return isAdminLoggedIn() ? children : <Navigate to="/admin/login" />;
}
