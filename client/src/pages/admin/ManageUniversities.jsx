import { useEffect, useState } from 'react';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
import toast from 'react-hot-toast';
import api from '../../api/axios';

const EMPTY = { name:'', country_code:'uk', deposit_amount:'', deposit_label:'Tuition Deposit', description:'', flag_emoji:'🇬🇧', tags:'' };
const COUNTRIES = [
  { key:'uk', label:'United Kingdom' }, { key:'usa', label:'United States' },
  { key:'canada', label:'Canada' }, { key:'online', label:'Online' },
];

export default function ManageUniversities() {
  const [items, setItems] = useState([]);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);

  const load = () => api.get('/universities/all').then(r => setItems(r.data)).catch(() => {});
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
      if (editing) { await api.put(`/universities/${editing}`, body); toast.success('Updated'); }
      else { await api.post('/universities', body); toast.success('Created'); }
      setModal(false); load();
    } catch (err) { toast.error(err.response?.data?.message || 'Error'); }
  };

  const del = async (id) => {
    if (!window.confirm('Delete this university?')) return;
    await api.delete(`/universities/${id}`);
    toast.success('Deleted'); load();
  };

  const upd = k => e => setForm({ ...form, [k]: e.target.value });

  return (
    <div>
      <div className="page-header">
        <h1>Universities</h1>
        <p>Manage low-deposit university listings.</p>
      </div>
      <div className="table-card">
        <div className="table-toolbar">
          <h2>All Universities ({items.length})</h2>
          <button className="btn-sm btn-sm-primary" onClick={openNew}><FiPlus /> Add University</button>
        </div>
        {items.length === 0 ? <div className="empty-state">No universities yet.</div> : (
          <div style={{ overflowX:'auto' }}>
            <table>
              <thead><tr><th>Name</th><th>Country</th><th>Deposit</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {items.map(item => (
                  <tr key={item.id}>
                    <td><strong>{item.flag_emoji} {item.name}</strong></td>
                    <td style={{ textTransform:'capitalize' }}>{item.country_code}</td>
                    <td><strong style={{ color:'var(--gold)' }}>{item.deposit_amount}</strong></td>
                    <td><span className={`tag ${item.is_active?'tag-green':'tag-gray'}`}>{item.is_active?'Active':'Hidden'}</span></td>
                    <td>
                      <div style={{ display:'flex', gap:6 }}>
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
            <h2>{editing ? 'Edit University' : 'Add University'}</h2>
            <div className="mform-row">
              <div className="mform-group"><label>Name</label><input value={form.name} onChange={upd('name')} /></div>
              <div className="mform-group"><label>Flag Emoji</label><input value={form.flag_emoji} onChange={upd('flag_emoji')} /></div>
            </div>
            <div className="mform-row">
              <div className="mform-group"><label>Country</label>
                <select value={form.country_code} onChange={upd('country_code')}>
                  {COUNTRIES.map(c => <option key={c.key} value={c.key}>{c.label}</option>)}
                </select>
              </div>
              <div className="mform-group"><label>Deposit Amount</label><input value={form.deposit_amount} onChange={upd('deposit_amount')} placeholder="£2,000" /></div>
            </div>
            <div className="mform-group"><label>Deposit Label</label><input value={form.deposit_label} onChange={upd('deposit_label')} /></div>
            <div className="mform-group"><label>Description</label><textarea value={form.description} onChange={upd('description')} /></div>
            <div className="mform-group"><label>Tags (comma-separated)</label><input value={form.tags} onChange={upd('tags')} /></div>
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
