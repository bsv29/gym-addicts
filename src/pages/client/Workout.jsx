import { Page } from '../../components/layout/AppLayout';
import { useAuth } from '../../context/AuthContext';
import { splitLines } from '../../utils/fitness';
import { weekdayIndex } from '../../utils/date';
import { Box } from '../../components/common/AppBits';
import Empty from '../../components/common/Empty';

export default function Workout() {
  const { me: c } = useAuth();
  const days = splitLines(c.routine), wd = weekdayIndex();
  return (
    <Page anim="workout">
      <Box title="This week" aside={`set by ${c.trainer || 'your trainer'}`}>
        {days.length ? <div className="days">{days.map(([k, v], i) => (
          <div key={i} className={'day' + (i === wd ? ' td' : '')} style={{ '--i': i }}>
            <b>{k}{i === wd ? ' · today' : ''}</b><p>{v}</p>{/rest/i.test(v) && <span className="rest pill">Recovery</span>}
          </div>))}</div> : <Empty icon="dumb">Your trainer has not set a plan yet.</Empty>}
      </Box>
    </Page>
  );
}
