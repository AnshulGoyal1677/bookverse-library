import { useCallback, useMemo, useState } from 'react';
import { AuthContext } from './AuthContext';
function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function users() {
  const result = read('bookverse_users', []);
  return Array.isArray(result) ? result.filter(user => typeof user?.email === 'string') : [];
}
export default function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = read('bookverse_session', null);
    return typeof saved?.email === 'string' ? saved : null;
  });
const signup = useCallback((data = {}) => {
  const { name, email, password } = data ?? {};

  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof password !== 'string'
  ) {
    return {
      success: false,
      message: 'Enter valid registration details.'
    };
  }

  const normalized = email.trim().toLowerCase();

  if (
    !name.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized) ||
    password.length < 6
  ) {
    return {
      success: false,
      message: 'Enter valid registration details.'
    };
  }

  try {
    const list = users();

    if (list.some(user => user.email.toLowerCase() === normalized)) {
      return {
        success: false,
        message: 'An account with this email already exists.'
      };
    }

    // Demo only: never use real passwords in this browser-only application.
    localStorage.setItem(
      'bookverse_users',
      JSON.stringify([...list, { name: name.trim(), email: normalized, password }])
    );

    return { success: true };
  } catch {
    return {
      success: false,
      message: 'Unable to create your account.'
    };
  }
}, []);
  const login = useCallback((email, password) => {
    try {
      const user = users().find(user => user.email.toLowerCase() === email.trim().toLowerCase() && user.password === password);
      if (!user) return { success: false, message: 'Invalid email or password.' };
      const session = { name: user.name, email: user.email };
      localStorage.setItem('bookverse_session', JSON.stringify(session));
      setCurrentUser(session);
      return { success: true };
    } catch { return { success: false, message: 'Unable to log in.' }; }
  }, []);
  const logout = useCallback(() => {
    try { localStorage.removeItem('bookverse_session'); setCurrentUser(null); return true; } catch { return false; }
  }, []);
  const value = useMemo(() => ({ currentUser, signup, login, logout }), [currentUser, signup, login, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
