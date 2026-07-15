// src/auth/authService.js

const API_BASE_URL = "http://127.0.0.1:8000";

export const authService = {
  /**
   * Performs authentication request and stores token and profile on success.
   */
  async login(email, password) {
    const url = `${API_BASE_URL}/auth/login`;
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const message = errorData.detail || "Authentication failed. Try again.";
      throw new Error(message);
    }

    const data = await response.json();
    if (data.access_token) {
      localStorage.setItem("mirage_token", data.access_token);
      localStorage.setItem("mirage_user", JSON.stringify(data.user));
    }
    return data;
  },

  /**
   * Contacts the logout endpoint and removes all cached sessions.
   */
  async logout() {
    try {
      const url = `${API_BASE_URL}/auth/logout`;
      // Call endpoint (no auth headers required for mock demo logout)
      await fetch(url, { method: "POST" }).catch(() => {});
    } finally {
      localStorage.removeItem("mirage_token");
      localStorage.removeItem("mirage_user");
    }
  },

  /**
   * Fetches profile data of the currently logged in user from localStorage cache.
   */
  getCurrentUser() {
    const userStr = localStorage.getItem("mirage_user");
    if (!userStr) return null;
    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  },

  /**
   * Retrieves active session token.
   */
  getToken() {
    return localStorage.getItem("mirage_token");
  },

  /**
   * Returns true if there is an active session token in cache.
   */
  isAuthenticated() {
    return !!localStorage.getItem("mirage_token");
  }
};
