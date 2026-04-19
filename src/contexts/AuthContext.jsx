import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getSession, loginUser, logoutUser, registerUser } from '@/scripts/storage.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSessionState] = useState(() => getSession());

  useEffect(() => {
    setSessionState(getSession());
  }, []);

  const login = useCallback((email, password) => {
    const r = loginUser({ email, password });
    if (r.ok) {
      setSessionState(r.user);
      return { ok: true };
    }
    return { ok: false, code: r.code };
  }, []);

  const register = useCallback((email, password) => {
    const r = registerUser({ email, password });
    return r;
  }, []);

  const logout = useCallback(() => {
    logoutUser();
    setSessionState(null);
  }, []);

  const hydrate = useCallback(() => {
    setSessionState(getSession());
  }, []);

  const value = useMemo(
    () => ({ session, login, register, logout, hydrate }),
    [session, login, register, logout, hydrate],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
