import { useState, useMemo } from 'react';
import { Search, ArrowRight, ExternalLink, Clock, X } from 'lucide-react';
import { TECHNOLOGIES, TECH_CATEGORIES } from '../data/technologies';

export default function TechnologiesSection({ onNavigate }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [pendingTech, setPendingTech] = useState(null);

  const filteredTechnologies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TECHNOLOGIES.filter((tech) => {
      const matchesCat =
        activeCategory === 'all' || tech.category === activeCategory;
      const matchesSearch =
        !q ||
        tech.name.toLowerCase().includes(q) ||
        tech.shortDescription.toLowerCase().includes(q) ||
        tech.categoryLabel.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [searchQuery, activeCategory]);

  const cardInner = (tech) => (
    <>
      {/* Official ihub-awadh.in .image-box: white background + object-contain */}
      <div className="relative w-full aspect-video overflow-hidden bg-white border-b border-slate-200 flex items-center justify-center">
        <img
          src={tech.image}
          alt={tech.name}
          loading="lazy"
          className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Official ihub-awadh.in .content-box */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-2.5">
          <span
            className={`w-2 h-2 rounded-full ${
              tech.url ? 'bg-[#10b981]' : 'bg-[#ff9f10]'
            }`}
          />
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            {tech.categoryLabel}
          </span>
        </div>

        <h3 className="font-display text-[16px] font-bold leading-snug text-slate-800 group-hover:text-[#003388] transition-colors">
          {tech.name}
        </h3>

        <p className="text-[13.5px] text-slate-600 mt-2 mb-5 leading-relaxed line-clamp-3 flex-1">
          {tech.shortDescription}
        </p>

        {/* Emerald Gradient Button matching .download-btn on ihub-awadh.in */}
        <div
          className="mt-auto flex items-center justify-center gap-2 text-white px-4 py-2.5 rounded-lg font-semibold text-sm shadow-sm transition-all group-hover:shadow-md"
          style={{
            background: tech.url
              ? 'linear-gradient(135deg, #10b981 0%, #047857 100%)'
              : 'linear-gradient(135deg, #475569 0%, #334155 100%)',
          }}
        >
          {tech.url ? (
            <>
              <span>Open Technology Website</span>
              <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </>
          ) : (
            <>
              <Clock className="w-4 h-4" />
              <span>Portal Link Pending</span>
            </>
          )}
        </div>
      </div>
    </>
  );

  return (
    <section id="technologies" className="py-14 sm:py-20 bg-[#f8fafc]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading matching ihub-awadh.in/technologies/ */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#003388]">
            AWaDH Technologies
          </h2>
          <div className="w-16 h-1 bg-[#ff9f10] mx-auto mt-3 rounded-full" />
          <p className="text-slate-600 text-sm sm:text-base mt-4 leading-relaxed">
            Unlock the potential of AWaDH developed technologies to revolutionize your operations. Click any technology box below to open its dedicated website directly.
          </p>
        </div>

        {/* Search Container matching .search-container */}
        <div className="max-w-[600px] mx-auto mb-6">
          <label htmlFor="tech-search" className="sr-only">
            Search technologies
          </label>
          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="tech-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search technologies..."
              className="w-full pl-12 pr-10 py-3.5 rounded-md border border-slate-200 bg-white shadow-xs text-[15px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#2e7d32] focus:ring-3 focus:ring-[#2e7d32]/15 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-3 mb-8">
          {TECH_CATEGORIES.map((cat) => {
            const count =
              cat.id === 'all'
                ? TECHNOLOGIES.length
                : TECHNOLOGIES.filter((t) => t.category === cat.id).length;
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold border transition-all inline-flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-[#003388] text-white border-[#003388] shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-[#ff9f10] hover:text-[#003388]'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded text-[11px] font-bold ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 1 / 2 / 3 / 4 Column Grid matching .tech-brief-grid */}
        {filteredTechnologies.length === 0 ? (
          <div className="bg-white rounded-lg border border-slate-200 p-12 text-center max-w-xl mx-auto">
            <p className="text-slate-600 font-medium">
              No results match your search criteria.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-4 px-5 py-2 rounded-md bg-[#003388] text-white text-sm font-semibold hover:bg-[#002666] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredTechnologies.map((tech) =>
              tech.url ? (
                <a
                  key={tech.id}
                  href={tech.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white rounded-lg border border-[#e2e8f0] overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 hover:border-slate-300 transition-all duration-200 flex flex-col focus:outline-none focus:ring-2 focus:ring-[#10b981]"
                >
                  {cardInner(tech)}
                </a>
              ) : (
                <button
                  key={tech.id}
                  type="button"
                  onClick={() => setPendingTech(tech)}
                  className="group text-left bg-white rounded-lg border border-[#e2e8f0] overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 hover:border-amber-300 transition-all duration-200 flex flex-col focus:outline-none focus:ring-2 focus:ring-[#ff9f10]"
                >
                  {cardInner(tech)}
                </button>
              )
            )}
          </div>
        )}
      </div>

      {/* Modal for item without published URL in sheet */}
      {pendingTech && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPendingTech(null)}
        >
          <div
            className="bg-white rounded-xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-white border-b border-slate-200 aspect-video flex items-center justify-center">
              <img
                src={pendingTech.image}
                alt={pendingTech.name}
                className="w-full h-full object-contain"
              />
              <button
                type="button"
                onClick={() => setPendingTech(null)}
                aria-label="Close"
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-slate-800/80 text-white flex items-center justify-center hover:bg-slate-900"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6">
              <h3 className="font-display text-lg font-bold text-[#003388]">
                {pendingTech.name}
              </h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                {pendingTech.shortDescription}
              </p>
              <div className="mt-4 p-3 rounded-lg bg-[#f8fafc] border border-slate-200 text-xs text-slate-600">
                <strong className="text-slate-800">Status:</strong> Website link is not yet assigned in the sheet.
              </div>
              <div className="mt-5 flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setPendingTech(null);
                    onNavigate('contact');
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#003388] text-white text-sm font-semibold hover:bg-[#002666] transition-colors"
                >
                  <span>Inquire Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setPendingTech(null)}
                  className="px-4 py-2.5 rounded-lg bg-slate-100 text-slate-700 text-sm font-semibold hover:bg-slate-200 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
