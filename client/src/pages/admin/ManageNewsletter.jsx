import { useEffect, useState } from 'react';
import { FiTrash2, FiDownload } from 'react-icons/fi';
import toast from 'react-hot-toast';
import api from '../../api/axios';

export default function ManageNewsletter() {
  const [subs, setSubs] = useState([]);

  const load = () => api.get('/newsletter/subscribers').then(r => setSubs(r.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    if (!window.confirm('Unsubscribe this address?')) return;
    await api.delete(`/newsletter/subscribers/${id}`);
    toast.success('Unsubscribed'); load();
  };

  const exportCSV = () => {
    const csv = ['Email,Subscribed On', ...subs.map(s => `${s.email},${new Date(s.created_at).toLocaleDateString()}`)].join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type:'text/csv' }));
    a.download = 'afripath-subscribers.csv';
    a.click();
  };

  return (
    <div>
      <div className="page-header">
        <h1>Newsletter Subscribers</h1>
        <p>Manage your email subscriber list.</p>
      </div>
      <div className="table-card">
        <div className="table-toolbar">
          <h2>Active Subscribers ({subs.length})</h2>
          <button className="btn-sm btn-sm-outline" onClick={exportCSV}><FiDownload /> Export CSV</button>
        </div>
        {subs.length === 0 ? <div className="empty-state">No subscribers yet.</div> : (
          <div style={{ overflowX:'auto' }}>
            <table>
              <thead><tr><th>#</th><th>Email</th><th>Subscribed</th><th>Actions</th></tr></thead>
              <tbody>
                {subs.map((s, i) => (
                  <tr key={s.id}>
                    <td style={{ color:'var(--text-light)', fontSize:'.82rem' }}>{i + 1}</td>
                    <td>{s.email}</td>
                    <td style={{ fontSize:'.82rem', color:'var(--text-light)' }}>{new Date(s.created_at).toLocaleDateString()}</td>
                    <td><button className="btn-sm btn-sm-danger" onClick={() => remove(s.id)}><FiTrash2 /> Remove</button></td>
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
