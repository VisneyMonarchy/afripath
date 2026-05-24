import { useEffect, useState } from 'react';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
import toast from 'react-hot-toast';
import api from '../../api/axios';

const EMPTY = { title:'', organization:'', description:'', type:'scholarship', deadline:'', link:'', tags:'' };
const TYPES = ['scholarship','program','event','internship','other'];

export default function PartnerOpportunities() {
  const [items, setItems] = useState([]);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);

  const load = () => api.get('/opportunities').then(r => setItems(r.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditing(null); setForm(EMPTY); setModal(true); };
  const openEdit = (item) => {
    setEditing(item.id);
    setForm({ ...item, tags: (item.tags||[]).join(', ') });
    setModal(true);
  };

  const save = async () => {
    const body = { ...form, tags: form.tags.split(',').map(t => t.trim()).filter(Boolean) };
    try {
      if (editing) { await api.put(`/opportunities/${editing}`, body); toast.success('Updated — awaiting re-review'); }
      else { await api.post('/opportunities', body); toast.success('Submitted for review'); }
      setModal(false); load();
    } catch (err) { toast.error(err.response?.data?.message || 'Error saving'); }
  };

  const del = async (id) => {
    if (!window.confirm('Delete this opportunity?')) return;
    await api.delete(`/opportunities/${id}`); toast.success('Deleted'); load();
  };

  const upd = k => e => setForm({ ...form, [k]: e.target.value });

  const STATUS_COLOR = { pending:'tag-yellow', approved:'tag-green', rejected:'tag-red' };

  return (
    <div>
      <div className="page-header">
        <h1>My Opportunities</h1>
        <p>Submit scholarships, programmes, events, or internships for AfriPath to share with students.</p>
      </div>
      <div className="table-card">
        <div className="table-toolbar">
          <h2>Submissions ({items.length})</h2>
          <button className="btn-sm btn-sm-primary" onClick={openNew}><FiPlus /> Post Opportunity</button>
        </div>
        {items.length === 0 ? (
          <div className="empty-state">No submissions yet. Post your first opportunity above.</div>
        ) : (
          <div style={{ overflowX:'auto' }}>
            <table>
              <thead><tr><th>Title</th><th>Type</th><th>Deadline</th><th>Status</th><th>Submitted</th><th>Actions</th></tr></thead>
              <tbody>
                {items.map(item => (
                  <tr key={item.id}>
                    <td><strong>{item.title}</strong><div style={{ fontSize:'.78rem', color:'var(--text-light)' }}>{item.organization}</div></td>
                    <td><span className="tag tag-blue" style={{ textTransform:'capitalize' }}>{item.type}</span></td>
                    <td style={{ fontSize:'.82rem' }}>{item.deadline||'—'}</td>
                    <td><span className={`tag ${STATUS_COLOR[item.status]||'tag-gray'}`}>{item.status}</span></td>
                    <td style={{ fontSize:'.8rem', color:'var(--text-light)' }}>{new Date(item.created_at).toLocaleDateString()}</td>
                    <td>
                      <div style={{ display:'flex', gap:6 }}>
                        {item.status !== 'approved' && <button className="btn-sm btn-sm-outline" onClick={() => openEdit(item)}><FiEdit2 /></button>}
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

      {modal && (
        <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && setModal(false)}>
          <div className="modal">
            <h2>{editing ? 'Edit Opportunity' : 'Post an Opportunity'}</h2>
            <div className="mform-group"><label>Title</label><input value={form.title} onChange={upd('title')} placeholder="Scholarship / Programme name" /></div>
            <div className="mform-group"><label>Organisation</label><input value={form.organization} onChange={upd('organization')} /></div>
            <div className="mform-group"><label>Description</label><textarea value={form.description} onChange={upd('description')} placeholder="What does this offer? Who is eligible?" /></div>
            <div className="mform-row">
              <div className="mform-group"><label>Type</label>
                <select value={form.type} onChange={upd('type')}>
                  {TYPES.map(t => <option key={t} value={t} style={{ textTransform:'capitalize' }}>{t.charAt(0).toUpperCase()+t.slice(1)}</option>)}
                </select>
              </div>
              <div className="mform-group"><label>Deadline</label><input value={form.deadline} onChange={upd('deadline')} placeholder="e.g. 31 Dec 2026" /></div>
            </div>
            <div className="mform-group"><label>Apply / Learn More Link</label><input value={form.link} onChange={upd('link')} placeholder="https://..." /></div>
            <div className="mform-group"><label>Tags (comma-separated)</label><input value={form.tags} onChange={upd('tags')} placeholder="e.g. Masters, STEM, West Africa" /></div>
            <p style={{ fontSize:'.8rem', color:'var(--text-light)', marginTop:8 }}>Submissions are reviewed by our admin team before appearing on the site.</p>
            <div className="modal-actions">
              <button className="btn-sm btn-sm-outline" onClick={() => setModal(false)}>Cancel</button>
              <button className="btn-sm btn-sm-primary" onClick={save}>{editing ? 'Update' : 'Submit for Review'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
