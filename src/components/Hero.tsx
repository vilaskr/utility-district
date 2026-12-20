import { ArrowDown, Layers3 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="district-hero">
      <div className="district-wrap hero-layout">
        <div className="hero-copy">
          <h1>Daily tools for<br /><em>modern chaos.</em></h1>
          <p>A collection of everyday utilities and creative experiments, independently built by Vilas K R.</p>
          <div className="hero-actions">
            <Link className="primary-action" to="/#apps">Explore tools <ArrowDown size={17} /></Link>
            <Link className="quiet-action" to="/creative">Creative District <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <div className="glass-sculpture" aria-hidden="true">
          <div className="sculpture-shadow" />
          <div className="glass-plate plate-base" />
          <div className="glass-plate plate-core" />
          <div className="glass-plate plate-face"><Layers3 strokeWidth={1.1} /></div>
        </div>
      </div>
    </section>
  );
}
