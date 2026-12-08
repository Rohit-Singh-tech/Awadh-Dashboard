import { useState, useMemo } from 'react';
import { Search, FileText, ExternalLink, ArrowUpRight, X } from 'lucide-react';
import { TECHNOLOGIES } from '../data/technologies';

export default function ReportsPage() {
  const [query, setQuery] = useState('');

  const reportItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TECHNOLOGIES.filter((t) => {
      if (!t.reportUrl) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.categoryLabel.toLowerCase().includes(q) ||
        t.shortDescription.toLowerCase().includes(q)
      );
    });
  }, [query]);

  return (
    <section id="reports" className="py-14 sm:py-20 bg-[#f8fafc] min-h-[70vh]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading matching TechnologiesPage */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#003388]">
            Technical Project Reports
          </h2>
          <div className="w-16 h-1 bg-[#ff9f10] mx-auto mt-3 rounded-full" />
          <p className="text-slate-600 text-sm sm:text-base mt-4 leading-relaxed">
            Browse hardware documentation, specifications, and validation reports across {reportItems.length} documented projects.
          </p>
        </div>

        {/* Centered Search Box matching TechnologiesPage */}
        <div className="max-w-[600px] mx-auto mb-8">
          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search project reports..."
              aria-label="Search project reports"
              className="w-full pl-12 pr-10 py-3.5 rounded-md border border-slate-200 bg-white shadow-xs text-[15px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#003388] focus:ring-3 focus:ring-[#003388]/10 transition-all"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear report search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Uniform 1 / 2 / 3 / 4 Column Card Grid (same box style as TechnologiesPage) */}
        {reportItems.length === 0 ? (
          <div className="bg-white rounded-lg border border-slate-200 p-12 text-center max-w-xl mx-auto">
            <p className="text-slate-600 font-medium">
              No matching project reports found.
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-4 px-5 py-2 rounded-md bg-[#003388] text-white text-sm font-semibold hover:bg-[#002666] transition-colors cursor-pointer"
            >
              Show All Reports
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {reportItems.map((tech) => (
              <div
                key={tech.id}
                className="group bg-white rounded-lg border border-[#e2e8f0] overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 hover:border-slate-300 transition-all duration-200 flex flex-col"
              >
                {/* Clickable Top Area -> Opens Report */}
                <a
                  href={tech.reportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col flex-1 text-left focus:outline-none cursor-pointer"
                >
                  <div className="relative w-full aspect-video overflow-hidden bg-white border-b border-slate-200 flex items-center justify-center p-2">
                    <img
                      src={tech.image}
                      alt={tech.name}
                      loading="lazy"
                      className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div className="p-5 pb-3 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-2.5">
                      <span className="w-2 h-2 rounded-full bg-[#003388]" />
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        {tech.categoryLabel}
                      </span>
                    </div>

                    <h3 className="font-display text-[16px] font-bold leading-snug text-slate-800 group-hover:text-[#003388] transition-colors">
                      {tech.name}
                    </h3>

                    <p className="text-[13.5px] text-slate-600 mt-2 leading-relaxed line-clamp-3 flex-1">
                      {tech.shortDescription}
                    </p>
                  </div>
                </a>

                {/* Action Footer matching TechnologiesPage */}
                <div className="px-5 pb-5 pt-2 flex items-center gap-2 mt-auto">
                  <a
                    href={tech.reportUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 text-white px-3 py-2.5 rounded-lg font-semibold text-xs sm:text-sm bg-[#003388] hover:bg-[#ff9f10] shadow-sm transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5 shrink-0" />
                    <span>Open Report</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>

                  {tech.url && (
                    <a
                      href={tech.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Open Website"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg font-semibold text-xs sm:text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 hover:bg-emerald-600 hover:text-white transition-colors shrink-0"
                    >
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      <span>Portal</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
