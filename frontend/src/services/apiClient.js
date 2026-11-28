import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 8000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: attach JWT bearer token if available
apiClient.interceptors.request.use(
  (config) => {
    try {
      const token = localStorage.getItem('primehaven_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch {
      // Ignore localStorage access issues
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: handle 401/403 and normalize errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status, data, config } = error.response;
      const url = config?.url || '';
      const isAuthEndpoint = url.includes('/api/auth/login') || url.includes('/api/auth/register');

      // Only fire session-expired logout for 401 on NON-auth endpoints
      if (status === 401 && !isAuthEndpoint) {
        window.dispatchEvent(new CustomEvent('primehaven:auth_error', {
          detail: { status: 401, message: data?.message || 'Session expired' }
        }));
      }

      // Normalize backend error message
      const message = data?.message || data?.error || data?.errors?.join(', ') || error.message;
      error.message = message;
    } else if (error.code === 'ERR_NETWORK' || error.code === 'ECONNABORTED') {
      error.message = 'Unable to reach the server. Please check if backend services are running.';
    }
    return Promise.reject(error);
  }
);

export default apiClient;
