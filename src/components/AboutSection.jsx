import { CheckCircle2 } from 'lucide-react';
import { STRATEGIC_PROGRAMS } from '../data/siteContent';

export default function AboutSection() {
  return (
    <section id="about" className="py-14 sm:py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#003388]">
            About Us
          </h2>
          <div className="w-16 h-1 bg-[#ff9f10] mx-auto mt-3 rounded-full" />
          <p className="text-slate-600 text-sm sm:text-base mt-4">
            IIT Ropar Technology &amp; Innovation Foundation (iHub – AWaDH)
          </p>
        </div>

        {/* Two-column layout with official ihub-awadh.in diagram & copy */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-14">
          <div className="lg:col-span-5">
            <div className="bg-[#f8fafc] rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm">
              <img
                src="/official/about-diagram.png"
                alt="iHub – AWaDH Ecosystem Diagram"
                className="w-full h-auto rounded-xl object-contain"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#003388]">
              About iHub – AWaDH
            </h3>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              The <strong>IIT Ropar Technology and Innovation Foundation (iHub – AWaDH)</strong> is a national deep-tech hub established under the{' '}
              <strong>Department of Science &amp; Technology (DST)</strong>’s{' '}
              <strong>NM-ICPS Mission</strong> at the <strong>Indian Institute of Technology Ropar</strong> with an initial support of ₹110 Cr ($13.2M USD).
            </p>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              Driving innovation at the intersection of <strong>Agritech, Water, and Cyber-Physical Systems (CPS)</strong>, iHub – AWaDH has mobilized over ₹200 Cr through partnerships with Startup India, MeitY, HDFC Bank, Dassault Systèmes, and others—incubating 200+ startups and developing 90+ market-ready technologies.
            </p>

            {/* About IIT Ropar */}
            <div className="rounded-xl bg-[#f7f5e7] border border-amber-200/80 p-5">
              <h4 className="font-display font-bold text-base text-[#003388]">
                About Indian Institute of Technology Ropar
              </h4>
              <p className="text-slate-700 text-sm mt-1.5 leading-relaxed">
                Established in 2008 by the Ministry of Education, Government of India, IIT Ropar is a premier institution of national importance recognized for sustainability, deep-tech innovation, and rural transformation—hosting ANNAM.AI CoE and iHub – AWaDH.
              </p>
            </div>
          </div>
        </div>

        {/* Strategic National Programs Anchored at IIT Ropar */}
        <div className="bg-[#f8fafc] rounded-2xl border border-slate-200 p-6 sm:p-8">
          <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#003388] text-center mb-6">
            Strategic National Programs Anchored at IIT Ropar
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {STRATEGIC_PROGRAMS.map((prog) => (
              <div
                key={prog.name}
                className="bg-white rounded-xl border border-slate-200 p-5 hover:border-[#179028]/50 hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <CheckCircle2 className="w-5 h-5 text-[#179028] shrink-0" />
                  <h4 className="font-display font-bold text-base text-[#003388]">
                    {prog.name}
                  </h4>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{prog.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
