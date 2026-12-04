import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  SDG_BADGES,
  COLLAB_PATHWAYS,
  PARTNER_LOGOS,
} from '../data/siteContent';

export default function PartnershipsSection({ onNavigate }) {
  return (
    <section id="partnerships" className="py-14 sm:py-20 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading matching ihub-awadh.in/partnerships/ */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#003388]">
            Partnerships &amp; Fundraising (CSR)
          </h2>
          <div className="w-16 h-1 bg-[#ff9f10] mx-auto mt-3 rounded-full" />
          <p className="font-semibold text-slate-800 text-base sm:text-lg mt-4">
            Co-creating the future of Agriculture &amp; Water with IIT Ropar Technology Innovation Foundation
          </p>
          <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
            At IIT Ropar TIF, we convert deep-tech research into field-ready solutions that raise rural incomes, conserve water, and empower the next generation of innovators.
          </p>
        </div>

        {/* SDG Alignment Badges (Official images from ihub-awadh.in/partnerships/) */}
        <div className="bg-[#f8fafc] rounded-2xl border border-slate-200 p-6 sm:p-8 mb-12 text-center">
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#003388] mb-6">
            Initiatives aligned to SDGs 2, 5, 6, 9 &amp; 12 and Schedule VII of the Companies Act
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 max-w-4xl mx-auto">
            {SDG_BADGES.map((sdg) => (
              <div
                key={sdg.title}
                className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col items-center shadow-xs hover:shadow-md transition-shadow"
              >
                <img
                  src={sdg.src}
                  alt={sdg.title}
                  className="w-20 h-20 object-contain mb-2"
                />
                <span className="text-xs font-bold text-slate-700">{sdg.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pathways to Collaborate */}
        <div className="mb-12">
          <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#003388] text-center mb-6">
            Pathways to Collaborate
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {COLLAB_PATHWAYS.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:border-[#ff9f10] hover:shadow-md transition-all"
              >
                <CheckCircle2 className="w-5 h-5 text-[#ff9f10] mb-2.5" />
                <h4 className="font-display font-bold text-sm sm:text-base text-[#003388]">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Official Partner Logos Grid (from ihub-awadh.in/partnerships/) */}
        <div className="bg-[#f8fafc] rounded-2xl border border-slate-200 p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#003388]">
                Our Ecosystem &amp; CSR Partners
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Collaborating across government, academia, industry, and CSR foundations.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#003388] hover:bg-[#ff9f10] text-white text-sm font-semibold transition-colors shrink-0 self-start sm:self-auto cursor-pointer"
            >
              <span>Create Impact With Us</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {PARTNER_LOGOS.map((src, idx) => (
              <div
                key={src}
                className="bg-white rounded-xl border border-slate-200 p-3 h-22 flex items-center justify-center shadow-xs hover:shadow-md transition-shadow"
              >
                <img
                  src={src}
                  alt={`iHub – AWaDH Partner ${idx + 1}`}
                  loading="lazy"
                  className="max-h-14 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
