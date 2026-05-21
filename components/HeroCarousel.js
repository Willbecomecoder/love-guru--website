'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';

const SLIDES = [
  {
    id: 1,
    collection: 'Midnight Collection',
    tagline: 'When darkness is the aesthetic.',
    sub: 'Black Series',
    cta: 'Explore Collection',
    gradient: 'from-[#0A0A0A] via-[#111111] to-[#1A1A0A]',
    accent: '#C9A84C',
    wa: 'Hi Love Guru, I want to explore the Midnight Collection.',
  },
  {
    id: 2,
    collection: 'Urban Noir',
    tagline: 'The city is your runway.',
    sub: 'Street Authority',
    cta: 'Shop the Drop',
    gradient: 'from-[#0D0D14] via-[#111120] to-[#0A0A0A]',
    accent: '#8B9CF4',
    wa: 'Hi Love Guru, I want to explore Urban Noir.',
  },
  {
    id: 3,
    collection: 'Silent Luxury',
    tagline: "Confidence doesn't need volume.",
    sub: 'The Essentials Edit',
    cta: 'Discover Essentials',
    gradient: 'from-[#14100A] via-[#1E1810] to-[#0A0A0A]',
    accent: '#E8D5A3',
    wa: 'Hi Love Guru, I want to explore Silent Luxury.',
  },
  {
    id: 4,
    collection: 'Ivory Drop',
    tagline: 'Light is the new statement.',
    sub: "New Season '25",
    cta: 'See New Arrivals',
    gradient: 'from-[#1A1A1A] via-[#242424] to-[#0A0A0A]',
    accent: '#F5F0E8',
    wa: "Hi Love Guru, I want to see the Ivory Drop from New Season '25.",
  },
  {
    id: 5,
    collection: 'Tokyo Street',
    tagline: 'Eastern edge. Western precision.',
    sub: 'Korean Collection',
    cta: 'Order on WhatsApp',
    gradient: 'from-[#0A0A14] via-[#0D0D1E] to-[#0A0A0A]',
    accent: '#A78BFA',
    wa: 'Hi Love Guru, I want to explore the Tokyo Street collection.',
  },
];

