import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import ThemeToggle from './ThemeToggle.jsx';
import { profile } from '../content/profile.js';
import { asset } from '../lib/projects.js';

const sections = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const close = () => setOpen(false);

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={close} aria-label={`${profile.name}, home`}>
          <span className="brand-mark">AG</span>
          <span className="brand-name">{profile.name}</span>
        </Link>

        <button className="icon-btn nav-menu" type="button" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>
          <span className="sr-only">Menu</span>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d={open ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'} stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
        </button>

        <nav id="nav-links" className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Primary">
          <NavLink to="/projects" onClick={close} className={pathname.startsWith('/projects') ? 'active' : ''}>
            Projects
          </NavLink>
          {sections.map((s) => (
            <Link key={s.id} to="/" state={{ section: s.id }} onClick={close}>
              {s.label}
            </Link>
          ))}
          <a className="btn btn-small" href={asset(profile.links.resume)} target="_blank" rel="noopener">
            Résumé
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
