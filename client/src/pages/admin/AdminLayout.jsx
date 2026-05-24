import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  FiGrid, FiAward, FiBookOpen, FiUsers, FiUserCheck,
  FiMail, FiBriefcase, FiLogOut, FiExternalLink,
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import './Portal.css';

const NAV = [
  { to: '/admin', icon: <FiGrid />, label: 'Dashboard', end: true },
  { to: '/admin/scholarships', icon: <FiAward />, label: 'Scholarships' },
  { to: '/admin/universities', icon: <FiBookOpen />, label: 'Universities' },
  { to: '/admin/opportunities', icon: <FiBriefcase />, label: 'Opportunities' },
  { to: '/admin/partners', icon: <FiUsers />, label: 'Partners' },
  { to: '/admin/mentorship', icon: <FiUserCheck />, label: 'Mentorship' },
  { to: '/admin/newsletter', icon: <FiMail />, label: 'Newsletter' },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Signed out');
    navigate('/');
  };

  return (
    <div className="portal-shell">
      <aside className="sidebar">
        <div className="sidebar-logo">Afri<span>Path</span></div>
        <div className="sidebar-role">Admin Panel</div>
        <nav className="sidebar-nav">
          {NAV.map(({ to, icon, label, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => `snav-item${isActive ? ' active' : ''}`}>
              {icon} {label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <a href="/" target="_blank" rel="noreferrer" className="snav-item">
            <FiExternalLink /> View Site
          </a>
          <button className="snav-item snav-logout" onClick={handleLogout}>
            <FiLogOut /> Sign Out
          </button>
          <div className="sidebar-user">{user?.name}</div>
        </div>
      </aside>
      <main className="portal-main">
        <Outlet />
      </main>
    </div>
  );
}
