// src/Navbar.jsx
import React from "react";

const Navbar = ({ activePage, setActivePage, isAdmin, onLogout }) => {
  return (
    <nav className="navbar">
      <button onClick={() => setActivePage("DASHBOARD")}>
        Dashboard
      </button>

      <button onClick={() => setActivePage("TRANSACTIONS")}>
        Transactions
      </button>

      <button onClick={() => setActivePage("ANALYTICS")}>
        Analytics
      </button>

      {isAdmin && (
        <button onClick={() => setActivePage("ADMIN")}>
          Admin Panel
        </button>
      )}

      <button className="logout-btn" onClick={onLogout}>
        Logout
      </button>
    </nav>
  );
};

export default Navbar;
