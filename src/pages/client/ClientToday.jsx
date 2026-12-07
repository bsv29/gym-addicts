import { useNavigate } from 'react-router-dom';
import { Page } from '../../components/layout/AppLayout';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { DAYS, GOALS, MEALS } from '../../data/constants';
import { greeting, today, weekdayIndex } from '../../utils/date';
import { bmiLabel, bmiPosition, bmiText, bmiValue, splitLines } from '../../utils/fitness';
import { useStreak } from '../../hooks/useStreak';
import { Box, MealRow } from '../../components/common/AppBits';
import Icon from '../../components/common/Icon';
import Avatar from '../../components/common/Avatar';
import Empty from '../../components/common/Empty';
import CountUp from '../../components/common/CountUp';

export default function ClientToday() {
  const { me: c } = useAuth();
  const { progress, hostel } = useData();
  const nav = useNavigate();
  const wd = weekdayIndex(), day = splitLines(c.routine)[wd] || [DAYS[wd], 'Rest'];
  const tr = hostel(c.hostel).trainers.find((t) => t.name === c.trainer);
  const tl = progress.filter((p) => p.client === c.id && p.date === today());
  const done = MEALS.filter((m) => tl.some((p) => p.meal === m && p.ate)).length;
  const streak = useStreak(c.id), b = bmiValue(c);
  return (
    <Page anim="overview"><div className="bento">
      <section className="bx hero2 s8" style={{ '--i': 0 }}>
        <div>
          <p className="ey">{DAYS[wd]} · today's session</p><h1>{day[1]}</h1>
          <p>{greeting()}, {c.name.split(' ')[0]}. {c.trainer ? c.trainer + ' planned this for you.' : ''} You've logged {tl.length} of 5 meals today.</p>
          <div className="qa">
            <button className="b2 p" onClick={() => nav('/app/progress')}><Icon name="cam" />Log a meal</button>
            <button className="b2" onClick={() => nav('/app/workout')}><Icon name="dumb" />Full week</button>
            <button className="b2" onClick={() => nav('/app/diet')}><Icon name="food" />Diet plan</button>
          </div>
        </div>
        <svg className="orb" viewBox="0 0 200 200" aria-hidden="true">
          <circle cx="100" cy="100" r="88" fill="none" stroke="#ffffff14" strokeDasharray="3 7" /><g className="o1"><circle cx="188" cy="100" r="9" fill="#2fd6a6" /></g>
          <circle cx="100" cy="100" r="44" fill="none" stroke="#ffffff1c" strokeWidth="10" />
          <circle cx="100" cy="100" r="44" fill="none" stroke="#5d63f5" strokeWidth="10" strokeLinecap="round" strokeDasharray="276" strokeDashoffset={276 - (276 * done) / 5} transform="rotate(-90 100 100)" style={{ transition: 'stroke-dashoffset 1s' }} />
          <text x="100" y="98" textAnchor="middle" fontFamily="Inter" fontWeight="700" fontSize="30" fill="#fff">{done}/5</text>
          <text x="100" y="118" textAnchor="middle" fontFamily="Inter" fontSize="11" fill="#b9bfca">meals eaten</text>
        </svg>
      </section>
      <Box i={1} span="s4" title="Streak" aside="days with a food log">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span className="streak-ic"><Icon name="fire" /></span>
          <div><div className="kv2" style={{ fontSize: 40, margin: 0 }}><CountUp value={streak} /></div><div className="small muted">day streak</div></div>
        </div>
        <div className="stat4" style={{ marginTop: 16 }}><div><span>Goal</span><b>{GOALS[c.goal]}</b></div><div><span>Batch</span><b>{c.timings || '—'}</b></div></div>
      </Box>
      <Box i={2} span="s5" title="Today's meals" aside={`${done} of 5 eaten`}>
        <div className="meals">{MEALS.map((m, i) => { const lg = tl.find((p) => p.meal === m); return <MealRow key={m} i={i} label={m} text={lg ? (lg.ate ? 'Eaten' : 'Skipped') : 'Not logged yet'} done={lg?.ate} compact />; })}</div>
      </Box>
      <Box i={3} span="s4" title="Body" aside={`BMI ${bmiText(c)} · ${bmiLabel(b)}`}>
        <div className="stat4"><div><span>Weight</span><b>{c.weight || '—'} kg</b></div><div><span>Height</span><b>{c.height || '—'} cm</b></div><div><span>Age</span><b>{c.age || '—'}</b></div></div>
        <div className="gauge" style={{ marginTop: 14 }}><div className="gb"><span className="gm" style={{ left: bmiPosition(b) + '%' }} /></div><div className="gl"><span>15</span><span>18.5</span><span>25</span><span>30</span><span>35</span></div></div>
      </Box>
      <Box i={4} span="s3" title="Your trainer">
        {c.trainer ? <div style={{ textAlign: 'center' }}>
          <Avatar person={tr || { name: c.trainer }} style={{ width: 70, height: 70, fontSize: 28, margin: '0 auto 10px', borderRadius: 20 }} />
          <b style={{ display: 'block' }}>{c.trainer}</b><span className="small muted">{tr ? `${tr.spec} · ${tr.time}` : 'MH-' + c.hostel}</span>
          <div style={{ marginTop: 12 }}><button className="b2" onClick={() => nav('/app/trainer')}>View profile</button></div>
        </div> : <Empty icon="coach">No trainer yet.</Empty>}
      </Box>
    </div></Page>
  );
}
