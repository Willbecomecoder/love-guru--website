import Link from 'next/link';
import { MessageCircle, MapPin, Clock, Phone, Camera } from 'lucide-react';
import { LogoFull } from '@/components/Navbar';

const LINKS = {
  Shop: [
    { href: '/products',              label: 'All Products'   },
    { href: '/collections/black-series', label: 'Black Series' },
    { href: '/collections/essentials',   label: 'Essentials'   },
    { href: '/collections/streetwear',   label: 'Street Authority' },
    { href: '/collections/new-season',   label: "New Season '25" },
  ],
  Info: [
    { href: '/about',   label: 'About Us'   },
    { href: '/contact', label: 'Contact'    },
    { href: '/gallery', label: 'Gallery'    },
  ],
};

const WA = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '919999999999'}?text=${encodeURIComponent('Hi Love Guru, I want to browse your collection.')}`;

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-10">

        {/* Top */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <LogoFull />
            </div>
            <p className="text-white/35 text-sm leading-relaxed max-w-[300px] mb-8">
              Premium men&apos;s fashion — crafted for those who understand that style is a language.
              Browse the collection. Order on WhatsApp. Delivered to your door.
            </p>
            <div className="flex gap-3">
              <a
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 border border-white/10 flex items-center justify-center text-white/40 hover:text-[#25D366] hover:border-[#25D366]/40 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 border border-white/10 flex items-center justify-center text-white/40 hover:text-[#C9A84C] hover:border-[#C9A84C]/40 transition-all"
              >
                <Camera className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(LINKS).map(([heading, items]) => (
            <div key={heading}>
              <h4 className="text-white font-bold text-[10px] tracking-[0.35em] uppercase mb-5">{heading}</h4>
              <ul className="space-y-3">
                {items.map(({ href, label }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-white/35 text-sm hover:text-[#C9A84C] transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#C9A84C]/20 to-transparent mb-8" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-white/20 text-xs tracking-wide">
          <p>© {new Date().getFullYear()} LOVE GURU. All rights reserved.</p>
          <p
            className="text-[#C9A84C]/30 text-sm"
            style={{ fontFamily: 'var(--font-dancing, cursive)' }}
          >
            Luxury Men&apos;s Fashion
          </p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-[#C9A84C] transition-colors">Privacy</Link>
            <Link href="/terms"   className="hover:text-[#C9A84C] transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
