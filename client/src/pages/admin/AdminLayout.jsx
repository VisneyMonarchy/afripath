import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  FiGrid, FiAward, FiBookOpen, FiUsers, FiUserCheck,
  FiMail, FiBriefcase, FiLogOut, FiExternalLink,
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import './Portal.css';

const NAV = [
  { to: '/admin',              icon: <FiGrid />,      label: 'Dashboard',     end: true },
  { to: '/admin/scholarships', icon: <FiAward />,     label: 'Scholarships'  },
  { to: '/admin/universities', icon: <FiBookOpen />,  label: 'Universities'  },
  { to: '/admin/opportunities',icon: <FiBriefcase />, label: 'Opportunities' },
  { to: '/admin/partners',     icon: <FiUsers />,     label: 'Partners'      },
  { to: '/admin/mentorship',   icon: <FiUserCheck />, label: 'Mentorship'    },
  { to: '/admin/newsletter',   icon: <FiMail />,      label: 'Newsletter'    },
];

function useBreadcrumb() {
  const { pathname } = useLocation();
  const match = NAV.find(n => n.end ? pathname === n.to : pathname.startsWith(n.to));
  return match ? match.label : 'Admin';
}

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const section = useBreadcrumb();

  const handleLogout = () => {
    logout();
    toast.success('Signed out');
    navigate('/');
  };

  const initial = user?.name?.[0]?.toUpperCase() ?? 'A';

  return (
    <div className="portal-shell">

      {/* ── Sidebar ──────────────────────────────────────────── */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="sidebar-logo">Afri<span>Path</span></div>
          <div className="sidebar-role">Admin Panel</div>
        </div>

        <nav className="sidebar-nav">
          {NAV.map(({ to, icon, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `snav-item${isActive ? ' active' : ''}`}
            >
              {icon} {label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <a href="/" target="_blank" rel="noreferrer" className="snav-item snav-viewsite">
            <FiExternalLink /> View Site
          </a>
          <button className="snav-item snav-logout" onClick={handleLogout}>
            <FiLogOut /> Sign Out
          </button>
          <div className="sidebar-user">
            <div className="sidebar-user-avatar">{initial}</div>
            <div className="sidebar-user-name">{user?.name}</div>
          </div>
        </div>
      </aside>

      {/* ── Main ─────────────────────────────────────────────── */}
      <main className="portal-main">
        <div className="portal-topbar">
          <span className="portal-topbar-breadcrumb">
            Admin Panel &rsaquo; <span>{section}</span>
          </span>
        </div>
        <div className="portal-content">
          <Outlet />
        </div>
      </main>

    </div>
  );
}
