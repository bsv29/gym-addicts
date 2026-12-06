import { useNavigate } from 'react-router-dom';
import { Page } from '../../components/layout/AppLayout';
import { useAuth, useScopedClients } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { DAYS, GOALS, GOAL_COLORS, HOSTELS, MEALS, hostelColor } from '../../data/constants';
import { greeting, last7Days, longDate, today } from '../../utils/date';
import { compliance } from '../../utils/fitness';
import { Box, Kpi } from '../../components/common/AppBits';
import Icon from '../../components/common/Icon';
import Avatar from '../../components/common/Avatar';
import Empty from '../../components/common/Empty';
import Ring from '../../components/charts/Ring';
import Donut from '../../components/charts/Donut';
import VBars from '../../components/charts/VBars';
import Sparkline from '../../components/charts/Sparkline';
import ClientToday from '../client/ClientToday';

function Orbit() {
  return (
    <svg className="orb" viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="88" fill="none" stroke="#ffffff14" strokeDasharray="3 7" /><circle cx="100" cy="100" r="58" fill="none" stroke="#ffffff1c" />
      <circle cx="100" cy="100" r="30" fill="#ff5b3a" /><circle cx="100" cy="100" r="19" fill="none" stroke="#0003" strokeWidth="5" /><circle cx="100" cy="100" r="7" fill="#15171c" />
      <g className="o1">{[0, 1, 2].map((k) => <circle key={k} cx={100 + 88 * Math.cos(k * 2.09)} cy={100 + 88 * Math.sin(k * 2.09)} r={10 - k * 2} fill={['#2f6bff', '#ffcf5c', '#12a87a'][k]} />)}</g>
      <g className="o2">{[0, 1].map((k) => <circle key={k} cx={100 + 58 * Math.cos(k * 3.14 + 1)} cy={100 + 58 * Math.sin(k * 3.14 + 1)} r="6" fill="#fff" />)}</g>
    </svg>
  );
}

