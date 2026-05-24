import { useEffect, useState } from 'react';
import { FiPlus, FiCheck, FiX, FiTrash2 } from 'react-icons/fi';
import toast from 'react-hot-toast';
import api from '../../api/axios';

const EMPTY = { name:'', email:'', password:'', organization:'', website:'', bio:'' };

export default function ManagePartners() {
  const [partners, setPartners] = useState([]);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(EMPTY);

  const load = () => api.get('/admin/partners').then(r => setPartners(r.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const toggle = async (id, current) => {
    await api.patch(`/admin/partners/${id}/approve`, { is_approved: !current });
    toast.success(current ? 'Partner suspended' : 'Partner approved');
    load();
  };
  const del = async (id) => {
    if (!window.confirm('Delete this partner account?')) return;
    await api.delete(`/admin/partners/${id}`);
    toast.success('Deleted'); load();
  };
  const create = async () => {
    try {
      await api.post('/admin/partners', form);
      toast.success('Partner account created'); setModal(false); load();
    } catch (err) { toast.error(err.response?.data?.message || 'Error'); }
  };
  const upd = k => e => setForm({ ...form, [k]: e.target.value });

  return (
    <div>
      <div className="page-header">
        <h1>Partner Accounts</h1>
        <p>Approve or manage organisations posting opportunities on AfriPath.</p>
      </div>
      <div className="table-card">
        <div className="table-toolbar">
          <h2>Partners ({partners.length})</h2>
          <button className="btn-sm btn-sm-primary" onClick={() => { setForm(EMPTY); setModal(true); }}>
            <FiPlus /> Create Partner Account
          </button>
        </div>
        {partners.length === 0 ? <div className="empty-state">No partner accounts yet.</div> : (
          <div style={{ overflowX:'auto' }}>
            <table>
              <thead><tr><th>Name</th><th>Organisation</th><th>Email</th><th>Status</th><th>Registered</th><th>Actions</th></tr></thead>
              <tbody>
                {partners.map(p => (
                  <tr key={p.id}>
                    <td><strong>{p.name}</strong></td>
                    <td>{p.organization}</td>
                    <td style={{ fontSize:'.82rem', color:'var(--text-light)' }}>{p.email}</td>
                    <td><span className={`tag ${p.is_approved?'tag-green':'tag-yellow'}`}>{p.is_approved?'Approved':'Pending'}</span></td>
                    <td style={{ fontSize:'.8rem', color:'var(--text-light)' }}>{new Date(p.created_at).toLocaleDateString()}</td>
                    <td>
                      <div style={{ display:'flex', gap:6 }}>
                        <button
                          className={`btn-sm ${p.is_approved?'btn-sm-danger':'btn-sm-success'}`}
                          onClick={() => toggle(p.id, p.is_approved)}
                        >{p.is_approved ? <><FiX /> Suspend</> : <><FiCheck /> Approve</>}</button>
                        <button className="btn-sm btn-sm-danger" onClick={() => del(p.id)}><FiTrash2 /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modal && (
        <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && setModal(false)}>
          <div className="modal">
            <h2>Create Partner Account</h2>
            <div className="mform-row">
              <div className="mform-group"><label>Full Name</label><input value={form.name} onChange={upd('name')} /></div>
              <div className="mform-group"><label>Email</label><input type="email" value={form.email} onChange={upd('email')} /></div>
            </div>
            <div className="mform-group"><label>Password</label><input type="password" value={form.password} onChange={upd('password')} /></div>
            <div className="mform-group"><label>Organisation</label><input value={form.organization} onChange={upd('organization')} /></div>
            <div className="mform-group"><label>Website (optional)</label><input value={form.website} onChange={upd('website')} /></div>
            <div className="mform-group"><label>About (optional)</label><textarea value={form.bio} onChange={upd('bio')} /></div>
            <div className="modal-actions">
              <button className="btn-sm btn-sm-outline" onClick={() => setModal(false)}>Cancel</button>
              <button className="btn-sm btn-sm-primary" onClick={create}>Create Account</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
