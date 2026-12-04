import { useState } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle2 } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteContent';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    inquiryType: 'Technology Queries',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-14 sm:py-20 bg-[#f8fafc] border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading matching ihub-awadh.in/contact-us/ */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#ff9f10]">
            IIT Ropar – Technology and Innovation Foundation
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#003388] mt-1">
            Contact Us
          </h2>
          <div className="w-16 h-1 bg-[#ff9f10] mx-auto mt-3 rounded-full" />
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Exact Contact Details from ihub-awadh.in/contact-us/ */}
          <div className="lg:col-span-6 space-y-5">
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
              <h3 className="font-display text-lg font-extrabold text-[#003388] mb-4">
                For any queries:
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#003388]/10 text-[#003388] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {CONTACT_INFO.address}
                  </p>
                </div>

                <div className="flex items-center gap-3.5 pt-3 border-t border-slate-100">
                  <div className="w-10 h-10 rounded-lg bg-[#ff9f10]/15 text-[#ff9f10] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <a
                    href="tel:01881232601"
                    className="text-base font-bold text-[#003388] hover:text-[#ff9f10] transition-colors"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                </div>
              </div>
            </div>

            {/* 6 Official Email Channels */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
              <div className="grid sm:grid-cols-2 gap-3">
                {CONTACT_INFO.channels.map((ch) => (
                  <a
                    key={ch.email}
                    href={`mailto:${ch.email}`}
                    className="p-3.5 rounded-lg bg-[#f8fafc] border border-slate-200 hover:border-[#ff9f10] transition-colors group"
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-[#ff9f10]" />
                      <span>{ch.label}</span>
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-[#003388] group-hover:text-[#ff9f10] truncate mt-1">
                      {ch.email}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Interactive Contact Form */}
          <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-xs">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-[#179028] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#003388]">
                  Message Prepared
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, <strong>{formData.name}</strong>. Click below to dispatch your inquiry via email or reset the form.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={`mailto:contact.awadh@iitrpr.ac.in?subject=${encodeURIComponent(
                      `[Awadh Dashboard] ${formData.inquiryType} - ${formData.name}`
                    )}&body=${encodeURIComponent(
                      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
                    )}`}
                    className="px-5 py-2.5 rounded-lg bg-[#003388] text-white text-sm font-semibold hover:bg-[#ff9f10] transition-colors"
                  >
                    Send via Email Client
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        inquiryType: 'Technology Queries',
                        message: '',
                      });
                    }}
                    className="px-5 py-2.5 rounded-lg bg-slate-100 text-slate-700 text-sm font-semibold hover:bg-slate-200 transition-colors"
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-display text-xl font-bold text-[#003388]">
                  Write to Us
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Name
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter your name"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#003388]"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="block text-xs font-semibold text-slate-700 mb-1">
                      Email Address
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#003388]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="c-dept" className="block text-xs font-semibold text-slate-700 mb-1">
                    Query Type
                  </label>
                  <select
                    id="c-dept"
                    value={formData.inquiryType}
                    onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm bg-white focus:outline-none focus:border-[#003388]"
                  >
                    <option>Technology Queries</option>
                    <option>Partnership &amp; CSR Queries</option>
                    <option>Startup Queries</option>
                    <option>Skilling Queries</option>
                    <option>General Queries</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="c-msg" className="block text-xs font-semibold text-slate-700 mb-1">
                    Message
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="How can iHub – AWaDH assist you?"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#003388] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-white bg-[#003388] hover:bg-[#ff9f10] transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Query</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
