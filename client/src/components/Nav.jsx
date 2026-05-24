import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import './Nav.css';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const close = () => setOpen(false);

  const portalLink = user
    ? user.role === 'admin' ? '/admin' : '/partner'
    : null;

  return (
    <>
      <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
        <div className="nav-inner container">
          <a href="#hero" className="nav-logo">Afri<span>Path</span></a>
          <ul className="nav-links">
            <li><a href="#scholarships">Scholarships</a></li>
            <li><a href="#universities">Universities</a></li>
            <li><a href="#mentorship">Mentorship</a></li>
            <li><a href="#mission">About</a></li>
            {portalLink
              ? <li><Link to={portalLink} className="nav-cta">{user.role === 'admin' ? 'Admin Panel' : 'My Portal'}</Link></li>
              : <li><a href="#mentorship" className="nav-cta">Join the Programme</a></li>
            }
          </ul>
          <button className="nav-ham" onClick={() => setOpen(true)} aria-label="Open menu">
            <FiMenu size={22} color="#fff" />
          </button>
        </div>
      </nav>

      <div className={`mob-menu${open ? ' open' : ''}`}>
        <button className="mob-close" onClick={close}><FiX size={28} /></button>
        <a href="#scholarships" onClick={close}>Scholarships</a>
        <a href="#universities" onClick={close}>Universities</a>
        <a href="#mentorship" onClick={close}>Mentorship</a>
        <a href="#mission" onClick={close}>About</a>
        {portalLink && <Link to={portalLink} onClick={close}>Portal</Link>}
        {!portalLink && <Link to="/login" onClick={close}>Sign In</Link>}
      </div>
    </>
  );
}
