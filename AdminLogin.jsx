import { useState } from "react";
import { adminLogin } from "./api";

export default function AdminLogin({ onAdminLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const data = await adminLogin(username, password);

      // Save admin auth
      localStorage.setItem("adminToken", data.token);
      localStorage.setItem("role", "ROLE_ADMIN");
      localStorage.setItem("loginType", "ADMIN");

      onAdminLogin();
    } catch (err) {
      setError("Invalid admin credentials");
    }
  };

  return (
    <div className="auth-card">
      <h2>Admin Login</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Admin Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login as Admin</button>
      </form>
    </div>
  );
}
