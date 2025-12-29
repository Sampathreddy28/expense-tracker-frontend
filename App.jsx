import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import { useAuth } from "./AuthContext";

/* AUTH */
import Login from "./Login";
import Register from "./Register";
import AdminLogin from "./AdminLogin";

/* PAGES */
import Dashboard from "./Dashboard";
import TransactionHistory from "./TransactionHistory";
import TransactionList from "./TransactionList";
import AnalyticsDashboard from "./AnalyticsDashboard";

/* ADMIN */
import AdminGuard from "./AdminGuard";
import AdminDashboard from "./AdminDashboard";
import AdminUserManager from "./AdminUserManager";
import AdminCreateAdmin from "./AdminCreateAdmin";

function App() {
  const { user, logout } = useAuth();

  // 🚫 NOT LOGGED IN
  if (!user) {
    return (
      <div className="auth-container">
        <Login />
        <Register />
        <AdminLogin />
      </div>
    );
  }

  return (
    <div className="layout">
      <Sidebar onLogout={logout} />

      <main className="content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/transactions" element={<TransactionHistory />} />
          <Route path="/list" element={<TransactionList />} />
          <Route path="/analytics" element={<AnalyticsDashboard />} />

          {/* ADMIN */}
          <Route
            path="/admin"
            element={
              <AdminGuard>
                <AdminDashboard />
              </AdminGuard>
            }
          />
          <Route
            path="/admin/users"
            element={
              <AdminGuard>
                <AdminUserManager />
              </AdminGuard>
            }
          />
          <Route
            path="/admin/create"
            element={
              <AdminGuard>
                <AdminCreateAdmin />
              </AdminGuard>
            }
          />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
