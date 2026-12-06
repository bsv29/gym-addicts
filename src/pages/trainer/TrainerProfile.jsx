import { Page } from '../../components/layout/AppLayout';
import { useAuth, useScopedClients } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Box, TrainerCard } from '../../components/common/AppBits';

export default function TrainerProfile() {
  const { session, me } = useAuth();
  const { progress } = useData();
  const L = useScopedClients(), ids = L.map((c) => c.id);
  return (
    <Page anim="profile"><div className="bento">
      <TrainerCard t={me} hostel={session.hostel} span="s4">
        <div className="st"><div><b>{L.length}</b><span>clients</span></div><div><b>{progress.filter((p) => ids.includes(p.client)).length}</b><span>food logs</span></div></div>
      </TrainerCard>
      <Box i={1} span="s8" title="Details">
        <dl className="fl">
          <div><dt>Speciality</dt><dd>{me.spec || '—'}</dd></div><div><dt>Batch</dt><dd>{me.time || '—'}</dd></div>
          <div><dt>Contact</dt><dd>{me.contact || '—'}</dd></div><div><dt>Hostel</dt><dd>MH-{session.hostel}</dd></div>
          <div><dt>Username</dt><dd>@{me.username}</dd></div><div><dt>Profile edits</dt><dd>Through the platform owner</dd></div>
        </dl>
      </Box>
    </div></Page>
  );
}
