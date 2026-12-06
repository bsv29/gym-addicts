import Icon from '../../../components/common/Icon';
import { GOALS, GOAL_COLORS, GOAL_TAGLINES } from '../../../data/constants';
import { budgetTier } from '../../../utils/fitness';

const GOAL_ICONS = { lose: 'fire', gain: 'dumb', fit: 'spark', strength: 'bolt', endurance: 'drop' };

export default function GoalStep({ w, set }) {
  return (
    <>
      <h2>Goal and food budget</h2><p>The goal shapes the workout plan; the budget shapes the diet.</p>
      <div className="opts">{Object.keys(GOALS).map((g) => (
        <button key={g} className={'opt' + (w.goal === g ? ' on' : '')} onClick={() => set({ goal: g, routineDays: w.goal === g ? w.routineDays : [] })}>
          <span className="oi" style={{ background: GOAL_COLORS[g] }}><Icon name={GOAL_ICONS[g]} /></span><div><b>{GOALS[g]}</b><span>{GOAL_TAGLINES[g]}</span></div>
        </button>))}</div>
      <div className="fld" style={{ marginTop: 22 }}><label htmlFor="wB">Monthly food add-on budget</label>
        <input className="rng" id="wB" type="range" min="500" max="6000" step="100" value={w.budget} onChange={(e) => set({ budget: +e.target.value })} />
        <div className="tier"><b>₹{w.budget}</b><span className="pill">{budgetTier(w.budget)} plan</span></div>
      </div>
    </>
  );
}
