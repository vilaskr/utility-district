import Hero from '../components/Hero';
import AppGrid from '../components/AppGrid';
import { About } from '../components/AboutAndFooter';
import SEO from '../components/SEO';

export default function HomePage() {
  return (
    <>
      <SEO 
        title="Home" 
        description="Explore everyday utilities and creative experiments built by Vilas K R."
        keywords="utility hub, indie tools, creative apps, productivity tools, minimalist tech"
      />
      <Hero />
      <AppGrid />
      <About />
    </>
  );
}
