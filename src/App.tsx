import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Monitor } from 'lucide-react';
import Navbar from './components/Navbar';
import { Footer } from './components/AboutAndFooter';
import { isConfigured } from './lib/firebase';
import HomePage from './pages/HomePage';
import CreativeApps from './pages/CreativeApps';
import SubmitTool from './pages/SubmitTool';
import CreatorProfile from './pages/CreatorProfile';

export default function App() {
  const [crtEnabled, setCrtEnabled] = useState(false);
  return <Router>
    <ScrollToSection />
    <Navbar />
    <main>
      {!isConfigured && <p className="configuration-note">Community features require Firebase setup.</p>}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/creative" element={<CreativeApps />} />
        <Route path="/submit" element={<SubmitTool />} />
        <Route path="/creator/:id" element={<CreatorProfile />} />
      </Routes>
    </main>
    <Footer />
    <button className="display-toggle" title="Toggle CRT overlay" aria-label="Toggle CRT overlay" aria-pressed={crtEnabled} onClick={() => setCrtEnabled(value => !value)}><Monitor size={16} /></button>
    {crtEnabled && <div className="crt-overlay" aria-hidden="true" />}
  </Router>;
}

function ScrollToSection() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, key]);
  return null;
}
