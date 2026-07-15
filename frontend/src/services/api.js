// src/services/api.js

const API_BASE_URL = "http://127.0.0.1:8000";

async function fetchFromAPI(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = localStorage.getItem("mirage_token");
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { "Authorization": `Bearer ${token}` } : {}),
    ...options.headers,
  };

  try {
    const response = await fetch(url, { ...options, headers });
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const message = errorData.detail || `HTTP error! status: ${response.status}`;
      throw new Error(message);
    }
    return await response.json();
  } catch (error) {
    console.error(`API Call failed on ${endpoint}:`, error);
    throw error;
  }
}

export const api = {
  analyzeEmail: (sender, subject, body, links = [], attachments = []) => {
    return fetchFromAPI("/analyze-email", {
      method: "POST",
      body: JSON.stringify({ sender, subject, body, links, attachments }),
    });
  },

  analyzeUrl: (url) => {
    return fetchFromAPI("/analyze-url", {
      method: "POST",
      body: JSON.stringify({ url }),
    });
  },

  getSimulationScenarios: () => {
    return fetchFromAPI("/simulation-scenarios", { method: "GET" });
  },

  submitSimulationResponse: (scenarioId, selectedAction) => {
    return fetchFromAPI("/submit-simulation-response", {
      method: "POST",
      body: JSON.stringify({ scenario_id: scenarioId, selected_action: selectedAction }),
    });
  },

  getDashboardSummary: () => {
    return fetchFromAPI("/dashboard-summary", { method: "GET" });
  },

  getDatasetSummary: () => {
    return fetchFromAPI("/dataset-summary", { method: "GET" });
  },
};
