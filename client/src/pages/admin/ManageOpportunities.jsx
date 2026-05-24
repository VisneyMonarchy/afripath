import { useEffect, useState } from 'react';
import { FiCheck, FiX, FiTrash2 } from 'react-icons/fi';
import toast from 'react-hot-toast';
import api from '../../api/axios';

export default function ManageOpportunities() {
  const [items, setItems] = useState([]);

  const load = () => api.get('/opportunities').then(r => setItems(r.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const setStatus = async (id, status) => {
    await api.patch(`/opportunities/${id}/status`, { status });
    toast.success(`Opportunity ${status}`); load();
  };
  const del = async (id) => {
    if (!window.confirm('Delete this opportunity?')) return;
    await api.delete(`/opportunities/${id}`); toast.success('Deleted'); load();
  };

  const STATUS_COLOR = { pending:'tag-yellow', approved:'tag-green', rejected:'tag-red' };

  return (
    <div>
      <div className="page-header">
        <h1>Partner Opportunities</h1>
        <p>Review and approve or reject opportunities submitted by partners.</p>
      </div>
      <div className="table-card">
        <div className="table-toolbar">
          <h2>All Opportunities ({items.length})</h2>
        </div>
        {items.length === 0 ? <div className="empty-state">No opportunities submitted yet.</div> : (
          <div style={{ overflowX:'auto' }}>
            <table>
              <thead><tr><th>Title</th><th>Partner</th><th>Type</th><th>Deadline</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {items.map(item => (
                  <tr key={item.id}>
                    <td><strong>{item.title}</strong><div style={{ fontSize:'.78rem', color:'var(--text-light)', marginTop:2 }}>{item.organization}</div></td>
                    <td style={{ fontSize:'.82rem' }}>{item.author?.name || '—'}</td>
                    <td><span className="tag tag-blue" style={{ textTransform:'capitalize' }}>{item.type}</span></td>
                    <td style={{ fontSize:'.82rem' }}>{item.deadline || '—'}</td>
                    <td><span className={`tag ${STATUS_COLOR[item.status]||'tag-gray'}`}>{item.status}</span></td>
                    <td>
                      <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
                        {item.status !== 'approved' && <button className="btn-sm btn-sm-success" onClick={() => setStatus(item.id, 'approved')}><FiCheck /> Approve</button>}
                        {item.status !== 'rejected' && <button className="btn-sm btn-sm-outline" onClick={() => setStatus(item.id, 'rejected')}><FiX /> Reject</button>}
                        <button className="btn-sm btn-sm-danger" onClick={() => del(item.id)}><FiTrash2 /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
