import { MapPin, Phone, Mail, Facebook, Linkedin, Youtube, ArrowUp } from 'lucide-react';
import {
  FOOTER_ENGAGE_LINKS,
  FOOTER_IMPORTANT_LINKS,
  CONTACT_INFO,
} from '../data/siteContent';

export default function Footer({ onNavigate }) {
  return (
    <footer
      className="relative text-slate-200 bg-cover bg-center"
      style={{ backgroundImage: "url('/official/footer-bg.jpg')" }}
    >
      {/* Dark overlay over official footer background image */}
      <div className="bg-[#081226]/92">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {/* Column 1: About Us + Official Logos-AWaDH.png */}
            <div className="space-y-4">
              <h3 className="font-display text-base font-bold text-white uppercase tracking-wider border-b border-white/15 pb-2">
                About Us
              </h3>
              <img
                src="/official/logos-awadh.png"
                alt="DST NM-ICPS IIT Ropar AWaDH Logos"
                className="w-full max-w-[260px] h-auto object-contain bg-transparent"
              />
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                <strong>IIT Ropar Technology &amp; Innovation Foundation (iHub – AWaDH)</strong> is an initiative of the Department of Science &amp; Technology, Government of India, in the framework of the <strong>National Mission on Interdisciplinary Cyber – Physical Systems</strong> at the Indian Institute of Technology Ropar.
              </p>
            </div>

            {/* Column 2: Engage with iHub-AWaDH */}
            <div>
              <h3 className="font-display text-base font-bold text-white uppercase tracking-wider border-b border-white/15 pb-2 mb-4">
                Engage with iHub-AWaDH
              </h3>
              <ul className="space-y-3 text-sm">
                {FOOTER_ENGAGE_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-start gap-2 text-slate-300 hover:text-[#ff9f10] transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#ff9f10] shrink-0 mt-0.5" />
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Important Links */}
            <div>
              <h3 className="font-display text-base font-bold text-white uppercase tracking-wider border-b border-white/15 pb-2 mb-4">
                Important Links
              </h3>
              <ul className="space-y-2.5 text-sm">
                {FOOTER_IMPORTANT_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-300 hover:text-[#ff9f10] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Address */}
            <div>
              <h3 className="font-display text-base font-bold text-white uppercase tracking-wider border-b border-white/15 pb-2 mb-4">
                Address
              </h3>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#ff9f10] shrink-0 mt-1" />
                  <span>{CONTACT_INFO.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#ff9f10] shrink-0" />
                  <a href="tel:01881232601" className="hover:text-[#ff9f10] transition-colors">
                    {CONTACT_INFO.phone}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#ff9f10] shrink-0" />
                  <a
                    href="mailto:people@ihub-awadh.in"
                    className="hover:text-[#ff9f10] transition-colors truncate"
                  >
                    people@ihub-awadh.in
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#ff9f10] shrink-0" />
                  <a
                    href="mailto:contact.awadh@iitrpr.ac.in"
                    className="hover:text-[#ff9f10] transition-colors truncate"
                  >
                    contact.awadh@iitrpr.ac.in
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Site-Info Bar matching ihub-awadh.in */}
        <div className="border-t border-white/15 bg-black/45">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <a
                href="https://www.facebook.com/profile.php?id=100064207861657"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded bg-white/10 hover:bg-[#ff9f10] text-white flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/company/ihub-awadh/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded bg-white/10 hover:bg-[#ff9f10] text-white flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://www.youtube.com/channel/UCLWb5Is83u92EOS-x-mlUvA"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-8 h-8 rounded bg-white/10 hover:bg-[#ff9f10] text-white flex items-center justify-center transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>

            <p className="text-xs text-slate-300 text-center">
              Awadh Dashboard • IIT Ropar TIF (AWaDH)| Developed & Designed by: @Software Team | © {new Date().getFullYear()} Copyright All rights reserved |{' '}
              <a
                href="https://ihub-awadh.in/privacy-policy/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#ff9f10] underline"
              >
                Privacy Policy
              </a>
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
      </div>
    </footer>
  );
}
