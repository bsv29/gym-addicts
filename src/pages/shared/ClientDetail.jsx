import { useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { Page } from '../../components/layout/AppLayout';
import { useScopedClients } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { useStreak } from '../../hooks/useStreak';
import { GOALS, GOAL_COLORS, hostelColor } from '../../data/constants';
import { bmiLabel, bmiText, bmiValue, budgetTier, compliance, splitLines } from '../../utils/fitness';
import { weekdayIndex } from '../../utils/date';
import { Box, MealRow, Polaroid } from '../../components/common/AppBits';
import Avatar from '../../components/common/Avatar';
import Empty from '../../components/common/Empty';
import Icon from '../../components/common/Icon';
import Pill from '../../components/common/Pill';

export default function ClientDetail() {
  const { id } = useParams();
  const c = useScopedClients().find((x) => x.id === id);
  const { progress, hostel, deleteClient } = useData();
  const toast = useToast(), nav = useNavigate();
  const [sure, setSure] = useState(false);
  const streak = useStreak(id);
  if (!c) return <Navigate to="/app/clients" replace />;
  const tr = hostel(c.hostel).trainers.find((t) => t.name === c.trainer);
  const logs = progress.filter((p) => p.client === c.id).sort((a, b) => b.at - a.at), wd = weekdayIndex();
  const del = () => { if (!sure) return setSure(true); deleteClient(c.id); toast('Client deleted'); nav('/app/clients'); };
  return (
    <Page anim="detail">
      <div style={{ marginBottom: 14 }}><button className="b2 g" onClick={() => nav('/app/clients')}><Icon name="back" />All clients</button></div>
      <section className="bx ban">
        <Avatar person={c} />
        <div><h1>{c.name}</h1>
          <div className="chips2" style={{ marginTop: 8 }}><Pill color={hostelColor(c.hostel)}>MH-{c.hostel}</Pill><Pill color={GOAL_COLORS[c.goal]}>{GOALS[c.goal]}</Pill><Pill>{c.timings || '—'}</Pill><Pill>@{c.username}</Pill></div>
        </div>
        <div className="acts">
          <button className="b2 p" onClick={() => nav(`/app/clients/${c.id}/edit`)}><Icon name="edit" />Edit profile &amp; plans</button>
          {c.id !== 'demo' && <button className="b2" onClick={del}><Icon name="trash" />{sure ? 'Tap again to delete' : 'Delete'}</button>}
        </div>
      </section>
      <div className="bento" style={{ marginTop: 16 }}>
        <Box i={0} span="s8" title="Profile" aside={`BMI ${bmiText(c)} · ${bmiLabel(bmiValue(c))}`}>
          <div className="stat4"><div><span>Age</span><b>{c.age || '—'}</b></div><div><span>Weight</span><b>{c.weight || '—'} kg</b></div><div><span>Height</span><b>{c.height || '—'} cm</b></div><div><span>Budget</span><b>₹{c.budget}/mo</b></div><div><span>Food logs</span><b>{logs.length}</b></div><div><span>Streak</span><b>{streak} days</b></div></div>
        </Box>
        <Box i={1} span="s4" title="Trainer">
          {c.trainer ? <><div className="lr"><Avatar person={tr || { name: c.trainer }} size="sm" /><div><b>{c.trainer}</b><span>{tr ? `${tr.spec} · ${tr.time}` : ''}</span></div></div><p className="small muted" style={{ margin: '6px 0 0' }}>{tr?.contact}</p></> : <Empty icon="coach">No trainer assigned.</Empty>}
        </Box>
        <Box i={2} span="s5" title="Diet plan" aside={c.dietMode === 'hostel' ? 'Hostel mess based' : 'Budget based · ' + budgetTier(c.budget)}>
          <div className="meals">{splitLines(c.diet).map(([k, v], i) => <MealRow key={i} i={i} label={k} text={v} compact />)}</div>
        </Box>
        <Box i={3} span="s7" title="Workout plan" aside="day-wise">
          <div className="days">{splitLines(c.routine).map(([k, v], i) => <div key={i} className={'day' + (i === wd ? ' td' : '')} style={{ '--i': i, minHeight: 96 }}><b>{k}{i === wd ? ' · today' : ''}</b><p>{v}</p></div>)}</div>
        </Box>
        <Box i={4} title="Food progress" aside={`${logs.length} logs · ${logs.length ? compliance(logs) + '% eaten' : '—'}`}>
          {logs.length ? <div className="pols">{logs.map((p, i) => <Polaroid key={p.id} p={p} i={i} />)}</div> : <Empty icon="cam">No meals logged yet.</Empty>}
        </Box>
      </div>
    </Page>
  );
}
