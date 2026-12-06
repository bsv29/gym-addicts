import { Link } from 'react-router-dom';
import { Wordmark } from '../brand/Logo';
export default function Footer() {
  return (
    <footer className="band">
      <div><Wordmark /><p style={{ margin: '10px 0 0' }}>Gym, trainer and diet information for VIT-AP men's hostels.</p></div>
      <div><b>Explore</b><Link to="/" state={{ scrollTo: 'about' }}>About</Link><Link to="/" state={{ scrollTo: 'gyms' }}>Gyms</Link><Link to="/" state={{ scrollTo: 'trainers' }}>Trainers</Link></div>
      <div><b>Account</b><Link to="/login">Login</Link></div>
      <div><b>Contact</b>Hostel gym office, at your hostel's gym desk.</div>
    </footer>
  );
}
