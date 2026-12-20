import { Link, useLocation } from 'react-router-dom';
import { Github, Layers3 } from 'lucide-react';
import { SOCIALS } from '../constants';

const links = [
  { name: 'Apps', to: '/#apps' },
  { name: 'Creative', to: '/creative' },
  { name: 'About', to: '/#about' },
];

export default function Navbar() {
  const { pathname, hash } = useLocation();
  return (
    <nav className="district-nav" aria-label="Main navigation">
      <Link className="wordmark" to="/" aria-label="Utility District home"><Layers3 /><span>Utility District</span></Link>
      <div className="nav-items">
        {links.map(({ name, to }) => (
          <Link key={to} to={to} aria-current={pathname + hash === to ? 'location' : undefined}>{name}</Link>
        ))}
        <a className="nav-github" href={SOCIALS.github} aria-label="Vilas on GitHub" target="_blank" rel="noreferrer"><Github size={18} /></a>
      </div>
    </nav>
  );
}
