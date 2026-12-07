import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { storage } from '../services/storage';
import { sampleHostel } from '../data/sampleHostels';
import { HOSTELS } from '../data/constants';
import { sampleActivity } from '../data/sampleActivity';
import { generateDiet, generateRoutineDays, routineToText } from '../utils/plans';

const DataContext = createContext(null);

function demoClient(hostels) {
  const h2 = hostels[2] || sampleHostel(2);
  const trainer = (h2.trainers.find((t) => /jammi/i.test(t.name)) || h2.trainers[0] || { name: '' }).name;
  const base = { id: 'demo', username: 'client', pin: '', name: 'Demo Client', age: 20, weight: 72, height: 175, budget: 2500, hostel: 2, timings: 'Morning batch', goal: 'lose', trainer, photo: '', dietMode: 'budget', at: 0 };
  return { ...base, diet: generateDiet(base, 'budget', h2), routine: routineToText(generateRoutineDays('lose')) };
}

export function DataProvider({ children }) {
  const [savedHostels, setSavedHostels] = useState(() => storage.get('hostels', {}));
  const [clients, setClients] = useState(() => storage.get('clients', {}));
  const [progress, setProgress] = useState(() => storage.get('progress', []));
  const [applications, setApplications] = useState(() => storage.get('applications', []));
  const [activity, setActivity] = useState(() => {
    const saved = storage.get('activity', []);
    if (storage.get('activitySeeded', false)) return saved;
    const seeded = [...saved, ...sampleActivity()].sort((a, b) => b.at - a.at);
    storage.set('activity', seeded); storage.set('activitySeeded', true); return seeded;
  });
  const clearSampleActivity = useCallback(() => setActivity((prev) => { const next = prev.filter((e) => !e.sample); storage.set('activity', next); return next; }), []);

  /** Who is acting right now (set by AuthContext). Every change below is written to the activity log under them. */
  const actor = useRef(null);
  const setActor = useCallback((a) => { actor.current = a; }, []);
  const logActivity = useCallback((entry, who = actor.current) => {
    if (!who) return;
    const e = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), at: Date.now(), ...who, ...entry };
    setActivity((prev) => { const next = [e, ...prev].slice(0, 600); storage.set('activity', next); return next; });
  }, []);

  /** Every hostel: the saved version if the owner has saved one, otherwise sample data. */
  const hostels = useMemo(() => Object.fromEntries(HOSTELS.map((i) => [i, savedHostels[i] || sampleHostel(i)])), [savedHostels]);
  const hostel = useCallback((i) => hostels[i] || sampleHostel(i), [hostels]);

  const allClients = useMemo(() => {
    const list = { ...clients };
    if (!Object.values(list).some((c) => c.username === 'client')) list.demo = demoClient(hostels);
    return list;
  }, [clients, hostels]);

  const allTrainers = useMemo(() => HOSTELS.flatMap((i) => hostels[i].trainers.map((t) => ({ ...t, hostel: i }))), [hostels]);

  const saveHostel = useCallback((i, data) => {
    setSavedHostels((prev) => { const next = { ...prev, [i]: { ...data, sample: false, updated: Date.now() } }; storage.set('hostels', next); return next; });
    logActivity({ type: 'gym', action: `Updated the MH-${i} gym page` });
  }, [logActivity]);
  const saveClient = useCallback((c) => {
    setClients((prev) => { const next = { ...prev, [c.id]: c }; storage.set('clients', next); return next; });
    logActivity({ type: 'client', action: (clients[c.id] ? 'Updated client ' : 'Added client ') + c.name });
  }, [logActivity, clients]);
  const deleteClient = useCallback((id) => {
    const name = clients[id]?.name || 'a client';
    setClients((prev) => { const next = { ...prev }; delete next[id]; storage.set('clients', next); return next; });
    logActivity({ type: 'delete', action: 'Removed ' + name });
  }, [logActivity, clients]);
  const addProgress = useCallback((p) => {
    setProgress((prev) => { const next = [...prev, p]; storage.set('progress', next); return next; });
    logActivity({ type: 'meal', action: `${p.ate ? 'Ate' : 'Skipped'} ${p.meal || 'a meal'}${p.photo ? ' (with photo)' : ''}` });
  }, [logActivity]);
  const addApplication = useCallback((a) => setApplications((prev) => { const next = [...prev, a]; storage.set('applications', next); return next; }), []);

  const value = { hostels, hostel, clients: allClients, trainers: allTrainers, progress, applications, activity, clearSampleActivity, saveHostel, saveClient, deleteClient, addProgress, addApplication, logActivity, setActor };
  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export const useData = () => useContext(DataContext);
