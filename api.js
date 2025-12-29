// ================= BASE URL =================
export const API_BASE_URL = "http://localhost:8080";

// ================= AUTH =================
export const LOGIN_ENDPOINT = "/api/auth/login";
export const REGISTER_ENDPOINT = "/api/auth/signup";
export const REFRESH_ENDPOINT = "/api/auth/refresh";
export const ADMIN_LOGIN_ENDPOINT = "/api/admin/auth/signin";

// ================= TRANSACTIONS =================
export const TRANSACTIONS_ENDPOINT = "/api/transactions";
export const BALANCE_ENDPOINT = "/api/transactions/balance";
export const MONTHLY_SUMMARY_ENDPOINT = "/api/transactions/summary/monthly";
export const CATEGORY_SUMMARY_ENDPOINT = "/api/transactions/summary/category";

// ================= CATEGORIES =================
export const CATEGORY_BASE_ENDPOINT = "/api/categories";

// ================= BUDGETS =================
export const BUDGETS_BASE_ENDPOINT = "/api/budgets";
export const BUDGETS_ALERTS_ENDPOINT = "/api/budgets/alerts";

// ================= REPORTS =================
export const REPORTS_PDF_ENDPOINT = "/api/reports/transactions/pdf";

// ================= ADMIN =================
export const ADMIN_USERS_ENDPOINT = "/api/admin/users";

// ================= LOGOUT =================
export function forceLogout() {
  localStorage.clear();
  window.location.href = "/login";
}

// ================= REFRESH TOKEN =================
async function refreshAccessToken() {
  const refreshToken = localStorage.getItem("refreshToken");
  if (!refreshToken) return null;

  const response = await fetch(`${API_BASE_URL}${REFRESH_ENDPOINT}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken })
  });

  if (!response.ok) return null;

  const data = await response.json();
  localStorage.setItem("token", data.accessToken);
  return data.accessToken;
}

// ================= SECURED FETCH (USER + ADMIN) =================
export const securedFetch = async (endpoint, options = {}) => {
  let token = localStorage.getItem("token");

  if (!token) {
    forceLogout();
    throw new Error("Not authenticated");
  }

  const doFetch = async (accessToken) =>
    fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
        ...(options.headers || {})
      }
    });

  let response = await doFetch(token);

  // 🔁 Access token expired → try refresh once
  if (response.status === 401) {
    const newToken = await refreshAccessToken();

    if (!newToken) {
      forceLogout();
      throw new Error("Session expired");
    }

    response = await doFetch(newToken);
  }

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || "API error");
  }

  return response.json();
};

// ================= AUTH CALLS =================
export async function adminLogin(username, password) {
  const response = await fetch(`${API_BASE_URL}${ADMIN_LOGIN_ENDPOINT}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });

  if (!response.ok) {
    throw new Error("Admin login failed");
  }

  return response.json();
}
// ================= ADMIN ACTIONS =================
export const ADMIN_PROMOTE_USER = (id) =>
  securedFetch(`/api/admin/users/${id}/promote`, {
    method: "PUT"
  });

export const ADMIN_BLOCK_USER = (id) =>
  securedFetch(`/api/admin/users/${id}/block`, {
    method: "PUT"
  });
