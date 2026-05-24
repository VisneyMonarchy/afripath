import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import toast from 'react-hot-toast';
import api from '../api/axios';
import './Auth.css';

export default function Register() {
  const [form, setForm] = useState({ name:'', email:'', password:'', organization:'', website:'', bio:'' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (form.password.length < 8) return toast.error('Password must be at least 8 characters.');
    setLoading(true);
    try {
      await api.post('/auth/register', form);
      toast.success('Application submitted — an admin will review your account.');
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card auth-card--wide">
        <Link to="/" className="auth-back"><FiArrowLeft size={14} /> Back to site</Link>
        <div className="auth-logo">Afri<span>Path</span></div>
        <h1 className="auth-title">Partner Registration</h1>
        <p className="auth-sub">Post opportunities and reach thousands of African students</p>
        <form className="auth-form" onSubmit={submit}>
          <div className="auth-row">
            <div className="auth-fgroup"><label>Full Name</label><input required placeholder="Your name" value={form.name} onChange={update('name')} /></div>
            <div className="auth-fgroup"><label>Email</label><input required type="email" placeholder="you@org.com" value={form.email} onChange={update('email')} /></div>
          </div>
          <div className="auth-fgroup"><label>Password</label><input required type="password" placeholder="Min 8 characters" value={form.password} onChange={update('password')} /></div>
          <div className="auth-fgroup"><label>Organisation Name</label><input required placeholder="University / Foundation / NGO" value={form.organization} onChange={update('organization')} /></div>
          <div className="auth-fgroup"><label>Website (optional)</label><input placeholder="https://..." value={form.website} onChange={update('website')} /></div>
          <div className="auth-fgroup"><label>About Your Organisation</label><textarea rows={3} placeholder="Brief description of your work..." value={form.bio} onChange={update('bio')} /></div>
          <button className="auth-btn" type="submit" disabled={loading}>
            {loading ? 'Submitting…' : 'Submit Application →'}
          </button>
        </form>
        <p className="auth-footer">Already registered? <Link to="/login">Sign in</Link></p>
      </div>
    </div>
  );
}
