import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Page } from '../../components/layout/AppLayout';
import { useAuth, useScopedClients } from '../../context/AuthContext';
import { GOALS, HOSTELS } from '../../data/constants';
import { ClientTable } from '../../components/common/AppBits';
import Empty from '../../components/common/Empty';
import Icon from '../../components/common/Icon';

export default function Clients() {
  const { session } = useAuth();
  const all = useScopedClients(), nav = useNavigate(), [params] = useSearchParams();
  const [goal, setGoal] = useState('all'), [hostelF, setHostelF] = useState('all');
  const q = (params.get('q') || '').toLowerCase();
  const list = all.filter((c) => (!q || (c.name + ' ' + c.username + ' ' + c.trainer).toLowerCase().includes(q)) && (goal === 'all' || c.goal === goal) && (hostelF === 'all' || c.hostel === +hostelF));
  return (
    <Page anim="clients">
      <section className="bx">
        <div className="tool">
          <div className="chipf">{[['all', 'All'], ...Object.entries(GOALS)].map(([k, v]) => <button key={k} className={goal === k ? 'on' : ''} onClick={() => setGoal(k)}>{v}</button>)}</div>
          {session.role === 'owner' && <select aria-label="Filter by hostel" style={{ width: 'auto' }} value={hostelF} onChange={(e) => setHostelF(e.target.value)}><option value="all">All hostels</option>{HOSTELS.map((i) => <option key={i} value={i}>MH-{i}</option>)}</select>}
          <span className="small muted" style={{ marginLeft: 'auto' }}>{list.length} client{list.length === 1 ? '' : 's'}{q ? ` matching “${q}”` : ''}</span>
          <button className="b2 p" onClick={() => nav('/app/new-client')}><Icon name="plus" />New client</button>
        </div>
        {list.length ? <ClientTable list={list} /> : <Empty>{q ? 'No clients match your search.' : 'No clients yet. Create your first one.'}</Empty>}
      </section>
    </Page>
  );
}
