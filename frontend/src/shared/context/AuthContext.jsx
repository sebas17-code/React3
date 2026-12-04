
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { AuthContext } from './authContext.js';

import {
  authenticateDemoUser,
  registerUser,
  resetUserPassword,
} from '../services/userService.js';

import {
  loginRequest,
  logoutRequest,
} from '../services/authService.js';

const SESSION_KEY = 'horizonte_exquisito_auth_v2';

const clearStoredSession = () => {
  if (typeof window === 'undefined') return;

  window.localStorage.removeItem(SESSION_KEY);
  window.sessionStorage.removeItem(SESSION_KEY);
};

const loadStoredSession = () => {
  if (typeof window === 'undefined') return null;

  try {
    const raw =
      window.sessionStorage.getItem(SESSION_KEY) ||
      window.localStorage.getItem(SESSION_KEY);

    if (!raw) return null;

    const session = JSON.parse(raw);

    if (
      !session.user ||
      !session.user.id ||
      !session.expiresAt ||
      Date.now() >= session.expiresAt
    ) {
      clearStoredSession();
      return null;
    }

    return session;
  } catch {
    clearStoredSession();
    return null;
  }
};

const saveStoredSession = (session, remember) => {
  try {
    clearStoredSession();

    const storage = remember
      ? window.localStorage
      : window.sessionStorage;

    storage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {
    // La sesión actual puede seguir funcionando en memoria.
  }
};

export const AuthProvider = ({ children }) => {
  const [initialSession] = useState(loadStoredSession);

  const [user, setUser] = useState(
    () => initialSession?.user || null
  );

  const [expiresAt, setExpiresAt] = useState(
    () => initialSession?.expiresAt || null
  );

  const login = useCallback(
    async (correo, password, remember = true, mode = 'neon') => {
      let nextUser;
      let sessionExpiration;

      if (mode === 'demo') {
        // Autenticación independiente mediante localStorage.
        nextUser = await authenticateDemoUser(correo, password);

        const duration = remember
          ? 7 * 24 * 60 * 60 * 1000
          : 30 * 60 * 1000;

        sessionExpiration = Date.now() + duration;
      } else {
        // Autenticación real mediante Express y Neon.
        const response = await loginRequest({
          correo,
          password,
          remember,
        });

        nextUser = {
          ...response.user,
          authMode: 'neon',
        };

        sessionExpiration = response.expiresAt;
      }

      const session = {
        user: nextUser,
        expiresAt: sessionExpiration,
      };

      saveStoredSession(session, remember);

      setUser(nextUser);
      setExpiresAt(sessionExpiration);

      return nextUser;
    },
    []
  );

  const register = useCallback(
    async (userData) => registerUser(userData),
    []
  );

  const resetPassword = useCallback(
    async (correo, password) => resetUserPassword(correo, password),
    []
  );

  const logout = useCallback(async () => {
    try {
      if (user?.authMode !== 'demo') {
        await logoutRequest();
      }
    } catch (error) {
      console.error('Error notificando el cierre de sesión:', error);
    } finally {
      clearStoredSession();
      setUser(null);
      setExpiresAt(null);
    }
  }, [user]);

  useEffect(() => {
    if (!expiresAt) return undefined;

    const timeout = window.setTimeout(() => {
      clearStoredSession();
      setUser(null);
      setExpiresAt(null);
    }, Math.max(0, expiresAt - Date.now()));

    return () => window.clearTimeout(timeout);
  }, [expiresAt]);

  const value = useMemo(() => ({
    user,
    isAuthenticated: Boolean(user),

    isAdmin: user?.permissions?.canManageUsers === true,

    isClient: Boolean(user) && user?.rol === 'cliente',

    isReadOnly: user?.isReadOnly === true,

    login,
    register,
    logout,
    resetPassword,
  }), [
    user,
    login,
    register,
    logout,
    resetPassword,
  ]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
