import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import TechnologiesSection from './components/TechnologiesSection';
import PartnershipsSection from './components/PartnershipsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

const VALID_PAGES = ['home', 'about', 'technologies', 'partnerships', 'contact'];

function getPageFromHash() {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState(getPageFromHash);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (pageId) => {
    const target = VALID_PAGES.includes(pageId) ? pageId : 'home';
    setActivePage(target);
    window.location.hash = target === 'home' ? '' : `#${target}`;
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activePage === 'home' && <HeroSection />}
        {activePage === 'about' && <AboutSection />}
        {activePage === 'technologies' && (
          <TechnologiesSection onNavigate={handleNavigate} />
        )}
        {activePage === 'partnerships' && (
          <PartnershipsSection onNavigate={handleNavigate} />
        )}
        {activePage === 'contact' && <ContactSection />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
