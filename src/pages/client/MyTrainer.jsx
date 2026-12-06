import { Page } from '../../components/layout/AppLayout';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Box, TrainerCard } from '../../components/common/AppBits';
import Empty from '../../components/common/Empty';

export default function MyTrainer() {
  const { me: c } = useAuth();
  const { hostel } = useData();
  if (!c.trainer) return <Empty icon="coach">No trainer assigned yet.</Empty>;
  const h = hostel(c.hostel), t = h.trainers.find((x) => x.name === c.trainer) || { name: c.trainer, spec: '', time: '', about: '', contact: '' };
  return (
    <Page anim="trainer"><div className="bento">
      <TrainerCard t={t} hostel={c.hostel} span="s4" />
      <Box i={1} span="s8" title="How to reach your trainer">
        <dl className="fl">
          <div><dt>Contact</dt><dd>{t.contact || 'At the hostel gym desk'}</dd></div><div><dt>Batch</dt><dd>{t.time || '—'}</dd></div>
          <div><dt>Your batch</dt><dd>{c.timings || '—'}</dd></div><div><dt>Gym</dt><dd>MH-{c.hostel} · {h.gymName}</dd></div>
        </dl>
      </Box>
    </div></Page>
  );
}
