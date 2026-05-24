import { useState, useEffect, useRef } from 'react';
import api from '../api/axios';
import './Universities.css';

const FILTERS = [
  { key: 'all', label: 'All Countries' },
  { key: 'uk', label: 'United Kingdom' },
  { key: 'usa', label: 'United States' },
  { key: 'canada', label: 'Canada' },
  { key: 'online', label: 'Online' },
];

export default function Universities() {
  const [universities, setUniversities] = useState([]);
  const [active, setActive] = useState('all');
  const gridRef = useRef(null);

  useEffect(() => {
    api.get('/universities').then((r) => setUniversities(r.data)).catch(() => {});
  }, []);

  const visible = active === 'all' ? universities : universities.filter((u) => u.country_code === active);

  // Observe newly-rendered cards after async data loads or filter changes
  useEffect(() => {
    if (!gridRef.current) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      }),
      { threshold: 0.1 }
    );
    gridRef.current.querySelectorAll('.fade-in:not(.visible)').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [visible]);

  return (
    <section id="universities" className="universities">
      <div className="container">
        <div className="section-header fade-in">
          <span className="section-label">Self-Funded Options</span>
          <h2 className="section-title" style={{ color: 'var(--white)' }}>Universities with Low Tuition Deposits</h2>
          <p className="section-subtitle" style={{ color: 'rgba(255,255,255,.6)' }}>
            For self-funded students, these institutions require minimal upfront deposits — keeping your dream financially within reach.
          </p>
          <div className="uni-tabs">
            {FILTERS.map(({ key, label }) => (
              <button
                key={key}
                className={`utab${active === key ? ' active' : ''}`}
                onClick={() => setActive(key)}
              >{label}</button>
            ))}
          </div>
        </div>
        <div className="uni-grid" ref={gridRef}>
          {visible.map((u) => (
            <div className="uni-card fade-in" key={u.id}>
              <div className="uni-head">
                <div className="uni-name">{u.name}</div>
                <span className="uni-flag">{u.flag_emoji}</span>
              </div>
              <div className="deposit-amt">{u.deposit_amount}</div>
              <div className="deposit-lbl">{u.deposit_label}</div>
              <p className="uni-desc">{u.description}</p>
              <div className="uni-tags">
                {(u.tags || []).map((t) => <span className="utag" key={t}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
