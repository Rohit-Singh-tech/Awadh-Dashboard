import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'technologies', label: 'Technologies' },
  { id: 'partnerships', label: 'Partnerships' },
  { id: 'contact', label: 'Contact Us' },
];

export default function Navbar({ activePage, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSelect = (pageId) => {
    setMobileOpen(false);
    onNavigate(pageId);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white border-b border-slate-200 transition-shadow duration-300 ${
        scrolled ? 'shadow-md' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo + Title */}
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className="flex items-center gap-3 text-left focus:outline-none cursor-pointer"
          >
            <img
              src="/official/awadh-logo.png"
              alt="iHub – AWaDH IIT Ropar Logo"
              className="h-12 sm:h-14 w-auto object-contain"
            />
            <div className="hidden sm:block border-l border-slate-200 pl-3">
              <span className="font-display font-extrabold text-base sm:text-lg text-[#003388] block leading-tight">
                Awadh Dashboard
              </span>
              <span className="text-[11px] font-medium text-slate-500 block">
                IIT Ropar TIF (AWaDH)
              </span>
            </div>
          </button>

          {/* Clean Desktop Navigation (no social icons, no yellow top strip) */}
          <nav className="hidden lg:flex items-center gap-2" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`relative px-4 py-2 text-[15px] font-semibold transition-colors rounded-md cursor-pointer ${
                    isActive
                      ? 'text-[#003388] bg-slate-50'
                      : 'text-slate-700 hover:text-[#ff9f10] hover:bg-slate-50/70'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute left-3 right-3 bottom-0.5 h-0.5 bg-[#ff9f10] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#003388] hover:bg-slate-50"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-3 space-y-1 shadow-lg">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full text-left block px-3.5 py-3 rounded-lg text-base font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#003388] text-white'
                    : 'text-slate-800 hover:bg-amber-50 hover:text-[#ff9f10]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
