import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PublicLayout from '../components/layout/PublicLayout';
import AppLayout from '../components/layout/AppLayout';
import Splash from '../components/brand/Splash';
import HomePage from '../pages/public/HomePage';
import LoginPage from '../pages/public/LoginPage';
import HostelsPage from '../pages/public/HostelsPage';
import Overview from '../pages/shared/Overview';
import Clients from '../pages/shared/Clients';
import ClientDetail from '../pages/shared/ClientDetail';
import Blocks from '../pages/owner/Blocks';
import Trainers from '../pages/owner/Trainers';
import GymEditor from '../pages/owner/GymEditor';
import Activity from '../pages/owner/Activity';
import MyBlock from '../pages/trainer/MyBlock';
import TrainerProfile from '../pages/trainer/TrainerProfile';
import Workout from '../pages/client/Workout';
import Diet from '../pages/client/Diet';
import Progress from '../pages/client/Progress';
import MyTrainer from '../pages/client/MyTrainer';
import CreateClient from '../features/create-client/CreateClient';

/** Renders children only for the listed roles; everyone else goes back to their overview. */
function Only({ roles, children }) {
  const { session } = useAuth();
  return roles.includes(session?.role) ? children : <Navigate to="/app" replace />;
}
function RequireLogin({ children }) {
  const { session } = useAuth();
  return session ? children : <Navigate to="/login" replace />;
}

const STAFF = ['owner', 'trainer'];

export default function App() {
  return (
    <>
      <Splash />
      <Routes>
        <Route path="login" element={<LoginPage />} />
        <Route element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="hostels/:id?" element={<RequireLogin><HostelsPage /></RequireLogin>} />
        </Route>
        <Route path="app" element={<AppLayout />}>
          <Route index element={<Overview />} />
          <Route path="clients" element={<Only roles={STAFF}><Clients /></Only>} />
          <Route path="clients/:id" element={<Only roles={STAFF}><ClientDetail /></Only>} />
          <Route path="clients/:id/edit" element={<Only roles={STAFF}><CreateClient /></Only>} />
          <Route path="new-client" element={<Only roles={STAFF}><CreateClient /></Only>} />
          <Route path="blocks" element={<Only roles={['owner']}><Blocks /></Only>} />
          <Route path="trainers" element={<Only roles={['owner']}><Trainers /></Only>} />
          <Route path="activity" element={<Only roles={['owner']}><Activity /></Only>} />
          <Route path="gym-editor" element={<Only roles={['owner']}><GymEditor /></Only>} />
          <Route path="hostels/:id?" element={<Only roles={['owner']}><HostelsPage base="/app/hostels" /></Only>} />
          <Route path="block" element={<Only roles={['trainer']}><MyBlock /></Only>} />
          <Route path="profile" element={<Only roles={['trainer']}><TrainerProfile /></Only>} />
          <Route path="workout" element={<Only roles={['client']}><Workout /></Only>} />
          <Route path="diet" element={<Only roles={['client']}><Diet /></Only>} />
          <Route path="progress" element={<Only roles={['client']}><Progress /></Only>} />
          <Route path="trainer" element={<Only roles={['client']}><MyTrainer /></Only>} />
          <Route path="gym" element={<Only roles={['client']}><MyBlock /></Only>} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
