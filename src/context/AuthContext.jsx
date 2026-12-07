import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useData } from './DataContext';
import { hashPassword } from '../utils/crypto';
import { storage } from '../services/storage';
import { DEMO_ACCOUNTS, HOSTELS } from '../data/constants';

const AuthContext = createContext(null);

/**
 * Session lives in memory only, so every visit starts at the cover page and the login screen.
 * session = { role: 'owner' } | { role: 'trainer', hostel, name } | { role: 'client', id }
 */
export function AuthProvider({ children }) {
  const { hostel, clients, logActivity, setActor } = useData();
  const [session, setSession] = useState(null);

  // Passwords changed through "Forgot password" (username -> hash). Frontend-only: a real launch
  // needs a server that verifies the person (email / OTP) before allowing a reset.
  const pwCheck = (u, password, h, fallbackOk) => {
    const o = storage.get('pwOverrides', {})[u];
    return o ? o === h : fallbackOk;
  };

  /** Activity-log identity for a session. */
  const actorOf = (s, username, c) => s.role === 'owner' ? { role: 'owner', name: 'Platform Owner', username: 'owner' }
    : s.role === 'trainer' ? { role: 'trainer', name: s.name, username, hostel: s.hostel }
    : { role: 'client', name: c?.name || 'Client', username, hostel: c?.hostel, clientId: s.id };
  const enter = (s, username, c) => {
    const a = actorOf(s, username, c);
    setActor(a); logActivity({ type: 'login', action: 'Logged in' }, a); setSession({ ...s, actor: a });
  };

  const login = useCallback(async (username, password) => {
    const u = username.trim().toLowerCase(), h = await hashPassword(password);
    if (u === DEMO_ACCOUNTS.owner.username && pwCheck(u, password, h, password === DEMO_ACCOUNTS.owner.password)) return enter({ role: 'owner' }), true;
    if (u === DEMO_ACCOUNTS.trainer.username && pwCheck(u, password, h, password === DEMO_ACCOUNTS.trainer.password)) {
      const t = hostel(2).trainers.find((x) => /jammi/i.test(x.name)) || hostel(2).trainers[0];
      if (t) return enter({ role: 'trainer', hostel: 2, name: t.name }, t.username || 'trainer'), true;
    }
    for (const i of HOSTELS) {
      const t = hostel(i).trainers.find((x) => x.username && x.username.toLowerCase() === u && pwCheck(u, password, h, x.pin === h));
      if (t) return enter({ role: 'trainer', hostel: i, name: t.name }, t.username), true;
    }
    const c = Object.values(clients).find((x) => x.username.toLowerCase() === u && pwCheck(u, password, h, x.id === 'demo' ? password === DEMO_ACCOUNTS.client.password : x.pin === h));
    if (c) return enter({ role: 'client', id: c.id }, c.username, c), true;
    return false;
  }, [hostel, clients, logActivity, setActor]); // eslint-disable-line react-hooks/exhaustive-deps

  const accountExists = useCallback((username) => {
    const u = username.trim().toLowerCase();
    if (!u) return false;
    if (Object.values(DEMO_ACCOUNTS).some((a) => a.username === u)) return true;
    if (HOSTELS.some((i) => hostel(i).trainers.some((x) => x.username && x.username.toLowerCase() === u))) return true;
    return Object.values(clients).some((x) => x.username.toLowerCase() === u);
  }, [hostel, clients]);

  const resetPassword = useCallback(async (username, newPassword) => {
    const u = username.trim().toLowerCase();
    if (!accountExists(u)) return false;
    const all = storage.get('pwOverrides', {});
    all[u] = await hashPassword(newPassword);
    storage.set('pwOverrides', all);
    return true;
  }, [accountExists]);

  const logout = useCallback(() => {
    if (session?.actor) logActivity({ type: 'logout', action: 'Logged out' }, session.actor);
    setActor(null); setSession(null);
  }, [session, logActivity, setActor]);
  useEffect(() => { setActor(session?.actor || null); }, [session, setActor]);

  const me = useMemo(() => {
    if (!session) return null;
    if (session.role === 'owner') return { name: 'Platform Owner', username: 'owner', photo: '' };
    if (session.role === 'trainer') {
      const t = hostel(session.hostel).trainers.find((x) => x.name === session.name) || { name: session.name, spec: '', time: '', about: '', contact: '', photo: '' };
      return { ...t, username: t.username || 'trainer', hostel: session.hostel };
    }
    return clients[session.id] || { name: 'Client', photo: '' };
  }, [session, hostel, clients]);

  const roleLabel = !session ? '' : session.role === 'owner' ? 'Platform owner' : session.role === 'trainer' ? `Trainer · MH-${session.hostel}` : 'Client';

  return <AuthContext.Provider value={{ session, login, logout, me, roleLabel, accountExists, resetPassword }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);

/** Clients visible to the current user: owner sees all, a trainer sees their own, a client sees themself. */
export function useScopedClients() {
  const { session } = useAuth();
  const { clients } = useData();
  return useMemo(() => {
    const list = Object.values(clients).sort((a, b) => a.name.localeCompare(b.name));
    if (!session) return [];
    if (session.role === 'owner') return list;
    if (session.role === 'trainer') return list.filter((c) => c.hostel === session.hostel && c.trainer === session.name);
    return list.filter((c) => c.id === session.id);
  }, [session, clients]);
}
