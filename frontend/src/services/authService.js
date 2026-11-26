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

    try {
      const response = await apiClient.post('/api/auth/login', {
        username,
        password,
      });
      return response.data;
    } catch (err) {
      // If network unreachable (offline demo preview)
      if (!err.response && (err.code === 'ERR_NETWORK' || err.code === 'ECONNABORTED')) {
        console.warn('Backend offline - falling back to demo session for preview.');
        return {
          token: 'demo-jwt-token-primehaven-2026',
          tokenType: 'Bearer',
          username: username || 'sarah_agent',
          email: `${username || 'agent'}@primehaven.luxury`,
          role: username.toLowerCase().includes('agent') ? 'ROLE_AGENT' : 'ROLE_BUYER',
          expiresInMs: 86400000,
          isDemo: true,
        };
      }
      const message = err.response?.data?.message || err.response?.data?.error || 'Invalid credentials. Please verify your username and password.';
      throw new Error(message);
    }
  },

  /**
   * Register a new user account.
   * Endpoint: POST /api/auth/register
   */
  async register(userData) {
    try {
      const payload = {
        username: userData.username.trim(),
        email: userData.email.trim(),
        password: userData.password,
        role: userData.role || 'ROLE_BUYER',
      };
      const response = await apiClient.post('/api/auth/register', payload);
      return response.data;
    } catch (err) {
      if (!err.response && (err.code === 'ERR_NETWORK' || err.code === 'ECONNABORTED')) {
        console.warn('Backend offline - creating demo session for preview.');
        return {
          token: 'demo-jwt-token-primehaven-2026',
          tokenType: 'Bearer',
          username: userData.username.trim(),
          email: userData.email.trim(),
          role: userData.role || 'ROLE_BUYER',
          expiresInMs: 86400000,
          isDemo: true,
        };
      }
      const message = err.response?.data?.message || err.response?.data?.error || 'Registration failed. Please verify the input values.';
      throw new Error(message);
    }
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
      if (token && token.startsWith('demo-')) {
        return { valid: true, username: 'demo_user', role: 'ROLE_BUYER' };
      }
      return { valid: false };
    }
  },
};

export default authService;
