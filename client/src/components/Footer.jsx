import { FiInstagram, FiLinkedin, FiTwitter, FiYoutube, FiMail } from 'react-icons/fi';
import './Footer.css';

/* Social / coming-soon links — replace with real URLs when ready */
const SOCIAL = [
  { icon: <FiInstagram />, label: 'Instagram',  href: 'https://instagram.com' },
  { icon: <FiLinkedin />,  label: 'LinkedIn',   href: 'https://linkedin.com' },
  { icon: <FiTwitter />,   label: 'Twitter / X', href: 'https://x.com' },
  { icon: <FiYoutube />,   label: 'YouTube',    href: 'https://youtube.com' },
  { icon: <FiMail />,      label: 'Email',      href: 'mailto:info@afripath.net' },
];

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="foot-grid">

          <div className="foot-brand">
            <div className="foot-logo">Afri<span>Path</span></div>
            <p>Opening doors to global education for African students through scholarships, accessible universities, and peer mentorship. Free. Forever.</p>
            <div className="foot-social">
              {SOCIAL.map(({ icon, label, href }) => (
                <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer">{icon}</a>
              ))}
            </div>
          </div>

          <div className="foot-col">
            <h4>Resources</h4>
            <ul>
              <li><a href="#scholarships">Scholarships</a></li>
              <li><a href="#universities">Universities</a></li>
              <li><a href="#mentorship">Visa Guides</a></li>
              <li><a href="#mentorship">SOP Templates</a></li>
              <li><a href="#mission">Blog</a></li>
            </ul>
          </div>

          <div className="foot-col">
            <h4>Programme</h4>
            <ul>
              <li><a href="#mentorship">Find a Mentor</a></li>
              <li><a href="#mentorship">Become a Mentor</a></li>
              <li><a href="#mission">Success Stories</a></li>
              <li><a href="#mission">Community Forum</a></li>
            </ul>
          </div>

          <div className="foot-col">
            <h4>Connect</h4>
            <ul>
              <li><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a></li>
              <li><a href="https://linkedin.com"  target="_blank" rel="noreferrer">LinkedIn</a></li>
              <li><a href="https://x.com"         target="_blank" rel="noreferrer">Twitter / X</a></li>
              <li><a href="https://youtube.com"   target="_blank" rel="noreferrer">YouTube</a></li>
              <li><a href="mailto:info@afripath.net">Contact Us</a></li>
            </ul>
          </div>

        </div>
        <div className="foot-bottom">
          <p>© {new Date().getFullYear()} AfriPath Initiative. Built to empower African scholars worldwide.</p>
          <p>Privacy Policy · Terms of Use</p>
        </div>
      </div>
    </footer>
  );
}
