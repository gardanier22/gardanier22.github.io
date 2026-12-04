import { profile } from '../content/profile.js';
import { GitHubIcon, LinkedInIcon } from './Icons.jsx';

/* global __BUILD_DATE__ */
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React and Vite, hosted on GitHub Pages. Updated {__BUILD_DATE__}.
        </p>
        <div className="footer-links">
          <a href={profile.links.github} target="_blank" rel="noopener" aria-label="GitHub"><GitHubIcon /></a>
          <a href={profile.links.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn"><LinkedInIcon /></a>
        </div>
      </div>
    </footer>
  );
}
