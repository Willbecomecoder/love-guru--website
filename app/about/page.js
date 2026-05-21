import CustomerLayout from '@/components/CustomerLayout';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';

export const metadata = {
  title: 'About — LOVE GURU',
  description: 'The story behind Love Guru — premium men\'s fashion for those who demand more.',
};

export default function AboutPage() {
  return (
    <CustomerLayout>
      <main className="bg-[#0A0A0A] min-h-screen pt-[72px]">

        {/* Hero */}
        <section className="py-24 lg:py-36 px-6 border-b border-white/5">
          <div className="max-w-5xl mx-auto">
            <p className="text-[#C9A84C] text-[10px] font-bold tracking-[0.4em] uppercase mb-6">Our Story</p>
            <h1
              className="text-5xl lg:text-7xl font-black text-white leading-tight mb-8 max-w-3xl"
              style={{ fontFamily: 'var(--font-playfair, Georgia, serif)' }}
            >
              Fashion as a<br />
              <em className="text-[#C9A84C] not-italic">statement.</em>
            </h1>
            <p className="text-white/40 text-xl leading-relaxed max-w-2xl">
              Love Guru was built for the man who understands that what you wear speaks before you do. We curate premium menswear for those who value quality, intention, and effortless style.
            </p>
          </div>
        </section>

        {/* Philosophy */}
        <section className="py-24 px-6 bg-[#F5F0E8]">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#9A7D2E] text-[10px] font-bold tracking-[0.4em] uppercase mb-4">Our Philosophy</p>
              <h2
                className="text-4xl font-black text-[#0A0A0A] mb-6 leading-tight"
                style={{ fontFamily: 'var(--font-playfair, Georgia, serif)' }}
              >
                No gimmicks.<br />No fast fashion.
              </h2>
              <p className="text-[#555] text-lg leading-relaxed mb-4">
                Every piece in the Love Guru collection is chosen with intention. Premium fabrics, considered silhouettes, and the kind of quality you feel the moment you put it on.
              </p>
              <p className="text-[#777] leading-relaxed">
                We don&apos;t follow trends. We set the standard for how a modern man should dress — with confidence, with care, and with absolutely no compromise.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { val: '8+',   label: 'Signature Pieces'  },
                { val: '4',    label: 'Collections'        },
                { val: '100%', label: 'Premium Quality'    },
                { val: 'WA',   label: 'Direct Ordering'    },
              ].map(({ val, label }) => (
                <div key={label} className="bg-white p-8 border border-[#E8E0D0]">
                  <p className="text-4xl font-black text-[#C9A84C] mb-1" style={{ fontFamily: 'var(--font-playfair, Georgia, serif)' }}>
                    {val}
                  </p>
                  <p className="text-[#888] text-xs tracking-wider">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-6">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-black text-white mb-4" style={{ fontFamily: 'var(--font-playfair, Georgia, serif)' }}>
              Ready to elevate your wardrobe?
            </h2>
            <p className="text-white/35 mb-8">Browse the collection or message us directly on WhatsApp.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products"
                className="inline-flex items-center justify-center px-8 py-4 bg-[#C9A84C] text-[#0A0A0A] font-black text-[11px] tracking-[0.2em] uppercase hover:bg-[#E8D5A3] transition-colors"
              >
                Browse Collection
              </Link>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/15 text-white/60 font-bold text-[11px] tracking-[0.2em] uppercase hover:border-[#25D366]/40 hover:text-white/80 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </section>

      </main>
    </CustomerLayout>
  );
}
