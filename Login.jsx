import { useState } from "react";

const Login = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) throw new Error("Login failed");

      const data = await res.json();

      console.log("LOGIN RESPONSE 👉", data);

      // ✅ SAVE TOKEN
      localStorage.setItem("token", data.token);
      localStorage.setItem("username", data.username);

      // ✅ EXTRACT ROLE CORRECTLY
      const role = data.authorities?.[0]?.authority;

      console.log("EXTRACTED ROLE 👉", role);

      if (!role) {
        throw new Error("Role missing in login response");
      }

      localStorage.setItem("role", role);
      localStorage.setItem(
        "loginType",
        role === "ROLE_ADMIN" ? "ADMIN" : "USER"
      );

      // notify App.jsx
      onLoginSuccess(role);

    } catch (err) {
      console.error("Login error:", err);
      alert("Invalid username or password");
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Username"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
      />
      <button type="submit">Login</button>
    </form>
  );
};

export default Login;
