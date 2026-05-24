import { useState, useEffect, useRef } from 'react';
import { FiCalendar, FiArrowRight } from 'react-icons/fi';
import api from '../api/axios';
import './Scholarships.css';

const FILTERS = [
  { key: 'all', label: 'All Scholarships' },
  { key: 'full', label: 'Fully Funded' },
  { key: 'partial', label: 'Partial Award' },
  { key: 'online', label: 'Online / Flexible' },
];

const TYPE_BADGE = {
  full: { cls: 'badge-full', label: 'Fully Funded' },
  partial: { cls: 'badge-partial', label: 'Partial Award' },
  online: { cls: 'badge-online', label: 'Online / Flexible' },
};

export default function Scholarships() {
  const [scholarships, setScholarships] = useState([]);
  const [active, setActive] = useState('all');
  const gridRef = useRef(null);

  useEffect(() => {
    api.get('/scholarships').then((r) => setScholarships(r.data)).catch(() => {});
  }, []);

  const visible = active === 'all' ? scholarships : scholarships.filter((s) => s.type === active);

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
    <section id="scholarships" className="scholarships">
      <div className="container">
        <div className="section-header fade-in">
          <span className="section-label">Funding Opportunities</span>
          <h2 className="section-title">Scholarships for African Students</h2>
          <p className="section-subtitle">
            Explore fully-funded, partially-funded, and online scholarship opportunities — curated and updated regularly.
          </p>
          <div className="filter-tabs">
            {FILTERS.map(({ key, label }) => (
              <button
                key={key}
                className={`ftab${active === key ? ' active' : ''}`}
                onClick={() => setActive(key)}
              >{label}</button>
            ))}
          </div>
        </div>
        <div className="cards-grid" ref={gridRef}>
          {visible.map((s) => {
            const badge = TYPE_BADGE[s.type] || TYPE_BADGE.full;
            return (
              <div className="sch-card fade-in" key={s.id}>
                <div className="card-head">
                  <span className={`badge ${badge.cls}`}>{badge.label}</span>
                  <span className="card-flag">{s.flag_emoji}</span>
                </div>
                <div className="card-body">
                  <h3 className="card-title">{s.name}</h3>
                  <div className="card-org">{s.organization}</div>
                  <p className="card-desc">{s.description}</p>
                  <div className="card-tags">
                    {(s.tags || []).map((t) => <span className="ctag" key={t}>{t}</span>)}
                  </div>
                </div>
                <div className="card-foot">
                  <span className={`card-dl${s.deadline_urgent ? ' urgent' : ''}`}>
                    <FiCalendar size={13} /> {s.deadline}
                  </span>
                  <a href={s.link || '#'} className="card-link" target="_blank" rel="noreferrer">
                    Apply <FiArrowRight size={13} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
