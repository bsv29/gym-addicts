import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Page } from '../../components/layout/AppLayout';
import { useScopedClients } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { HOSTELS, hostelColor } from '../../data/constants';
import { Box, ClientTable, GymCard } from '../../components/common/AppBits';
import Avatar from '../../components/common/Avatar';
import Empty from '../../components/common/Empty';
import Icon from '../../components/common/Icon';

export default function Blocks() {
  const [sel, setSel] = useState(1);
  const { hostel, clients } = useData();
  const L = useScopedClients(), nav = useNavigate();
  const h = hostel(sel), inBlock = L.filter((c) => c.hostel === sel);
  return (
    <Page anim="blocks">
      <div className="rk" role="tablist" aria-label="Hostel blocks">
        {HOSTELS.map((i) => (
          <button key={i} className={i === sel ? 'on' : ''} style={{ background: hostelColor(i), '--i': i }} role="tab" aria-selected={i === sel} onClick={() => setSel(i)}>
            <b>MH-{i}</b><small>{L.filter((c) => c.hostel === i).length} clients</small>
          </button>
        ))}
      </div>
      <div className="bento" key={sel}>
        <GymCard i={sel} h={h} span="s7" onEdit={() => nav('/app/gym-editor?hostel=' + sel)} />
        <Box i={1} span="s5" title="Trainers" aside={String(h.trainers.length)}>
          {h.trainers.length ? h.trainers.map((t) => <div className="lr" key={t.name}><Avatar person={t} size="sm" /><div><b>{t.name}</b><span>{t.spec} · {t.time}</span></div><em>{Object.values(clients).filter((c) => c.trainer === t.name && c.hostel === sel).length} clients</em></div>) : <Empty icon="coach">No trainers yet.</Empty>}
        </Box>
        <Box i={2} title={`Clients in MH-${sel}`} aside={<button className="b2" onClick={() => nav('/app/new-client')}><Icon name="plus" />Add client</button>}>
          {inBlock.length ? <ClientTable list={inBlock} /> : <Empty>No clients in this block yet.</Empty>}
        </Box>
      </div>
    </Page>
  );
}
