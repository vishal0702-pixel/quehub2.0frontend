import axios from "axios";

const baseURL = (import.meta.env.VITE_API_URL || "http://localhost:3000").replace(
  /\/$/,
  ""
);

const axiosclient = axios.create({
  baseURL,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

// Attach Bearer token as fallback when mobile browsers block cross-site cookies
axiosclient.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem("quehub_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch {
    // Ignore storage access errors
  }
  return config;
});

export default axiosclient;
