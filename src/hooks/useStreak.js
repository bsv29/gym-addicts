import { useMemo } from 'react';
import { useData } from '../context/DataContext';
import { dateKey } from '../utils/date';

/** Consecutive days (ending today, or yesterday if nothing yet today) with at least one food log. */
export function useStreak(clientId) {
  const { progress } = useData();
  return useMemo(() => {
    const days = new Set(progress.filter((p) => p.client === clientId).map((p) => p.date));
    const d = new Date(); let n = 0;
    if (!days.has(dateKey(d))) d.setDate(d.getDate() - 1);
    while (days.has(dateKey(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }, [progress, clientId]);
}
