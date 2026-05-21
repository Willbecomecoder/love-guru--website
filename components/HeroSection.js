import Link from 'next/link';
import { ArrowRight, Sparkles, ChevronDown, Star } from 'lucide-react';

const STATS = [
  { value: '500+', label: 'Men\'s Styles'     },
  { value: '100%', label: 'Premium Fabrics'   },
  { value: '24/7', label: 'WhatsApp Support'  },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-black overflow-hidden flex items-center">

      {/* ── Background: subtle gold grid ── */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(212,175,55,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(212,175,55,1) 1px, transparent 1px)
          `,
          backgroundSize: '72px 72px',
        }}
      />

      {/* ── Background: ambient gold glows ── */}
      <div className="absolute top-[-10%] right-[-5%] w-[700px] h-[700px] rounded-full bg-[#D4AF37]/6 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-15%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#D4AF37]/4 blur-[110px] pointer-events-none" />

      {/* ── Main content ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 pt-[70px]">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-screen py-20 lg:py-28">

          {/* Left — copy */}
          <div className="flex flex-col justify-center">

            {/* Badge */}
            <div className="inline-flex items-center gap-2.5 border border-[#D4AF37]/40 bg-[#D4AF37]/6 rounded-full px-5 py-2 mb-8 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
              <span className="text-[#D4AF37] text-[11px] font-bold tracking-[0.25em] uppercase">
                Premium Men&apos;s Fashion
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-black leading-[0.88] tracking-tight mb-7">
              <span className="block text-white text-6xl sm:text-7xl lg:text-7xl xl:text-[88px]">Redefine</span>
              <span
                className="block text-6xl sm:text-7xl lg:text-7xl xl:text-[88px]"
                style={{
                  background: 'linear-gradient(100deg, #9A7D1E 0%, #D4AF37 35%, #F5D06A 55%, #D4AF37 75%, #9A7D1E 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Your Style.
              </span>
              <span className="block text-white text-5xl sm:text-6xl lg:text-6xl xl:text-7xl mt-2">Try Before</span>
              <span className="block text-white/25 text-5xl sm:text-6xl lg:text-6xl xl:text-7xl">You Order.</span>
            </h1>

            {/* Subheading */}
            <p className="text-white/50 text-lg leading-relaxed mb-10 max-w-[420px]">
              Browse our exclusive men&apos;s collection, pick any outfit, and see exactly how it looks on you —
              powered by Claude AI. Order directly via WhatsApp.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-14">
              <Link
                href="/products"
                className="group inline-flex items-center justify-center gap-2.5 bg-[#D4AF37] text-black font-black px-8 py-4 rounded-full hover:bg-[#F5D06A] transition-all duration-300 text-[12px] tracking-[0.2em] uppercase shadow-xl shadow-[#D4AF37]/20"
              >
                View Collection
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/virtual-tryon"
                className="inline-flex items-center justify-center gap-2.5 border border-[#D4AF37]/50 text-[#D4AF37] font-bold px-8 py-4 rounded-full hover:bg-[#D4AF37]/8 hover:border-[#D4AF37] transition-all duration-300 text-[12px] tracking-[0.2em] uppercase"
              >
                <Sparkles className="w-4 h-4" />
                Try On Now
              </Link>
            </div>

            {/* Stats row */}
            <div className="flex items-center gap-8 flex-wrap">
              {STATS.map((s, i) => (
                <div key={i} className="flex items-center gap-8">
                  {i > 0 && <div className="w-px h-8 bg-white/10" />}
                  <div>
                    <p className="text-2xl font-black text-white">{s.value}</p>
                    <p className="text-white/35 text-[11px] tracking-wide mt-0.5">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — visual card */}
          <div className="relative hidden lg:flex justify-center items-center">

            {/* Decorative concentric rings */}
            <div className="absolute w-[520px] h-[520px] rounded-full border border-[#D4AF37]/8" />
            <div className="absolute w-[420px] h-[420px] rounded-full border border-[#D4AF37]/12" />

            {/* Fashion image frame */}
            <div className="relative w-[370px] h-[495px] rounded-[32px] overflow-hidden border border-[#D4AF37]/25 shadow-2xl shadow-black">

              {/* Gradient placeholder (replace src with real hero image) */}
              <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-[#0E0E0E] to-black" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#D4AF37]/8 via-transparent to-transparent" />

              {/* Placeholder label */}
              <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
                <div className="w-20 h-20 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/25 flex items-center justify-center mb-4">
                  <Sparkles className="w-9 h-9 text-[#D4AF37]/55" />
                </div>
                <p className="text-[#D4AF37]/45 text-sm font-medium">Add hero model image</p>
                <p className="text-white/15 text-[11px] font-mono mt-2">public/images/hero-model.jpg</p>
              </div>

              {/* Bottom gradient fade */}
              <div className="absolute bottom-0 inset-x-0 h-[45%] bg-gradient-to-t from-black via-black/50 to-transparent" />

              {/* AI style analysis card */}
              <div className="absolute bottom-5 left-4 right-4 bg-black/85 backdrop-blur-md border border-[#D4AF37]/30 rounded-2xl p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#9A7D1E] flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5 text-black" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-bold">AI Style Analysis</p>
                    <p className="text-[#D4AF37] text-[11px] mt-0.5">Excellent match · Royal Sherwani</p>
                  </div>
                  <div className="text-3xl font-black text-[#D4AF37] leading-none tabular-nums">92</div>
                </div>
                <div className="mt-3 h-1.5 bg-white/8 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#D4AF37] to-[#F5D06A] rounded-full"
                    style={{ width: '92%' }}
                  />
                </div>
              </div>
            </div>

            {/* Floating reviews badge — top left */}
            <div className="absolute top-10 -left-6 bg-black/90 border border-[#D4AF37]/30 rounded-2xl px-4 py-3 backdrop-blur-sm shadow-xl">
              <div className="flex gap-0.5 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 text-[#D4AF37] fill-[#D4AF37]" />
                ))}
              </div>
              <p className="text-white text-sm font-black">4.9 / 5.0</p>
              <p className="text-white/35 text-[11px]">2,000+ reviews</p>
            </div>

            {/* Floating new arrivals badge — top right */}
            <div className="absolute top-28 -right-4 bg-[#D4AF37] text-black text-[10px] font-black px-4 py-2 rounded-full tracking-[0.2em] uppercase shadow-lg shadow-[#D4AF37]/30">
              New Arrivals ✦
            </div>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none">
        <span className="text-white/20 text-[10px] tracking-[0.35em] uppercase">Scroll</span>
        <ChevronDown className="w-4 h-4 text-white/20 animate-bounce" />
      </div>
    </section>
  );
}
