import { useEffect, useState } from "react";
import {
  securedFetch,
  ADMIN_USERS_ENDPOINT,
  ADMIN_PROMOTE_USER,
  ADMIN_BLOCK_USER
} from "./api";
const promoteUser = async (userId) => {
  try {
    const res = await securedFetch(
      `/api/admin/users/${userId}/promote`,
      { method: "PUT" }
    );

    alert(res.message);

    // 🔥 FORCE ROLE REFRESH
    forceLogout();

  } catch (err) {
    alert(err.message);
  }
};

const AdminUserManager = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const data = await securedFetch(ADMIN_USERS_ENDPOINT);
      setUsers(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  const promoteUser = async (id) => {
    await ADMIN_PROMOTE_USER(id);
    loadUsers(); // refresh
  };

  const blockUser = async (id) => {
    await ADMIN_BLOCK_USER(id);
    loadUsers(); // refresh
  };

  if (loading) return <p>Loading users...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div className="component-card">
      <h3>👑 Admin – User Management</h3>

      <table style={{ width: "100%", marginTop: 10 }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Roles</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.username}</td>
              <td>{user.roles?.join(", ")}</td>
              <td>
                <button
                  onClick={() => promoteUser(user.id)}
                  disabled={user.roles?.includes("ROLE_ADMIN")}
                >
                  Promote
                </button>

                <button
                  onClick={() => blockUser(user.id)}
                  style={{ marginLeft: 8, color: "red" }}
                >
                  Block
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminUserManager;
