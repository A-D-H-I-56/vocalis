import axios from "axios";

// Update this URI once you deploy your backend via .env files.
// Fallback to the known huggingface space URL if env is not set.
const API_URL =
  import.meta.env.VITE_API_URL ||
  "https://a-d-h-i-voice-cloning-backend.hf.space";

const api = axios.create({
  baseURL: API_URL,
});

// Interceptor to attach the JWT token to every request automatically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

export default api;
