import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiAward, FiBookOpen, FiUserCheck, FiUsers, FiMail, FiBriefcase, FiAlertCircle } from 'react-icons/fi';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import './Portal.css';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get('/admin/stats').then((r) => setStats(r.data)).catch(() => {});
  }, []);

  const CARDS = stats ? [
    { icon: <FiAward />, num: stats.scholarships, label: 'Active Scholarships', to: '/admin/scholarships' },
    { icon: <FiBookOpen />, num: stats.universities, label: 'Universities', to: '/admin/universities' },
    { icon: <FiUserCheck />, num: stats.mentors, label: 'Mentor Applications', to: '/admin/mentorship' },
    { icon: <FiUsers />, num: stats.mentees, label: 'Mentee Applications', to: '/admin/mentorship' },
    { icon: <FiMail />, num: stats.subscribers, label: 'Newsletter Subscribers', to: '/admin/newsletter' },
    { icon: <FiUsers />, num: stats.partners, label: 'Partner Accounts', to: '/admin/partners' },
    { icon: <FiBriefcase />, num: stats.pendingOpportunities, label: 'Pending Opportunities', to: '/admin/opportunities', alert: stats.pendingOpportunities > 0 },
  ] : [];

  return (
    <div>
      <div className="page-header">
        <h1>Welcome back, {user?.name?.split(' ')[0]}</h1>
        <p>Here's what's happening on AfriPath today.</p>
      </div>

      <div className="stats-grid">
        {CARDS.map(({ icon, num, label, to, alert }) => (
          <Link to={to} style={{ textDecoration:'none' }} key={label}>
            <div className="stat-card" style={{ position:'relative' }}>
              {alert && <FiAlertCircle style={{ position:'absolute', top:16, right:16, color:'#e05c3a', fontSize:'1rem' }} />}
              <div className="stat-icon">{icon}</div>
              <div className="stat-num">{num ?? '—'}</div>
              <div className="stat-label">{label}</div>
            </div>
          </Link>
        ))}
      </div>

      <div className="table-card" style={{ padding: '32px' }}>
        <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:'1.4rem', color:'var(--deep)', marginBottom:16 }}>Quick Actions</h2>
        <div style={{ display:'flex', gap:12, flexWrap:'wrap' }}>
          <Link to="/admin/scholarships" className="btn-sm btn-sm-primary">+ Add Scholarship</Link>
          <Link to="/admin/universities" className="btn-sm btn-sm-gold">+ Add University</Link>
          <Link to="/admin/partners" className="btn-sm btn-sm-outline">Manage Partners</Link>
          <Link to="/admin/opportunities" className="btn-sm btn-sm-outline">Review Opportunities</Link>
        </div>
      </div>
    </div>
  );
}
