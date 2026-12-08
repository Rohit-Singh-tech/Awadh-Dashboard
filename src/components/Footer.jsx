import { Cpu, ArrowUp } from 'lucide-react';
import { TECHNOLOGIES, TECH_CATEGORIES } from '../data/technologies';

export default function Footer({ onNavigate }) {
  const liveCount = TECHNOLOGIES.filter((t) => Boolean(t.url)).length;
  const reportCount = TECHNOLOGIES.filter((t) => Boolean(t.reportUrl)).length;

  return (
    <footer className="bg-[#081226] text-slate-200 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Column 1: About This Dashboard */}
          <div className="space-y-4">
            <h3 className="font-display text-base font-bold text-white uppercase tracking-wider border-b border-white/15 pb-2">
              Tech Dashboard
            </h3>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#003388] to-[#10b981] flex items-center justify-center text-white">
                <Cpu className="w-5 h-5" />
              </div>
              <span className="font-display font-bold text-white text-base">
                Connected Systems
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              A dedicated showcase presenting our full catalog of smart hardware devices, IoT telemetry nodes, and automated software platforms with direct access to live portals and project reports.
            </p>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <h3 className="font-display text-base font-bold text-white uppercase tracking-wider border-b border-white/15 pb-2 mb-4">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="text-slate-300 hover:text-[#ff9f10] transition-colors cursor-pointer"
                >
                  Home Overview
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('technologies', 'all')}
                  className="text-slate-300 hover:text-[#ff9f10] transition-colors cursor-pointer"
                >
                  All Technologies ({TECHNOLOGIES.length})
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('reports')}
                  className="text-slate-300 hover:text-[#ff9f10] transition-colors cursor-pointer"
                >
                  Project Reports ({reportCount})
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Technology Domains */}
          <div>
            <h3 className="font-display text-base font-bold text-white uppercase tracking-wider border-b border-white/15 pb-2 mb-4">
              Technology Domains
            </h3>
            <ul className="space-y-2.5 text-sm">
              {TECH_CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('technologies', cat.id)}
                    className="text-slate-300 hover:text-[#ff9f10] transition-colors cursor-pointer text-left"
                  >
                    {cat.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Portfolio Summary */}
          <div>
            <h3 className="font-display text-base font-bold text-white uppercase tracking-wider border-b border-white/15 pb-2 mb-4">
              Portfolio Summary
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>{TECHNOLOGIES.length} Total Technologies</li>
              <li>{liveCount} Live Web Portals</li>
              <li>{reportCount} Technical Reports</li>
              <li>{TECH_CATEGORIES.length - 1} Core Technology Domains</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/15 bg-black/45">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-300 text-center sm:text-left">
            Tech Dashboard | © {new Date().getFullYear()} Connected Hardware &amp; Software Showcase.
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="w-9 h-9 rounded bg-[#ff9f10] hover:bg-amber-400 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
