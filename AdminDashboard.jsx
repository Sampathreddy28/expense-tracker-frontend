import AdminUserManager from "./AdminUserManager";

export default function AdminDashboard({ onLogout }) {
  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h2>
          Admin Dashboard
          <span style={{ color: "red", marginLeft: "10px" }}>
            (ADMIN MODE)
          </span>
        </h2>

        <button onClick={onLogout} className="logout-btn">
          Logout
        </button>
      </header>

      {/* Admin Sections */}
      <div className="dashboard-grid">
        <div className="grid-section">
          <AdminUserManager />
        </div>
      </div>
    </div>
  );
}
