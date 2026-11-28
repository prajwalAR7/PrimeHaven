import apiClient from './apiClient';

export const authService = {
  /**
   * Log in user with credentials.
   * Endpoint: POST /api/auth/login
   */
  async login(usernameOrPayload, maybePassword) {
    let username = usernameOrPayload;
    let password = maybePassword;
    if (typeof usernameOrPayload === 'object' && usernameOrPayload !== null) {
      username = usernameOrPayload.username;
      password = usernameOrPayload.password;
    }
    username = (username || '').trim();

    const response = await apiClient.post('/api/auth/login', {
      username,
      password,
    });
    return response.data;
  },

  /**
   * Register a new user account.
   * Endpoint: POST /api/auth/register
   */
  async register(userData) {
    const payload = {
      username: userData.username.trim(),
      email: userData.email.trim(),
      password: userData.password,
      role: userData.role || 'ROLE_BUYER',
    };
    const response = await apiClient.post('/api/auth/register', payload);
    return response.data;
  },

  /**
   * Validate token on startup.
   * Endpoint: GET /api/auth/validate
   */
  async validateToken(token) {
    try {
      const response = await apiClient.get('/api/auth/validate', {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch {
      return { valid: false };
    }
  },
};

export default authService;
