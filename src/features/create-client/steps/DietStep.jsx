import Icon from '../../../components/common/Icon';
import { hostelColor } from '../../../data/constants';
import { budgetTier } from '../../../utils/fitness';

export default function DietStep({ w, set, regenerate }) {
  return (
    <>
      <h2>Diet plan</h2><p>Choose how the plan is built, then adjust any line.</p>
      <div className="opts">
        <button className={'opt' + (w.dietMode === 'budget' ? ' on' : '')} onClick={() => regenerate('budget')}><span className="oi" style={{ background: '#9b7bff' }}><Icon name="target" /></span><div><b>Based on budget</b><span>₹{w.budget}/month · {budgetTier(w.budget)} add-ons</span></div></button>
        <button className={'opt' + (w.dietMode === 'hostel' ? ' on' : '')} onClick={() => regenerate('hostel')}><span className="oi" style={{ background: hostelColor(w.hostel) }}><Icon name="home" /></span><div><b>Based on MH-{w.hostel} mess</b><span>Uses the hostel mess and its diet tips</span></div></button>
      </div>
      <div className="fld" style={{ marginTop: 18 }}><label htmlFor="wDiet">Plan (one meal per line, “Meal: food”)</label><textarea id="wDiet" rows="9" value={w.diet} onChange={(e) => set({ diet: e.target.value })} /></div>
      <button className="b2" style={{ marginTop: 10 }} onClick={() => regenerate(w.dietMode)}><Icon name="spark" />Regenerate</button>
    </>
  );
}
