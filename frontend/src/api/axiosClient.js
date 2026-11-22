import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000';

const axiosClient = axios.create({
  baseURL: API_URL,
  timeout: 30000,
});

// Injecte automatiquement le token JWT sur chaque requête sortante
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('syra_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Déconnecte proprement si le serveur renvoie 401 (token expiré ou invalide)
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const requestUrl = error.config?.url || '';
    const isAuthRoute =
      requestUrl.includes('/auth/login') || requestUrl.includes('/auth/register');

    if (status === 401 && !isAuthRoute) {
      localStorage.removeItem('syra_token');
      window.dispatchEvent(new Event('syra:unauthorized'));
    }

    return Promise.reject(error);
  }
);

export default axiosClient;