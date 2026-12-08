import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import TechnologiesPage from './components/TechnologiesPage';
import ReportsPage from './components/ReportsPage';
import Footer from './components/Footer';

const VALID_PAGES = ['home', 'technologies', 'reports'];

function getPageFromHash() {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState(getPageFromHash);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (pageId, category = 'all') => {
    const target = VALID_PAGES.includes(pageId) ? pageId : 'home';
    setSelectedCategory(category);
    setActivePage(target);
    window.location.hash = target === 'home' ? '' : `#${target}`;
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activePage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {activePage === 'technologies' && (
          <TechnologiesPage initialCategory={selectedCategory} />
        )}
        {activePage === 'reports' && <ReportsPage />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
