import { NavLink } from "react-router-dom";
import { Home, List, BarChart, Shield, Users, LogOut, Menu } from "lucide-react";
import { useEffect, useState } from "react";

const Sidebar = ({ onLogout }) => {
  const role = localStorage.getItem("role") || "";
  const isAdmin = role.includes("ADMIN");

  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("sidebar-collapsed");
    if (saved) setCollapsed(saved === "true");
  }, []);

  const toggle = () => {
    const value = !collapsed;
    setCollapsed(value);
    localStorage.setItem("sidebar-collapsed", value);
  };

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <button className="menu-btn" onClick={toggle}>
        <Menu />
      </button>

      <NavLink to="/" className="nav-item">
        <Home /> <span>Dashboard</span>
      </NavLink>

      <NavLink to="/transactions" className="nav-item">
        <List /> <span>Transactions</span>
      </NavLink>

      <NavLink to="/analytics" className="nav-item">
        <BarChart /> <span>Analytics</span>
      </NavLink>

      {isAdmin && (
        <>
          <NavLink to="/admin" className="nav-item">
            <Shield /> <span>Admin</span>
          </NavLink>
          <NavLink to="/admin/users" className="nav-item">
            <Users /> <span>Users</span>
          </NavLink>
        </>
      )}

      <button className="nav-item logout" onClick={onLogout}>
        <LogOut /> <span>Logout</span>
      </button>
    </aside>
  );
};

export default Sidebar;
