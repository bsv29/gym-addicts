import { Page } from '../../components/layout/AppLayout';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { hostelColor } from '../../data/constants';
import { HostelDash } from '../public/HostelsPage';

/** Used by trainers (their block) and clients (their hostel gym). Only ever shows one hostel. */
export default function MyBlock() {
  const { session, me } = useAuth();
  const { hostel } = useData();
  const i = session.role === 'trainer' ? session.hostel : me.hostel, h = hostel(i);
  return (
    <Page anim="block">
      <div className="hp one" style={{ '--c': hostelColor(i) }}><HostelDash key={i} sel={i} h={h} /></div>
    </Page>
  );
}
