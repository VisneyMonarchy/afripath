import { FiSearch, FiBookOpen, FiUsers, FiGlobe } from 'react-icons/fi';
import './Mission.css';

const PILLARS = [
  { icon: <FiSearch />, title: 'Discover Scholarships', text: 'Curated, regularly updated funding opportunities from institutions worldwide.' },
  { icon: <FiBookOpen />, title: 'Accessible Universities', text: 'Find universities with low deposit requirements designed for self-funded students.' },
  { icon: <FiUsers />, title: 'Connect with Mentors', text: 'Get matched with scholars who have navigated the same journey successfully.' },
  { icon: <FiGlobe />, title: 'Pan-African Focus', text: 'Opportunities for in-person and online education, wherever you are in Africa.' },
];

export default function Mission() {
  return (
    <section id="mission" className="mission">
      <div className="container">
        <div className="mission-grid">
          <div className="fade-in">
            <span className="section-label">Our Mission</span>
            <h2 className="section-title">Breaking barriers, building futures</h2>
            <p className="section-subtitle">
              AfriPath was born from a simple belief: every talented African student deserves access to world-class education — regardless of geography or financial background.
            </p>
            <div className="pillars">
              {PILLARS.map(({ icon, title, text }) => (
                <div className="pillar fade-in" key={title}>
                  <div className="pillar-icon">{icon}</div>
                  <div className="pillar-title">{title}</div>
                  <div className="pillar-text">{text}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="fade-in">
            <div className="mission-quote">
              <p>"Access to education is not a privilege — it is the foundation upon which every African student's dream must be allowed to stand."</p>
              <cite>— AfriPath Initiative, founded 2026</cite>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
