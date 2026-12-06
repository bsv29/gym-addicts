import { TRAINING_TYPES } from '../../data/constants';
const ITEMS = [...TRAINING_TYPES, 'MH-1 to MH-7', 'Trainers', 'Diet plans'];
export default function Ticker() {
  return (
    <div className="tick" aria-hidden="true">
      <div>{[0, 1].flatMap((k) => ITEMS.map((x) => <span key={k + x}>{x}<i>●</i></span>))}</div>
    </div>
  );
}
