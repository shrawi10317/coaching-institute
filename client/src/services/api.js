import axios from "axios";

// One shared Axios instance. VITE_API_URL comes from client/.env
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Runs before EVERY request: adds the admin's token if we have one
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("adminToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Runs after EVERY response: if the server says the token is bad or expired
// (401), clear it and send the admin to the login page
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isLoginRequest = error.config?.url?.includes("/auth/login");

    if (error.response?.status === 401 && !isLoginRequest) {
      localStorage.removeItem("adminToken");
      if (window.location.pathname !== "/admin/login") {
        window.location.href = "/admin/login";
      }
    }
    return Promise.reject(error);
  }
);

export default api;