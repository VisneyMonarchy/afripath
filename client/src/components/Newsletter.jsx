import { useState } from 'react';
import { FiMail } from 'react-icons/fi';
import toast from 'react-hot-toast';
import api from '../api/axios';
import './Newsletter.css';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  const subscribe = async () => {
    if (!email || !email.includes('@')) return toast.error('Please enter a valid email address.');
    setLoading(true);
    try {
      const { data } = await api.post('/newsletter/subscribe', { email });
      setDone(true);
      setEmail('');
      toast.success(data.message || 'Subscribed!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not subscribe. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="newsletter" className="newsletter">
      <div className="container">
        <div className="nl-inner fade-in">
          <span className="section-label">Stay Updated</span>
          <h2 className="section-title">Never Miss a Deadline</h2>
          <p className="section-subtitle">
            Join thousands of African students receiving monthly scholarship alerts, university guides, and mentorship updates directly to their inbox.
          </p>
          {done ? (
            <div className="nl-success">
              <FiMail size={20} /> You're subscribed — welcome to AfriPath!
            </div>
          ) : (
            <div className="nl-form">
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && subscribe()}
              />
              <button className="btn btn-dark" onClick={subscribe} disabled={loading}>
                {loading ? 'Subscribing…' : 'Subscribe →'}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
