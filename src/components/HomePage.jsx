import { useState, useEffect, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ExternalLink,
  FileText,
  Cpu,
  Activity,
  Droplets,
  Leaf,
  MapPin,
  X,
} from 'lucide-react';
import { TECHNOLOGIES, TECH_CATEGORIES } from '../data/technologies';

const HERO_DEVICES = TECHNOLOGIES.filter((t) => t.url && t.image.endsWith('.png'));

const DOMAIN_ICONS = {
  'agri-soil': Leaf,
  'weather-water': Droplets,
  'livestock-wildlife': Activity,
  'iot-embedded': Cpu,
  'tracking-automation': MapPin,
};

export default function HomePage({ onNavigate }) {
  const [deviceIdx, setDeviceIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [coverIdx, setCoverIdx] = useState(2);
  const [lightboxTech, setLightboxTech] = useState(null);
  const [screenW, setScreenW] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );
  const touchStartX = useRef(null);

  useEffect(() => {
    if (heroPaused) return;
    const id = setInterval(() => {
      setDeviceIdx((prev) => (prev + 1) % HERO_DEVICES.length);
    }, 4500);
    return () => clearInterval(id);
  }, [heroPaused]);

  useEffect(() => {
    const id = setInterval(() => {
      setCoverIdx((prev) => (prev + 1) % HERO_DEVICES.length);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onResize = () => setScreenW(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const activeDevice = HERO_DEVICES[deviceIdx] || TECHNOLOGIES[0];

  const shiftCover = (dir) => {
    setCoverIdx((prev) => (prev + dir + HERO_DEVICES.length) % HERO_DEVICES.length);
  };

  const spacing = screenW < 480 ? 90 : screenW < 768 ? 120 : 185;
  const cardWidth = screenW < 480 ? 220 : screenW < 768 ? 260 : 320;
  const cardHeight = screenW < 480 ? 240 : screenW < 768 ? 270 : 300;

  return (
    <section id="home" className="bg-white">
      {/* 1. Full-Width Editorial Hardware Banner Carousel */}
      <div
        className="relative w-full overflow-hidden bg-gradient-to-br from-[#f4f7fc] via-[#ffffff] to-[#ecfdf5] border-b border-slate-200/80"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
      >
        {/* Subtle Architectural Halo & Grid Accents */}
        <div
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(rgba(0, 51, 136, 0.08) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#003388]/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 right-0 w-[28rem] h-[28rem] bg-[#10b981]/12 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-72 h-72 bg-[#ff9f10]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-12 sm:px-16 lg:px-20 py-10 sm:py-14 lg:py-16 min-h-[400px] sm:min-h-[450px] flex items-center">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
            {/* Left Clean Typography */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#003388]/8 border border-[#003388]/15">
                <span className="w-2 h-2 rounded-full bg-[#ff9f10]" />
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#003388]">
                  {activeDevice.categoryLabel}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#003388] leading-[1.12] tracking-tight">
                {activeDevice.name}
              </h1>

              <div className="w-16 h-1 rounded-full bg-gradient-to-r from-[#ff9f10] to-[#10b981] mx-auto lg:mx-0" />

              <p className="text-slate-600 text-sm sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
                {activeDevice.shortDescription}
              </p>
            </div>

            {/* Right Seamless Studio Hardware Showcase */}
            <div className="lg:col-span-6 flex justify-center">
              <a
                href={activeDevice.url}
                target="_blank"
                rel="noopener noreferrer"
                title={`Open ${activeDevice.name}`}
                className="group relative w-full max-w-[460px] h-[250px] sm:h-[320px] rounded-[2rem] bg-white/90 backdrop-blur-md p-7 sm:p-10 shadow-[0_24px_60px_-15px_rgba(0,51,136,0.16)] ring-1 ring-slate-200/80 flex items-center justify-center overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_70px_-15px_rgba(0,51,136,0.24)]"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.08),transparent_68%)] pointer-events-none" />
                <img
                  key={activeDevice.id}
                  src={activeDevice.image}
                  alt={activeDevice.name}
                  className="relative max-h-full max-w-full w-auto h-auto object-contain drop-shadow-lg group-hover:scale-105 transition-transform duration-500"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Clean Banner Prev/Next Arrows */}
        <button
          type="button"
          onClick={() =>
            setDeviceIdx(
              (prev) => (prev - 1 + HERO_DEVICES.length) % HERO_DEVICES.length
            )
          }
          aria-label="Previous technology banner"
          className="absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/95 hover:bg-[#003388] text-[#003388] hover:text-white border border-slate-200 shadow-md flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() =>
            setDeviceIdx((prev) => (prev + 1) % HERO_DEVICES.length)
          }
          aria-label="Next technology banner"
          className="absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/95 hover:bg-[#003388] text-[#003388] hover:text-white border border-slate-200 shadow-md flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Bottom Banner Pagination Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {HERO_DEVICES.map((dev, idx) => (
            <button
              key={dev.id}
              type="button"
              aria-label={`Show ${dev.name}`}
              onClick={() => setDeviceIdx(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === deviceIdx
                  ? 'w-7 bg-[#ff9f10]'
                  : 'w-2 bg-slate-300 hover:bg-[#003388]/50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* 2. Technology Domains Quick-Jump Cards */}
      <div className="py-14 sm:py-16 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#003388]">
              Explore by Technology Domain
            </h2>
            <div className="w-16 h-1 bg-[#ff9f10] mx-auto mt-3 rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {TECH_CATEGORIES.filter((c) => c.id !== 'all').map((cat) => {
              const Icon = DOMAIN_ICONS[cat.id] || Cpu;
              const count = TECHNOLOGIES.filter((t) => t.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onNavigate('technologies', cat.id)}
                  className="group text-left bg-[#f8fafc] hover:bg-white rounded-xl border border-slate-200 p-5 hover:border-[#ff9f10] hover:shadow-lg transition-all cursor-pointer flex flex-col"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#003388] text-white group-hover:bg-[#ff9f10] flex items-center justify-center transition-colors mb-3.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#003388]">
                    {cat.label}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 flex-1">
                    {count} {count === 1 ? 'Technology' : 'Technologies'}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#ff9f10] group-hover:text-[#003388] transition-colors">
                    <span>View Systems</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4. 3D Hardware Showcase Stage (Same Coverflow style as previous version) */}
      <div className="py-14 sm:py-20 bg-[#f8fafc] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#1e293b] tracking-tight">
              Hardware Device Gallery
            </h2>
            <div className="w-16 h-1 bg-[#ff9f10] mx-auto mt-3 rounded-full" />
          </div>

          <div
            className="relative flex items-center justify-center select-none"
            style={{
              height: `${cardHeight + 60}px`,
              perspective: '1400px',
              touchAction: 'pan-y',
            }}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const delta = e.changedTouches[0].clientX - touchStartX.current;
              if (Math.abs(delta) > 40) shiftCover(delta < 0 ? 1 : -1);
              touchStartX.current = null;
            }}
          >
            <button
              type="button"
              onClick={() => shiftCover(-1)}
              aria-label="Previous hardware card"
              className="hidden md:flex absolute left-[4%] lg:left-[6%] top-1/2 -translate-y-1/2 z-[120] w-[52px] h-[52px] rounded-full bg-white hover:bg-[#003388] text-[#003388] hover:text-white shadow-lg items-center justify-center transition-all hover:scale-110 cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div
              className="relative"
              style={{
                width: `${cardWidth}px`,
                height: `${cardHeight}px`,
                transformStyle: 'preserve-3d',
              }}
            >
              {HERO_DEVICES.map((item, i) => {
                const diff = i - coverIdx;
                const absDiff = Math.abs(diff);
                const x = diff * spacing;
                const z = -absDiff * 240;
                const rotateY = diff * -32;
                const isVisible = 1 - absDiff * 0.3 > 0;
                const isActive = i === coverIdx;

                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      if (isActive) {
                        setLightboxTech(item);
                      } else {
                        setCoverIdx(i);
                      }
                    }}
                    className="absolute inset-0 bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-2xl cursor-pointer transition-all duration-700 flex flex-col"
                    style={{
                      transform: `translateX(${x}px) translateZ(${z}px) rotateY(${rotateY}deg)`,
                      opacity: isVisible ? 1 : 0,
                      zIndex: 100 - absDiff,
                      backfaceVisibility: 'hidden',
                      pointerEvents: isVisible ? 'auto' : 'none',
                    }}
                  >
                    <div className="flex-1 bg-white p-5 flex items-center justify-center overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <div className="px-4 py-3 bg-[#003388] text-white text-center">
                      <div className="font-display font-bold text-sm truncate">
                        {item.name}
                      </div>
                    </div>
                    <div
                      className="absolute inset-0 bg-black/30 transition-opacity duration-500 pointer-events-none"
                      style={{ opacity: isActive ? 0 : 1 }}
                    />
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => shiftCover(1)}
              aria-label="Next hardware card"
              className="hidden md:flex absolute right-[4%] lg:right-[6%] top-1/2 -translate-y-1/2 z-[120] w-[52px] h-[52px] rounded-full bg-white hover:bg-[#003388] text-[#003388] hover:text-white shadow-lg items-center justify-center transition-all hover:scale-110 cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 mt-6 flex-wrap">
            {HERO_DEVICES.map((item, i) => {
              const isActive = i === coverIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`View ${item.name}`}
                  onClick={() => setCoverIdx(i)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive ? 'w-8 bg-[#003388]' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox Modal on Active Gallery Card Click */}
      {lightboxTech && (
        <div
          className="fixed inset-0 z-[999] bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxTech(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-white p-6 aspect-video flex items-center justify-center border-b border-slate-100">
              <img
                src={lightboxTech.image}
                alt={lightboxTech.name}
                className="max-h-full max-w-full object-contain"
              />
              <button
                type="button"
                onClick={() => setLightboxTech(null)}
                aria-label="Close preview"
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center hover:bg-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#ff9f10]">
                {lightboxTech.categoryLabel}
              </span>
              <h3 className="font-display text-xl font-bold text-[#003388] mt-1">
                {lightboxTech.name}
              </h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                {lightboxTech.shortDescription}
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {lightboxTech.url && (
                  <a
                    href={lightboxTech.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-semibold text-white"
                    style={{
                      background: 'linear-gradient(135deg, #10b981 0%, #047857 100%)',
                    }}
                  >
                    <span>Open Website</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {lightboxTech.reportUrl && (
                  <a
                    href={lightboxTech.reportUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-semibold text-[#003388] bg-[#003388]/8 border border-[#003388]/20 hover:bg-[#003388] hover:text-white transition-colors"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Report</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
