import { useEffect, useRef } from 'react';
import { FiArrowRight, FiUsers } from 'react-icons/fi';
import './Hero.css';

const STATS = [
  { count: 120, label: 'Active Scholarships', suffix: '+' },
  { count: 45, label: 'Partner Universities', suffix: '' },
  { count: 200, label: 'Mentors & Mentees', suffix: '+' },
  { count: 38, label: 'African Countries Served', suffix: '' },
];

export default function Hero() {
  const counted = useRef(false);

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !counted.current) {
        counted.current = true;
        document.querySelectorAll('[data-count]').forEach((el) => {
          const target = +el.dataset.count;
          const suffix = el.dataset.suffix || '';
          const dur = 1800;
          let start = 0;
          const step = target / (dur / 16);
          const t = setInterval(() => {
            start = Math.min(start + step, target);
            el.textContent = Math.floor(start) + (start >= target ? suffix : '');
            if (start >= target) clearInterval(t);
          }, 16);
        });
      }
    }, { threshold: 0.4 });

    const el = document.querySelector('.hero-stats');
    if (el) io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('visible');
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('.fade-in').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="hero" className="hero">
      <svg className="hero-bg" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="none">
        <defs>
          <pattern id="kente" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
            <rect x="10" y="10" width="20" height="20" fill="none" stroke="#c9933a" strokeWidth="1.5"/>
            <rect x="50" y="50" width="20" height="20" fill="none" stroke="#c9933a" strokeWidth="1.5"/>
            <line x1="0" y1="40" x2="80" y2="40" stroke="#c9933a" strokeWidth=".5"/>
            <line x1="40" y1="0" x2="40" y2="80" stroke="#c9933a" strokeWidth=".5"/>
            <circle cx="40" cy="40" r="3.5" fill="#c9933a" opacity=".6"/>
            <circle cx="0" cy="0" r="2" fill="#c9933a" opacity=".4"/>
            <circle cx="80" cy="0" r="2" fill="#c9933a" opacity=".4"/>
            <circle cx="0" cy="80" r="2" fill="#c9933a" opacity=".4"/>
            <circle cx="80" cy="80" r="2" fill="#c9933a" opacity=".4"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#kente)"/>
      </svg>

      <svg className="hero-africa" viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" fill="none">
        <path d="M200 20 C280 20 345 65 365 140 C385 215 372 275 350 335 C328 395 295 440 258 465 C238 478 220 482 200 482 C180 482 162 478 142 465 C105 440 72 395 50 335 C28 275 15 215 35 140 C55 65 120 20 200 20Z" stroke="#c9933a" strokeWidth="2" fill="rgba(201,147,58,.04)"/>
        <path d="M200 60 C262 60 315 95 333 158 C351 221 340 278 319 335 C302 382 276 422 252 448 C238 463 220 469 200 469 C180 469 162 463 148 448 C124 422 98 382 81 335 C60 278 49 221 67 158 C85 95 138 60 200 60Z" stroke="rgba(201,147,58,.3)" strokeWidth="1"/>
        <circle cx="200" cy="200" r="8" fill="#c9933a" opacity=".6"/>
        <circle cx="158" cy="285" r="5" fill="#c9933a" opacity=".4"/>
        <circle cx="243" cy="158" r="5" fill="#c9933a" opacity=".4"/>
        <circle cx="178" cy="358" r="5" fill="#c9933a" opacity=".4"/>
        <circle cx="228" cy="318" r="4" fill="#c9933a" opacity=".3"/>
        <line x1="200" y1="200" x2="158" y2="285" stroke="rgba(201,147,58,.25)" strokeWidth="1" strokeDasharray="4,4"/>
        <line x1="200" y1="200" x2="243" y2="158" stroke="rgba(201,147,58,.25)" strokeWidth="1" strokeDasharray="4,4"/>
        <line x1="158" y1="285" x2="178" y2="358" stroke="rgba(201,147,58,.25)" strokeWidth="1" strokeDasharray="4,4"/>
        <line x1="158" y1="285" x2="228" y2="318" stroke="rgba(201,147,58,.25)" strokeWidth="1" strokeDasharray="4,4"/>
      </svg>

      <div className="container">
        <div className="hero-content">
          <div className="hero-eyebrow fade-in">
            <span className="hero-dot" />
            Free resource for African scholars worldwide
          </div>
          <h1 className="hero-title fade-in">
            Empowering<br /><em>African</em> Scholars<br />to Rise
          </h1>
          <p className="hero-desc fade-in">
            Discover life-changing scholarships, universities with accessible deposits, and connect with mentors who've walked the same path. Built by Africans, for Africans.
          </p>
          <div className="hero-actions fade-in">
            <a href="#scholarships" className="btn btn-primary">
              Browse Scholarships <FiArrowRight />
            </a>
            <a href="#mentorship" className="btn btn-outline">
              <FiUsers /> Find a Mentor
            </a>
          </div>
          <div className="hero-stats">
            {STATS.map(({ count, label, suffix }) => (
              <div key={label}>
                <div className="hs-num" data-count={count} data-suffix={suffix}>0</div>
                <div className="hs-label">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