const WA_BASE = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '919999999999'}`;

export default function HeroCarousel() {
  const [active, setActive]       = useState(0);
  const [prev, setPrev]           = useState(null);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward
  const [dragging, setDragging]   = useState(false);
  const startX = useRef(0);
  const intervalRef = useRef(null);

  const go = useCallback(
    (idx) => {
      const next = (idx + SLIDES.length) % SLIDES.length;
      setDirection(next > active || (active === SLIDES.length - 1 && next === 0) ? 1 : -1);
      setPrev(active);
      setActive(next);
    },
    [active]
  );

  const next = useCallback(() => go(active + 1), [active, go]);
  const prev_ = useCallback(() => go(active - 1), [active, go]);

  /* Auto-advance */
  useEffect(() => {
    intervalRef.current = setInterval(next, 4000);
    return () => clearInterval(intervalRef.current);
  }, [next]);

  /* Touch / swipe */
  const onTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
    clearInterval(intervalRef.current);
  };
  const onTouchEnd = (e) => {
    const delta = startX.current - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 40) delta > 0 ? next() : prev_();
    intervalRef.current = setInterval(next, 4000);
  };

  /* Mouse drag */
  const onMouseDown = (e) => { startX.current = e.clientX; setDragging(false); };
  const onMouseMove = (e) => { if (Math.abs(e.clientX - startX.current) > 5) setDragging(true); };
  const onMouseUp   = (e) => {
    if (!dragging) return;
    const delta = startX.current - e.clientX;
    if (Math.abs(delta) > 40) delta > 0 ? next() : prev_();
  };

  const slide = SLIDES[active];

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ height: '100svh', minHeight: 600, maxHeight: 1000 }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
    >
      {/* Slides */}
      {SLIDES.map((s, i) => {
        const isCurrent = i === active;
        const isPrev    = i === prev;
        const show      = isCurrent || isPrev;
        if (!show) return null;

        return (
          <div
            key={s.id}
            className="absolute inset-0"
            style={{
              background: `radial-gradient(ellipse at 30% 60%, ${s.accent}18 0%, transparent 60%), linear-gradient(160deg, ${s.gradient.replace('from-','').replace('via-','').replace('to-','').split(' ').join(', ')})`,
              zIndex: isCurrent ? 2 : 1,
              transition: isCurrent
                ? 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
                : 'opacity 0.5s ease',
              opacity: isCurrent ? 1 : 0,
              transform: isCurrent
                ? 'translateX(0)'
                : `translateX(${direction > 0 ? '-4%' : '4%'})`,
            }}
          >
            {/* Gradient bg */}
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(135deg, ${s.gradient.split(' ')[0].replace('from-','').replace('[','').replace(']','')}, #0A0A0A)`,
              }}
            />

            {/* Subtle noise texture overlay */}
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                backgroundSize: '200px',
              }}
            />

            {/* Large ambient glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `radial-gradient(ellipse 80% 80% at 20% 50%, ${s.accent}12, transparent)`,
              }}
            />

            {/* Fine grid lines */}
            <div
              className="absolute inset-0 opacity-[0.04] pointer-events-none"
              style={{
                backgroundImage: `linear-gradient(${s.accent}55 1px, transparent 1px), linear-gradient(90deg, ${s.accent}55 1px, transparent 1px)`,
                backgroundSize: '100px 100px',
              }}
            />
          </div>
        );
      })}

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-8 lg:px-16 w-full pt-[72px]">

          {/* Glassmorphism card */}
          <div
            className="max-w-2xl"
            style={{
              animation: 'fadeInUp 0.8s ease both',
              animationDelay: '0.1s',
            }}
          >
            {/* Collection badge */}
            <div
              className="inline-flex items-center gap-2.5 mb-8 px-4 py-2"
              style={{
                background: `${slide.accent}15`,
                border: `1px solid ${slide.accent}35`,
                borderRadius: 2,
                backdropFilter: 'blur(12px)',
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: slide.accent, boxShadow: `0 0 8px ${slide.accent}` }}
              />
              <span
                className="text-[10px] font-bold tracking-[0.35em] uppercase"
                style={{ color: slide.accent }}
              >
                {slide.sub}
              </span>
            </div>

            {/* Collection name */}
            <h1
              className="font-black leading-[0.92] text-white mb-6"
              style={{
                fontFamily: 'var(--font-playfair, Georgia, serif)',
                fontSize: 'clamp(52px, 7vw, 96px)',
                textShadow: `0 0 80px ${slide.accent}20`,
              }}
            >
              {slide.collection}
            </h1>

            {/* Tagline */}
            <p
              className="text-white/50 mb-10 leading-relaxed"
              style={{ fontSize: 'clamp(16px, 2vw, 22px)' }}
            >
              {slide.tagline}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={`${WA_BASE}?text=${encodeURIComponent(slide.wa)}`}
                target="_blank"
                rel="noopener noreferrer"
                draggable={false}
                className="inline-flex items-center gap-2.5 text-[#0A0A0A] font-black text-[11px] px-8 py-4 tracking-[0.2em] uppercase transition-all duration-300"
                style={{
                  background: slide.accent,
                  boxShadow: `0 8px 32px ${slide.accent}30`,
                }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 12px 40px ${slide.accent}50`; }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = `0 8px 32px ${slide.accent}30`; }}
              >
                <MessageCircle className="w-4 h-4" />
                {slide.cta}
              </a>

              <a
                href="/products"
                draggable={false}
                className="inline-flex items-center gap-2 text-white/60 font-bold text-[11px] px-8 py-4 tracking-[0.2em] uppercase transition-colors border border-white/15 hover:border-white/35 hover:text-white"
              >
                Browse All
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Arrow navigation */}
      <button
        onClick={prev_}
        aria-label="Previous"
        className="absolute left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 flex items-center justify-center border border-white/15 text-white/40 hover:border-white/50 hover:text-white transition-all duration-200 bg-black/20 backdrop-blur-sm"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        aria-label="Next"
        className="absolute right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 flex items-center justify-center border border-white/15 text-white/40 hover:border-white/50 hover:text-white transition-all duration-200 bg-black/20 backdrop-blur-sm"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {SLIDES.map((s, i) => (
          <button
            key={s.id}
            onClick={() => go(i)}
            aria-label={`Slide ${i + 1}`}
            className="h-0.5 transition-all duration-500"
            style={{
              width: i === active ? 32 : 12,
              background: i === active ? SLIDES[active].accent : 'rgba(255,255,255,0.25)',
            }}
          />
        ))}
      </div>

      {/* Slide counter */}
      <div className="absolute bottom-8 right-8 z-20 hidden md:flex items-center gap-2 text-white/25 text-xs font-mono">
        <span className="text-white/60">{String(active + 1).padStart(2, '0')}</span>
        <span>/</span>
        <span>{String(SLIDES.length).padStart(2, '0')}</span>
      </div>
    </section>
  );
}
