import axios from "axios";

const api = axios.create({
  // Use the deployed API URL when provided; Vite proxies /api during development.
  baseURL: import.meta.env.VITE_API_URL || "",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = "Bearer " + token;
  return config;
});

export default api;