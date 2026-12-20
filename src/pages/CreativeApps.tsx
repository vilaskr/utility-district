import { APPS } from '../constants';
import { ToolCard } from '../components/AppGrid';
import SEO from '../components/SEO';

export default function CreativeApps() {
  const apps = APPS.filter(app => app.category === 'CREATIVE');
  return (
    <section className="district-wrap creative-page">
      <SEO title="Creative District" description="Explore experiments in sound, colour, and generative physics." />
      <header><h1>Creative <em>District.</em></h1><p>Explore sound, colour, and motion through interactive experiments.</p></header>
      <div className="section-title"><h2>Sandbox directory</h2><span>{apps.length} labs</span></div>
      <div className="tool-grid creative-grid">{apps.map(app => <ToolCard app={app} key={app.id} />)}</div>
    </section>
  );
}
