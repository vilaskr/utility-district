import { Archive, ArrowUpRight, Banknote, BookOpen, Crop, Divide, Globe, Layers3, Mail, Orbit, Palette, Plane, QrCode, Radio, Shield, ShieldCheck } from 'lucide-react';
import { APPS, type AppUtility } from '../constants';

const icons = { Archive, Banknote, BookOpen, Crop, Divide, Globe, Mail, Orbit, Palette, Plane, QrCode, Radio, Shield, ShieldCheck };

export function ToolCard({ app }: { app: AppUtility }) {
  const Icon = icons[app.icon as keyof typeof icons] ?? Layers3;
  const status = app.stickers?.find(label => ['COMING SOON', 'BETA', 'STILL DEVELOPING'].includes(label));
  return (
    <a className="tool-card" href={app.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${app.name} in a new tab`}>
      <div className="tool-top"><span className={`tool-icon tone-${app.color.replace('bg-retro-', '')}`}><Icon size={24} /></span><ArrowUpRight className="tool-arrow" size={19} /></div>
      <div className="tool-meta">{app.category}{status && <span> · {status}</span>}</div>
      <h3>{app.name}</h3>
      <p>{app.description}</p>
    </a>
  );
}

export default function AppGrid() {
  const apps = APPS.filter(app => app.category !== 'CREATIVE');
  return (
    <section id="apps" className="district-wrap directory">
      <div className="section-title"><h2>District directory</h2><span>{apps.length} tools</span></div>
      <div className="tool-grid">{apps.map(app => <ToolCard key={app.id} app={app} />)}</div>
    </section>
  );
}
