import axios from 'axios';

const rawApiUrl = (import.meta.env.VITE_API_URL || '')
  .trim()
  .replace(/\/+$/, '')
  .replace(/\/api$/i, '');
const baseURL =
  rawApiUrl && !rawApiUrl.startsWith('http://') && !rawApiUrl.startsWith('https://')
    ? `https://${rawApiUrl}`
    : rawApiUrl;

const api = axios.create({
  baseURL, // Uses Vite proxy in development, VITE_API_URL in production (e.g. Render)
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach JWT token to requests if present
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('cybershield_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // If token expired or invalid, clear local auth
      const currentPath = window.location.pathname;
      if (!currentPath.includes('/login') && !currentPath.includes('/register')) {
        localStorage.removeItem('cybershield_token');
        localStorage.removeItem('cybershield_user');
      }
    }
    return Promise.reject(error);
  }
);

export default api;