/** Owner and trainer overview: a bento of hero, KPIs, charts, workload and activity. Clients get ClientToday. */
export default function Overview() {
  const { session, me } = useAuth();
  const { progress, clients, trainers, hostel } = useData();
  const L = useScopedClients(), nav = useNavigate();
  if (session.role === 'client') return <ClientToday />;
  const isOwner = session.role === 'owner';
  const ids = L.map((c) => c.id), logs = progress.filter((p) => ids.includes(p.client)), td = logs.filter((p) => p.date === today());
  const d7 = last7Days(), perDay = d7.map((d) => logs.filter((p) => p.date === d).length);
  const goals = Object.keys(GOALS).map((g) => [GOALS[g], L.filter((c) => c.goal === g).length, GOAL_COLORS[g]]);
  const load = trainers.map((t) => [t, Object.values(clients).filter((c) => c.trainer === t.name && c.hostel === t.hostel).length]).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const loadMax = Math.max(1, ...load.map((x) => x[1]));
  const recent = logs.slice().sort((a, b) => b.at - a.at).slice(0, 6);
  return (
    <Page anim="overview"><div className="bento">
      <section className="bx hero2 s8" style={{ '--i': 0 }}>
        <div>
          <p className="ey">{longDate()}</p>
          <h1>{greeting()}, {isOwner ? 'Owner' : me.name.split(' ')[0]}</h1>
          <p>{isOwner ? `${L.length} clients across 7 hostel gyms.` : `You coach ${L.length} client${L.length === 1 ? '' : 's'} in MH-${session.hostel}.`} {td.length} meal{td.length === 1 ? '' : 's'} logged today.</p>
          <div className="qa">
            <button className="b2 p" onClick={() => nav('/app/new-client')}><Icon name="plus" />New client</button>
            <button className="b2" onClick={() => nav('/app/clients')}><Icon name="users" />{isOwner ? 'All clients' : 'My clients'}</button>
            {isOwner ? <button className="b2" onClick={() => nav('/app/gym-editor')}><Icon name="edit" />Gym editor</button> : <button className="b2" onClick={() => nav('/app/block')}><Icon name="grid" />My block</button>}
          </div>
        </div>
        <Orbit />
      </section>
      <Box i={1} span="s4" title="Today's compliance" aside="meals eaten vs logged">
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <Ring value={compliance(td)} max={100} label="today" color="#12a87a" />
          <div className="lg">
            <div><i style={{ background: '#12a87a' }} />Eaten<b>{td.filter((p) => p.ate).length}</b></div>
            <div><i style={{ background: '#ff5b3a' }} />Skipped<b>{td.filter((p) => !p.ate).length}</b></div>
            <div><i style={{ background: 'var(--line)' }} />Not logged<b>{Math.max(0, L.length * MEALS.length - td.length)}</b></div>
          </div>
        </div>
      </Box>
      <Kpi i={2} icon="users" color="#ff5b3a" label={isOwner ? 'Active clients' : 'My clients'} value={L.length} sub={isOwner ? 'across all hostels' : 'assigned to you'} />
      <Kpi i={3} icon="coach" color="#2f6bff" label={isOwner ? 'Trainers' : 'Block trainers'} value={isOwner ? trainers.length : hostel(session.hostel).trainers.length} sub={isOwner ? 'in 7 hostel gyms' : `in the MH-${session.hostel} gym`} />
      <Kpi i={4} icon="cam" color="#f59f00" label="Meals logged today" value={td.length} sub="last 7 days"><Sparkline values={perDay} color="#f59f00" /></Kpi>
      <Kpi i={5} icon="check" color="#12a87a" label="Overall compliance" value={compliance(logs)} suffix="%" sub="of logged meals eaten" />
      {isOwner
        ? <Box i={6} span="s7" title="Clients per hostel" aside="all blocks"><VBars bars={HOSTELS.map((i) => ({ label: 'MH-' + i, value: L.filter((c) => c.hostel === i).length, color: hostelColor(i) }))} /></Box>
        : <Box i={6} span="s7" title="Meals logged this week" aside="your clients"><VBars bars={perDay.map((v, i) => ({ label: DAYS[(new Date(d7[i]).getDay() + 6) % 7], value: v, color: i === 6 ? 'var(--pri)' : '#2f6bff' }))} /></Box>}
      <Box i={7} span="s5" title="Goals mix" aside="by client goal">{L.length ? <Donut parts={goals} /> : <Empty>No clients yet.</Empty>}</Box>
      {isOwner
        ? <Box i={8} span="s6" title="Trainer load" aside="clients per trainer">{load.map(([t, n]) => <div className="lr" key={t.hostel + t.name}><Avatar person={t} size="sm" /><div><b>{t.name}</b><span>MH-{t.hostel} · {t.spec}</span></div><div className="ldb"><i style={{ width: `${(n / loadMax) * 100}%` }} /></div><em>{n}</em></div>)}</Box>
        : <Box i={8} span="s6" title="Today by client" aside="meals logged / 5">{L.length ? L.map((c) => { const n = progress.filter((p) => p.client === c.id && p.date === today()).length; return <div className="lr" key={c.id} style={{ cursor: 'pointer' }} onClick={() => nav('/app/clients/' + c.id)}><Avatar person={c} size="sm" /><div><b>{c.name}</b><span>{GOALS[c.goal]}</span></div><div className="ldb"><i style={{ width: `${(n / 5) * 100}%` }} /></div><em>{n}/5</em></div>; }) : <Empty>No clients assigned yet.</Empty>}</Box>}
      <Box i={9} span="s6" title="Recent activity" aside="food logs">
        {recent.length ? recent.map((p) => <div className="lr" key={p.id}><Avatar person={clients[p.client]} size="sm" /><div><b>{clients[p.client]?.name || 'Client'}</b><span>{p.meal} · {p.date}{p.note ? ' · ' + p.note : ''}</span></div><em className={p.ate ? 'ok3' : 'no3'}>{p.ate ? 'Eaten' : 'Skipped'}</em></div>) : <Empty icon="cam">No food logs yet.</Empty>}
      </Box>
    </div></Page>
  );
}
