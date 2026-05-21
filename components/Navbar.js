'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, MessageCircle } from 'lucide-react';

const NAV_LINKS = [
  { href: '/products',    label: 'Shop'        },
  { href: '/collections', label: 'Collections' },
  { href: '/about',       label: 'About'       },
  { href: '/contact',     label: 'Contact'     },
];

const WA_LINK = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '919999999999'}?text=${encodeURIComponent('Hi Love Guru, I would like to browse your collection.')}`;

/* ── Logo mark ─────────────────────────────────── */
export function LogoFull({ dark = false }) {
  const text = dark ? 'text-[#0A0A0A]' : 'text-white';
  const sub  = dark ? 'text-[#9A7D2E]' : 'text-[#C9A84C]';

  return (
    <Link href="/" className="flex items-center gap-3 select-none group" aria-label="Love Guru Home">
      {/* Monogram */}
      <div
        className="w-9 h-9 rounded-sm flex items-center justify-center border border-[#C9A84C]/50 group-hover:border-[#C9A84C] transition-colors duration-300"
        style={{ background: 'linear-gradient(135deg, #1A1400, #0A0A0A)' }}
      >
        <span
          className="text-[#C9A84C] font-black text-lg leading-none"
          style={{ fontFamily: 'var(--font-playfair, Georgia, serif)', letterSpacing: '-0.04em' }}
        >
          LG
        </span>
      </div>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-black tracking-[0.25em] text-sm ${text}`}
          style={{ fontFamily: 'var(--font-geist-sans, sans-serif)' }}
        >
          LOVE GURU
        </span>
        <span
          className={`text-[11px] ${sub} mt-0.5`}
          style={{ fontFamily: 'var(--font-dancing, cursive)' }}
        >
          Luxury Men&apos;s Fashion
        </span>
      </div>
    </Link>
  );
}

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-400 ${
        scrolled
          ? 'bg-[#0A0A0A]/97 backdrop-blur-md border-b border-white/6 shadow-xl shadow-black/40'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between">

        <LogoFull />

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map(({ href, label }) => {
            const active = pathname === href || (href !== '/' && pathname.startsWith(href));
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`text-[11px] font-semibold tracking-[0.25em] uppercase transition-colors duration-200 relative group ${
                    active ? 'text-[#C9A84C]' : 'text-white/60 hover:text-white'
                  }`}
                >
                  {label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-[#C9A84C] transition-all duration-300 ${
                      active ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#C9A84C] text-[#0A0A0A] text-[11px] font-black px-5 py-2.5 rounded-none hover:bg-[#E8D5A3] transition-colors tracking-[0.2em] uppercase"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            Order Now
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-white/60 hover:text-white transition-colors"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          className="md:hidden bg-[#0A0A0A]/99 backdrop-blur-md border-t border-white/6"
          style={{ animation: 'slideDown 0.2s ease both' }}
        >
          <ul className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-1">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="block py-3.5 text-sm font-semibold tracking-[0.2em] uppercase text-white/60 hover:text-white border-b border-white/5 transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
            <li className="pt-5">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#C9A84C] text-[#0A0A0A] text-xs font-black px-6 py-3.5 tracking-[0.2em] uppercase"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Order on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
