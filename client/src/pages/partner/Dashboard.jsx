import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiBriefcase, FiCheck, FiClock, FiX } from 'react-icons/fi';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';

export default function PartnerDashboard() {
  const { user } = useAuth();
  const [opps, setOpps] = useState([]);

  useEffect(() => {
    api.get('/opportunities').then(r => setOpps(r.data)).catch(() => {});
  }, []);

  const approved = opps.filter(o => o.status === 'approved').length;
  const pending = opps.filter(o => o.status === 'pending').length;
  const rejected = opps.filter(o => o.status === 'rejected').length;

  return (
    <div>
      <div className="page-header">
        <h1>Welcome, {user?.name?.split(' ')[0]}</h1>
        <p>{user?.organization} — Partner Portal</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon"><FiBriefcase /></div>
          <div className="stat-num">{opps.length}</div>
          <div className="stat-label">Total Submitted</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ color:'#2e7d32' }}><FiCheck /></div>
          <div className="stat-num">{approved}</div>
          <div className="stat-label">Live on Site</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ color:'#f57f17' }}><FiClock /></div>
          <div className="stat-num">{pending}</div>
          <div className="stat-label">Awaiting Review</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ color:'#c62828' }}><FiX /></div>
          <div className="stat-num">{rejected}</div>
          <div className="stat-label">Not Approved</div>
        </div>
      </div>

      <div className="table-card" style={{ padding:32 }}>
        <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:'1.4rem', color:'var(--deep)', marginBottom:16 }}>Get Started</h2>
        <p style={{ color:'var(--text-mid)', marginBottom:20, fontSize:'.9rem' }}>
          Post scholarship opportunities, programmes, or events to reach thousands of African students on the AfriPath platform. Each submission is reviewed by our admin team before going live.
        </p>
        <Link to="/partner/opportunities" className="btn-sm btn-sm-primary" style={{ textDecoration:'none' }}>Post an Opportunity →</Link>
      </div>
    </div>
  );
}
