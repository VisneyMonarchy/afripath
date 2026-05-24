import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../api/axios';

export default function ManageMentorship() {
  const [mentors, setMentors] = useState([]);
  const [mentees, setMentees] = useState([]);
  const [tab, setTab] = useState('mentors');

  const load = () => {
    api.get('/mentorship/mentors').then(r => setMentors(r.data)).catch(() => {});
    api.get('/mentorship/mentees').then(r => setMentees(r.data)).catch(() => {});
  };
  useEffect(() => { load(); }, []);

  const updateStatus = async (type, id, status) => {
    await api.patch(`/mentorship/${type}/${id}/status`, { status });
    toast.success('Status updated'); load();
  };

  const STATUS_COLORS = { pending:'tag-yellow', active:'tag-green', matched:'tag-green', inactive:'tag-gray', closed:'tag-gray' };

  const MentorTable = () => (
    <table>
      <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Expertise</th><th>Availability</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>
        {mentors.map(m => (
          <tr key={m.id}>
            <td><strong>{m.first_name} {m.last_name}</strong></td>
            <td style={{ fontSize:'.82rem', color:'var(--text-light)' }}>{m.email}</td>
            <td style={{ fontSize:'.82rem' }}>{m.role}</td>
            <td style={{ fontSize:'.82rem' }}>{m.expertise}</td>
            <td style={{ fontSize:'.82rem' }}>{m.availability}</td>
            <td><span className={`tag ${STATUS_COLORS[m.status]||'tag-gray'}`}>{m.status}</span></td>
            <td>
              <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
                {m.status !== 'active' && <button className="btn-sm btn-sm-success" onClick={() => updateStatus('mentors', m.id, 'active')}>Activate</button>}
                {m.status !== 'inactive' && <button className="btn-sm btn-sm-outline" onClick={() => updateStatus('mentors', m.id, 'inactive')}>Deactivate</button>}
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  const MenteeTable = () => (
    <table>
      <thead><tr><th>Name</th><th>Email</th><th>Country</th><th>Guidance Area</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>
        {mentees.map(m => (
          <tr key={m.id}>
            <td><strong>{m.first_name} {m.last_name}</strong></td>
            <td style={{ fontSize:'.82rem', color:'var(--text-light)' }}>{m.email}</td>
            <td style={{ fontSize:'.82rem' }}>{m.country}</td>
            <td style={{ fontSize:'.82rem' }}>{m.guidance_area}</td>
            <td><span className={`tag ${STATUS_COLORS[m.status]||'tag-gray'}`}>{m.status}</span></td>
            <td>
              <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
                {m.status !== 'matched' && <button className="btn-sm btn-sm-success" onClick={() => updateStatus('mentees', m.id, 'matched')}>Mark Matched</button>}
                {m.status !== 'closed' && <button className="btn-sm btn-sm-outline" onClick={() => updateStatus('mentees', m.id, 'closed')}>Close</button>}
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  return (
    <div>
      <div className="page-header">
        <h1>Mentorship Applications</h1>
        <p>Review and manage mentor and mentee sign-ups.</p>
      </div>
      <div className="table-card">
        <div className="table-toolbar">
          <div style={{ display:'flex', gap:8 }}>
            <button className={`btn-sm ${tab==='mentors'?'btn-sm-primary':'btn-sm-outline'}`} onClick={() => setTab('mentors')}>Mentors ({mentors.length})</button>
            <button className={`btn-sm ${tab==='mentees'?'btn-sm-primary':'btn-sm-outline'}`} onClick={() => setTab('mentees')}>Mentees ({mentees.length})</button>
          </div>
        </div>
        <div style={{ overflowX:'auto' }}>
          {tab === 'mentors'
            ? (mentors.length === 0 ? <div className="empty-state">No mentor applications yet.</div> : <MentorTable />)
            : (mentees.length === 0 ? <div className="empty-state">No mentee applications yet.</div> : <MenteeTable />)
          }
        </div>
      </div>
    </div>
  );
}
