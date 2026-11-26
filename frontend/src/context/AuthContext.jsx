import { createContext, useState, useEffect, useCallback } from 'react';
import authService from '../services/authService';

export const AuthContext = createContext(null);

function safeJsonParse(raw) {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed === 'undefined' || trimmed === 'null') return null;
  try {
    return JSON.parse(trimmed);
  } catch {
    return null;
  }
}

function extractAuthPayload(result, fallbackCredentials = {}) {
  const payload = result?.data && typeof result.data === 'object' ? result.data : result || {};
  const nextToken =
    payload.token ||
    payload.accessToken ||
    payload.jwt ||
    payload.authToken ||
    null;

  const rawRole = payload.role || payload.roles?.[0] || fallbackCredentials?.role || 'ROLE_BUYER';

  const rawUser =
    payload.user ||
    payload.userDetails ||
    (payload.email || payload.username || payload.name
      ? {
          id: payload.id ?? payload.userId ?? null,
          name: payload.name ?? payload.fullName ?? payload.username ?? fallbackCredentials.email ?? 'User',
          username: payload.username ?? fallbackCredentials.username ?? fallbackCredentials.email ?? null,
          email: payload.email ?? fallbackCredentials.email ?? null,
          role: rawRole,
        }
      : null);

  return { nextToken, nextUser: rawUser };
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => {
    try {
      const val = localStorage.getItem('primehaven_token');
      return val && val.trim() && val !== 'undefined' && val !== 'null' ? val.trim() : null;
    } catch {
      return null;
    }
  });

  const [user, setUser] = useState(() => {
    try {
      return safeJsonParse(localStorage.getItem('primehaven_user'));
    } catch {
      return null;
    }
  });

  const [loading, setLoading] = useState(true);

  const persistSession = useCallback((nextToken, nextUser) => {
    setToken(nextToken || null);
    setUser(nextUser || null);
    try {
      if (nextToken) {
        localStorage.setItem('primehaven_token', nextToken);
      } else {
        localStorage.removeItem('primehaven_token');
      }

      if (nextUser) {
        localStorage.setItem('primehaven_user', JSON.stringify(nextUser));
      } else {
        localStorage.removeItem('primehaven_user');
      }
    } catch (err) {
      console.error('Failed to persist session to localStorage:', err);
    }
  }, []);

  const logout = useCallback(() => {
    persistSession(null, null);
  }, [persistSession]);

  const login = useCallback(
    async (usernameOrCredentials, maybePassword) => {
      let credentials;
      if (typeof usernameOrCredentials === 'object' && usernameOrCredentials !== null) {
        credentials = usernameOrCredentials;
      } else {
        credentials = { username: usernameOrCredentials, password: maybePassword };
      }
      const result = await authService.login(credentials.username, credentials.password);
      const { nextToken, nextUser } = extractAuthPayload(result, credentials);

      if (!nextToken && !nextUser) {
        throw new Error('Invalid login response received from server.');
      }

      persistSession(nextToken, nextUser);
      return result;
    },
    [persistSession]
  );

  const register = useCallback(
    async (userData) => {
      const result = await authService.register(userData);
      const { nextToken, nextUser } = extractAuthPayload(result, userData);

      if (nextToken || nextUser) {
        persistSession(nextToken, nextUser);
      }

      return result;
    },
    [persistSession]
  );

  // Validate or hydrate session on initial load
  useEffect(() => {
    let isMounted = true;

    async function hydrateSession() {
      if (!token) {
        if (isMounted) setLoading(false);
        return;
      }

      try {
        if (typeof authService.validateToken === 'function') {
          const validation = await authService.validateToken(token);
          if (validation && validation.valid === false && isMounted) {
            logout();
          }
        }
      } catch {
        // In offline preview or minor error, keep existing local session intact
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    hydrateSession();

    // Listen for unauthorized 401 events dispatched by apiClient
    const handleAuthError = (event) => {
      console.warn('Authentication error event detected:', event.detail);
      logout();
    };
    window.addEventListener('primehaven:auth_error', handleAuthError);

    return () => {
      isMounted = false;
      window.removeEventListener('primehaven:auth_error', handleAuthError);
    };
  }, [token, logout]);

  const value = {
    user,
    token,
    isAuthenticated: Boolean(token || user),
    loading,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
