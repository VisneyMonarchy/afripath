import { useEffect, useState } from 'react';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
import toast from 'react-hot-toast';
import api from '../../api/axios';

const EMPTY = { name:'', organization:'', description:'', type:'full', deadline:'', deadline_urgent:false, flag_emoji:'🌍', link:'', tags:'' };

export default function ManageScholarships() {
  const [items, setItems] = useState([]);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);

  const load = () => api.get('/scholarships/all').then(r => setItems(r.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditing(null); setForm(EMPTY); setModal(true); };
  const openEdit = (item) => {
    setEditing(item.id);
    setForm({ ...item, tags: (item.tags || []).join(', ') });
    setModal(true);
  };

  const save = async () => {
    const body = { ...form, tags: form.tags.split(',').map(t => t.trim()).filter(Boolean) };
    try {
      if (editing) { await api.put(`/scholarships/${editing}`, body); toast.success('Updated'); }
      else { await api.post('/scholarships', body); toast.success('Created'); }
      setModal(false); load();
    } catch (err) { toast.error(err.response?.data?.message || 'Error saving'); }
  };

  const del = async (id) => {
    if (!window.confirm('Delete this scholarship?')) return;
    await api.delete(`/scholarships/${id}`);
    toast.success('Deleted'); load();
  };

  const toggle = async (item) => {
    await api.put(`/scholarships/${item.id}`, { is_active: !item.is_active });
    load();
  };

  const upd = k => e => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const TYPE_MAP = { full: 'Fully Funded', partial: 'Partial Award', online: 'Online / Flexible' };

  return (
    <div>
      <div className="page-header">
        <h1>Scholarships</h1>
        <p>Manage all scholarship listings on the public site.</p>
      </div>
      <div className="table-card">
        <div className="table-toolbar">
          <h2>All Scholarships ({items.length})</h2>
          <button className="btn-sm btn-sm-primary" onClick={openNew}><FiPlus /> Add Scholarship</button>
        </div>
        {items.length === 0 ? <div className="empty-state">No scholarships yet. Add the first one.</div> : (
          <div style={{ overflowX:'auto' }}>
            <table>
              <thead><tr>
                <th>Name</th><th>Organisation</th><th>Type</th><th>Deadline</th><th>Status</th><th>Actions</th>
              </tr></thead>
              <tbody>
                {items.map(item => (
                  <tr key={item.id}>
                    <td><strong>{item.flag_emoji} {item.name}</strong></td>
                    <td style={{ color:'var(--text-light)', fontSize:'.82rem' }}>{item.organization}</td>
                    <td><span className={`tag ${item.type==='full'?'tag-green':item.type==='partial'?'tag-yellow':'tag-blue'}`}>{TYPE_MAP[item.type]}</span></td>
                    <td style={{ fontSize:'.82rem' }}>{item.deadline}</td>
                    <td><span className={`tag ${item.is_active?'tag-green':'tag-gray'}`}>{item.is_active?'Active':'Hidden'}</span></td>
                    <td>
                      <div style={{ display:'flex', gap:6 }}>
                        <button className="btn-sm btn-sm-outline" onClick={() => toggle(item)}>{item.is_active?'Hide':'Show'}</button>
                        <button className="btn-sm btn-sm-outline" onClick={() => openEdit(item)}><FiEdit2 /></button>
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
            <h2>{editing ? 'Edit Scholarship' : 'Add Scholarship'}</h2>
            <div className="mform-row">
              <div className="mform-group"><label>Name</label><input value={form.name} onChange={upd('name')} /></div>
              <div className="mform-group"><label>Flag Emoji</label><input value={form.flag_emoji} onChange={upd('flag_emoji')} /></div>
            </div>
            <div className="mform-group"><label>Organisation</label><input value={form.organization} onChange={upd('organization')} /></div>
            <div className="mform-group"><label>Description</label><textarea value={form.description} onChange={upd('description')} /></div>
            <div className="mform-row">
              <div className="mform-group"><label>Type</label>
                <select value={form.type} onChange={upd('type')}>
                  <option value="full">Fully Funded</option>
                  <option value="partial">Partial Award</option>
                  <option value="online">Online / Flexible</option>
                </select>
              </div>
              <div className="mform-group"><label>Deadline</label><input value={form.deadline} onChange={upd('deadline')} /></div>
            </div>
            <div className="mform-group"><label>Apply Link</label><input value={form.link} onChange={upd('link')} /></div>
            <div className="mform-group"><label>Tags (comma-separated)</label><input value={form.tags} onChange={upd('tags')} placeholder="e.g. Postgraduate, UK, Leadership" /></div>
            <div className="mform-group" style={{ display:'flex', alignItems:'center', gap:10 }}>
              <input type="checkbox" id="urgent" checked={form.deadline_urgent} onChange={upd('deadline_urgent')} />
              <label htmlFor="urgent" style={{ textTransform:'none', letterSpacing:0, fontWeight:400 }}>Mark deadline as urgent</label>
            </div>
            <div className="modal-actions">
              <button className="btn-sm btn-sm-outline" onClick={() => setModal(false)}>Cancel</button>
              <button className="btn-sm btn-sm-primary" onClick={save}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
