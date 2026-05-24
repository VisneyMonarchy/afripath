import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { FiGrid, FiBriefcase, FiLogOut, FiExternalLink } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import '../admin/Portal.css';

const NAV = [
  { to: '/partner', icon: <FiGrid />, label: 'Dashboard', end: true },
  { to: '/partner/opportunities', icon: <FiBriefcase />, label: 'My Opportunities' },
];

export default function PartnerLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(); toast.success('Signed out'); navigate('/');
  };

  return (
    <div className="portal-shell">
      <aside className="sidebar">
        <div className="sidebar-logo">Afri<span>Path</span></div>
        <div className="sidebar-role">Partner Portal</div>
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
          <div className="sidebar-user">{user?.name}<br /><span style={{ opacity:.6, fontSize:'.72rem' }}>{user?.organization}</span></div>
        </div>
      </aside>
      <main className="portal-main">
        <Outlet />
      </main>
    </div>
  );
}
