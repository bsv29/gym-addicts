import { useNavigate } from 'react-router-dom';
import { Page } from '../../components/layout/AppLayout';
import { useAuth } from '../../context/AuthContext';
import { GOALS } from '../../data/constants';
import { budgetTier, splitLines } from '../../utils/fitness';
import { Box, MealRow } from '../../components/common/AppBits';
import Empty from '../../components/common/Empty';
import Icon from '../../components/common/Icon';

export default function Diet() {
  const { me: c } = useAuth();
  const nav = useNavigate(), lines = splitLines(c.diet);
  return (
    <Page anim="diet"><div className="bento">
      <Box span="s8" title="Your meals" aside={c.dietMode === 'hostel' ? `Built around the MH-${c.hostel} mess` : `Budget plan · ₹${c.budget}/month · ${budgetTier(c.budget)}`}>
        {lines.length ? <div className="meals">{lines.map(([k, v], i) => <MealRow key={i} i={i} label={k} text={v} />)}</div> : <Empty icon="food">No diet plan yet.</Empty>}
      </Box>
      <Box i={1} span="s4" title="Log as you eat">
        <p className="small muted" style={{ margin: '0 0 14px' }}>Snap each meal so {c.trainer || 'your trainer'} can see you're on track.</p>
        <button className="b2 p" style={{ width: '100%' }} onClick={() => nav('/app/progress')}><Icon name="cam" />Log a meal</button>
        <div className="stat4" style={{ marginTop: 16 }}><div><span>Goal</span><b>{GOALS[c.goal]}</b></div><div><span>Plan type</span><b>{c.dietMode === 'hostel' ? 'Hostel mess' : 'Budget'}</b></div></div>
      </Box>
    </div></Page>
  );
}
