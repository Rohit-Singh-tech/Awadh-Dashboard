import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  HERO_SLIDES,
  PORTFOLIO_SNAPSHOT,
  SUPPORTED_BY_LOGOS,
  SUPPORTED_BY_SLIDES,
  AWADH_ACCOLADES,
} from '../data/siteContent';

export default function HeroSection() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [supSlideIdx, setSupSlideIdx] = useState(0);
  const [accoladeIdx, setAccoladeIdx] = useState(2);
  const [lightboxSrc, setLightboxSrc] = useState(null);
  const [screenW, setScreenW] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );
  const touchStartX = useRef(null);

  useEffect(() => {
    const id = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setSupSlideIdx((prev) => (prev + 1) % SUPPORTED_BY_SLIDES.length);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setAccoladeIdx((prev) => (prev + 1) % AWADH_ACCOLADES.length);
    }, 4200);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onResize = () => setScreenW(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const prevSlide = () =>
    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () =>
    setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);

  const shiftAccolade = (dir) => {
    setAccoladeIdx(
      (prev) => (prev + dir + AWADH_ACCOLADES.length) % AWADH_ACCOLADES.length
    );
  };

  const spacing = screenW < 480 ? 85 : screenW < 768 ? 115 : 180;
  const cardWidth = screenW < 480 ? 200 : screenW < 768 ? 240 : 300;
  const cardHeight = screenW < 480 ? 280 : screenW < 768 ? 340 : 420;

  return (
    <section id="home" className="bg-white">
      {/* 1. Official Full-Width Banner Carousel */}
      <div className="relative w-full bg-slate-100 overflow-hidden">
        <div className="relative w-full aspect-[16/7] sm:aspect-[16/5.6] max-h-[520px] bg-slate-900">
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={slide.src}
              className={`absolute inset-0 transition-opacity duration-700 ${idx === slideIdx ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
              <div className="absolute bottom-4 sm:bottom-8 left-4 sm:left-10 right-4 sm:right-10 max-w-4xl">
                <span className="inline-block px-3 py-1 rounded bg-[#ff9f10] text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-2">
                  Awadh Dashboard • IIT Ropar TIF
                </span>
                <h1 className="font-display text-lg sm:text-3xl lg:text-4xl font-extrabold text-white drop-shadow-md">
                  {slide.caption}
                </h1>
              </div>
            </div>
          ))}

          {/* Carousel Controls */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/45 hover:bg-[#ff9f10] text-white flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/45 hover:bg-[#ff9f10] text-white flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-3 right-4 sm:right-8 z-20 flex items-center gap-1.5">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.src}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setSlideIdx(idx)}
                className={`h-2 rounded-full transition-all ${idx === slideIdx ? 'w-6 bg-[#ff9f10]' : 'w-2 bg-white/60'
                  }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* 2. Snapshot of Portfolio (Exact 12-item grid with official 75x75 PNG icons) */}
      <div className="py-12 sm:py-16 bg-[#f8fafc] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#003388]">
              Snapshot of Portfolio
            </h2>
            <div className="w-16 h-1 bg-[#ff9f10] mx-auto mt-3 rounded-full" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {PORTFOLIO_SNAPSHOT.map((item) => (
              <div
                key={item.label}
                className="bg-white rounded-xl border border-slate-200/90 p-4 sm:p-5 flex items-center gap-3.5 shadow-xs hover:shadow-md hover:border-[#003388]/30 transition-all"
              >
                <img
                  src={item.icon}
                  alt={item.label}
                  className="w-12 h-12 sm:w-14 sm:h-14 object-contain shrink-0"
                />
                <div className="min-w-0">
                  <div className="font-display text-lg sm:text-2xl font-extrabold text-[#003388] leading-tight">
                    {item.value}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-slate-600 mt-0.5 leading-snug">
                    {item.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Supported By (Balanced, Stylish Institutional Showcase) */}
      <div className="py-14 sm:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#003388]/8 text-[#003388] mb-2">
              Institutional Backing
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#003388]">
              Supported By
            </h2>
            <div className="w-16 h-1 bg-[#ff9f10] mx-auto mt-3 rounded-full" />
          </div>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch max-w-6xl mx-auto">
            {/* Left: Stylish Interactive Supporter Cards */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-3">
              {SUPPORTED_BY_LOGOS.map((logo, idx) => {
                const isSelected = supSlideIdx === idx;
                return (
                  <button
                    key={logo.src}
                    type="button"
                    onClick={() => setSupSlideIdx(idx)}
                    className={`w-full flex-1 text-left rounded-2xl border p-3.5 sm:p-4 flex items-center gap-4 transition-all duration-300 cursor-pointer group ${isSelected
                      ? 'bg-gradient-to-r from-[#003388]/[0.06] via-white to-[#ff9f10]/[0.06] border-[#003388]/40 shadow-md translate-x-1'
                      : 'bg-[#f8fafc] border-slate-200/90 hover:bg-white hover:border-[#ff9f10]/60 hover:shadow-sm'
                      }`}
                  >
                    <div
                      className={`w-16 h-14 sm:w-20 sm:h-16 rounded-xl bg-white border p-2 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${isSelected ? 'border-[#ff9f10]/60 shadow-xs' : 'border-slate-200/80'
                        }`}
                    >
                      <img
                        src={logo.src}
                        alt={logo.name}
                        className="max-h-11 sm:max-h-12 w-auto object-contain"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3
                        className={`font-display font-bold text-sm sm:text-base transition-colors ${isSelected
                          ? 'text-[#003388]'
                          : 'text-slate-800 group-hover:text-[#003388]'
                          }`}
                      >
                        {logo.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 mt-0.5 line-clamp-1">
                        {logo.role}
                      </p>
                    </div>

                    <span
                      className={`w-2.5 h-2.5 rounded-full shrink-0 transition-all ${isSelected
                        ? 'bg-[#ff9f10] ring-4 ring-[#ff9f10]/20'
                        : 'bg-slate-300 group-hover:bg-[#003388]/40'
                        }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right: Official Supported By Showcase Frame (Equal Height) */}
            <div className="lg:col-span-5 flex">
              <div className="relative w-full min-h-[420px] lg:min-h-full h-full rounded-3xl overflow-hidden bg-white shadow-2xl shadow-slate-900/12 border border-slate-200/90">
                {SUPPORTED_BY_SLIDES.map((slide, idx) => (
                  <div
                    key={slide.src}
                    className={`absolute inset-0 transition-all duration-700 ${idx === supSlideIdx
                      ? 'opacity-100 scale-100 z-10'
                      : 'opacity-0 scale-105 z-0 pointer-events-none'
                      }`}
                  >
                    <img
                      src={slide.src}
                      alt={slide.alt}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-6 pt-20 bg-gradient-to-t from-[#061326]/90 via-[#061326]/45 to-transparent">
                      <span className="inline-block px-2.5 py-0.5 rounded bg-[#ff9f10] text-white text-[10px] font-bold uppercase tracking-wider mb-1.5">
                        iHub – AWaDH
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                        {slide.caption}
                      </h3>
                    </div>
                  </div>
                ))}

                {/* Prev/Next Mini Arrows */}
                <button
                  type="button"
                  aria-label="Previous supporter"
                  onClick={() =>
                    setSupSlideIdx(
                      (prev) => (prev - 1 + SUPPORTED_BY_SLIDES.length) % SUPPORTED_BY_SLIDES.length
                    )
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-[#003388] text-[#003388] hover:text-white shadow-md flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next supporter"
                  onClick={() =>
                    setSupSlideIdx((prev) => (prev + 1) % SUPPORTED_BY_SLIDES.length)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-[#003388] text-[#003388] hover:text-white shadow-md flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>

                {/* Pagination Dots */}
                <div className="absolute bottom-6 right-6 z-20 flex items-center gap-1.5">
                  {SUPPORTED_BY_SLIDES.map((s, idx) => (
                    <button
                      key={s.src}
                      type="button"
                      aria-label={`Supporter slide ${idx + 1}`}
                      onClick={() => setSupSlideIdx(idx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${idx === supSlideIdx ? 'w-6 bg-[#ff9f10]' : 'w-2 bg-white/60 hover:bg-white'
                        }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. AWaDH Accolades (Exact 3D Coverflow Carousel from ihub-awadh.in) */}
      <div className="py-14 sm:py-20 bg-[#f8fafc] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-center text-[#1e293b] tracking-tight mb-10 sm:mb-12">
            AWaDH Accolades
          </h2>

          {/* 3D Theatre Stage */}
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
              if (Math.abs(delta) > 40) shiftAccolade(delta < 0 ? 1 : -1);
              touchStartX.current = null;
            }}
          >
            {/* Left Button */}
            <button
              type="button"
              onClick={() => shiftAccolade(-1)}
              aria-label="Previous accolade"
              className="hidden md:flex absolute left-[4%] lg:left-[6%] top-1/2 -translate-y-1/2 z-[120] w-[52px] h-[52px] rounded-full bg-white hover:bg-[#004aad] text-[#004aad] hover:text-white shadow-lg items-center justify-center transition-all hover:scale-110 cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* 3D Track */}
            <div
              className="relative"
              style={{
                width: `${cardWidth}px`,
                height: `${cardHeight}px`,
                transformStyle: 'preserve-3d',
              }}
            >
              {AWADH_ACCOLADES.map((item, i) => {
                const diff = i - accoladeIdx;
                const absDiff = Math.abs(diff);
                const x = diff * spacing;
                const z = -absDiff * 250;
                const rotateY = diff * -35;
                const isVisible = 1 - absDiff * 0.3 > 0;
                const isActive = i === accoladeIdx;

                return (
                  <div
                    key={item.src}
                    onClick={() => {
                      if (isActive) {
                        setLightboxSrc(item.src);
                      } else {
                        setAccoladeIdx(i);
                      }
                    }}
                    className="absolute inset-0 bg-white rounded-3xl overflow-hidden border border-black/5 shadow-2xl cursor-pointer transition-all duration-700"
                    style={{
                      transform: `translateX(${x}px) translateZ(${z}px) rotateY(${rotateY}deg)`,
                      opacity: isVisible ? 1 : 0,
                      zIndex: 100 - absDiff,
                      backfaceVisibility: 'hidden',
                      pointerEvents: isVisible ? 'auto' : 'none',
                    }}
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="w-full h-full object-cover block"
                    />
                    <div
                      className="absolute inset-0 bg-black/40 transition-opacity duration-500 pointer-events-none"
                      style={{ opacity: isActive ? 0 : 1 }}
                    />
                  </div>
                );
              })}
            </div>

            {/* Right Button */}
            <button
              type="button"
              onClick={() => shiftAccolade(1)}
              aria-label="Next accolade"
              className="hidden md:flex absolute right-[4%] lg:right-[6%] top-1/2 -translate-y-1/2 z-[120] w-[52px] h-[52px] rounded-full bg-white hover:bg-[#004aad] text-[#004aad] hover:text-white shadow-lg items-center justify-center transition-all hover:scale-110 cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Pagination Dots */}
          <div className="flex items-center justify-center gap-3 mt-6 sm:mt-8">
            {AWADH_ACCOLADES.map((item, i) => {
              const isActive = i === accoladeIdx;
              return (
                <button
                  key={item.src}
                  type="button"
                  aria-label={`View accolade ${i + 1}`}
                  onClick={() => setAccoladeIdx(i)}
                  className={`h-3 rounded-full transition-all duration-300 cursor-pointer ${isActive
                    ? 'w-9 bg-[#004aad]'
                    : 'w-3 bg-slate-300 hover:bg-slate-400'
                    }`}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox Modal when clicking active Accolade card */}
      {lightboxSrc && (
        <div
          className="fixed inset-0 z-[999] bg-black/92 flex items-center justify-center p-4 cursor-zoom-out"
          onClick={() => setLightboxSrc(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxSrc(null)}
            aria-label="Close accolade preview"
            className="absolute top-5 right-6 text-white hover:text-[#ff9f10] transition-colors cursor-pointer"
          >
            <X className="w-9 h-9" />
          </button>
          <img
            src={lightboxSrc}
            alt="AWaDH Accolade Full View"
            className="max-w-[95%] max-h-[90vh] object-contain rounded-xl shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}
