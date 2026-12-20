import { Github, Instagram, Layers3, Mail, Twitter } from 'lucide-react';
import { SOCIALS } from '../constants';

export function About() {
  return <section id="about" className="district-wrap maker-section">
    <div><span className="tool-meta">Independent developer</span><h2>Built by Vilas K R.</h2></div>
    <p>I build small tools for everyday tasks and experiments for the joy of making them.</p>
  </section>;
}

export function Footer() {
  return <footer className="district-footer"><div className="district-wrap">
    <span className="wordmark"><Layers3 size={20} /> Utility District</span>
    <div className="social-links">
      <a href={SOCIALS.github} aria-label="GitHub"><Github size={19} /></a>
      <a href={SOCIALS.instagram} aria-label="Instagram"><Instagram size={19} /></a>
      <a href={SOCIALS.twitter} aria-label="Twitter"><Twitter size={19} /></a>
      <a href={SOCIALS.email} aria-label="Email Vilas"><Mail size={19} /></a>
    </div>
  </div></footer>;
}
