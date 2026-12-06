import { Page } from '../../components/layout/AppLayout';
import { useData } from '../../context/DataContext';
import { TrainerCard } from '../../components/common/AppBits';

export default function Trainers() {
  const { trainers, clients, progress } = useData();
  return (
    <Page anim="trainers">
      <div className="tcs">
        {trainers.map((t, i) => {
          const mine = Object.values(clients).filter((c) => c.trainer === t.name && c.hostel === t.hostel), ids = mine.map((c) => c.id);
          return (
            <TrainerCard key={t.hostel + t.name} t={t} hostel={t.hostel} i={i}>
              <div className="st"><div><b>{mine.length}</b><span>clients</span></div><div><b>{progress.filter((p) => ids.includes(p.client)).length}</b><span>food logs</span></div><div><b>{t.username ? 'Yes' : 'No'}</b><span>login set</span></div></div>
            </TrainerCard>
          );
        })}
      </div>
      <p className="small muted" style={{ marginTop: 14 }}>Add trainers and set their login in the Gym editor, under each hostel's trainers.</p>
    </Page>
  );
}
