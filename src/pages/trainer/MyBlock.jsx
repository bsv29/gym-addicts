import { Page } from '../../components/layout/AppLayout';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Box, GymCard } from '../../components/common/AppBits';
import Empty from '../../components/common/Empty';

/** Used by trainers (their block) and clients (their hostel gym). Only ever shows one hostel. */
export default function MyBlock() {
  const { session, me } = useAuth();
  const { hostel } = useData();
  const i = session.role === 'trainer' ? session.hostel : me.hostel, h = hostel(i);
  return (
    <Page anim="block"><div className="bento">
      <GymCard i={i} h={h} span="s8" />
      <Box i={1} span="s4" title={session.role === 'client' ? 'Rules to follow' : 'Requirements'}>
        {h.requirements.map((r, k) => <div className="lr" key={r}><span className="pill">{k + 1}</span><div>{r}</div></div>)}
      </Box>
      <Box i={2} span="s6" title="Equipment" aside={`${h.equipment.length} items`}><div className="chips2">{h.equipment.map((x) => <span className="pill" key={x}>{x}</span>)}</div></Box>
      <Box i={3} span="s6" title="Gym photos" aside={String(h.images.length)}>
        {h.images.length ? <div className="pols">{h.images.map((src, k) => <figure className="pol" key={k} style={{ '--r': '0deg' }}><img src={src} alt="" /></figure>)}</div> : <Empty icon="img">Photos coming soon. The platform owner uploads them.</Empty>}
      </Box>
    </div></Page>
  );
}
