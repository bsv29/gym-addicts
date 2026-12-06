import { useMemo } from 'react';
import { useAuth, useScopedClients } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { HOSTELS } from '../data/constants';
import { today, weekdayIndex } from '../utils/date';

/** Builds the bell's notification list from live data for the current role. */
export function useNotifications() {
  const { session } = useAuth();
  const { clients, progress, hostel, applications } = useData();
  const mine = useScopedClients();
  return useMemo(() => {
    if (!session) return [];
    const L = [], ids = mine.map((c) => c.id);
    if (session.role !== 'client') {
      progress.filter((p) => ids.includes(p.client)).sort((a, b) => b.at - a.at).slice(0, 5)
        .forEach((p) => L.push({ k: 'p' + p.id, t: `${clients[p.client]?.name || 'A client'} logged ${p.meal}`, s: (p.ate ? 'Eaten' : 'Skipped') + ' · ' + p.date }));
      mine.filter((c) => !c.trainer).forEach((c) => L.push({ k: 'nt' + c.id, t: `${c.name} has no trainer`, s: 'Open the client and edit the plan' }));
      const idle = mine.filter((c) => !progress.some((p) => p.client === c.id && p.date === today()));
      if (idle.length) L.push({ k: 'id' + today() + idle.length, t: `${idle.length} client${idle.length > 1 ? 's' : ''} haven't logged food today`, s: idle.slice(0, 3).map((c) => c.name).join(', ') });
      if (session.role === 'owner') {
        const sm = HOSTELS.filter((i) => hostel(i).sample).length;
        if (sm) L.push({ k: 'sm' + sm, t: `${sm} hostel${sm > 1 ? 's' : ''} still show sample details`, s: 'Update them in the Gym editor' });
        if (applications.length) L.push({ k: 'ap' + applications.length, t: `${applications.length} trainer application${applications.length > 1 ? 's' : ''}`, s: 'Review them in the Gym editor' });
      }
    } else {
      const c = clients[session.id];
      if (c) {
        const day = (c.routine || '').split('\n')[weekdayIndex()] || '';
        L.push({ k: 'w' + today(), t: "Today's workout", s: day.slice(day.indexOf(':') + 1).trim() || 'Check your workout plan' });
        if (!progress.some((p) => p.client === c.id && p.date === today())) L.push({ k: 'm' + today(), t: 'No meals logged today', s: 'Add a food photo in Food progress' });
        if (c.trainer) L.push({ k: 'tr' + c.trainer, t: 'Your trainer: ' + c.trainer, s: `MH-${c.hostel} gym` });
      }
    }
    if (!L.length) L.push({ k: 'ok', t: 'All caught up', s: 'No new activity' });
    return L;
  }, [session, mine, clients, progress, hostel, applications]);
}
