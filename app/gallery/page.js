import CustomerLayout from '@/components/CustomerLayout';
import { MessageCircle } from 'lucide-react';

export const metadata = {
  title: 'Gallery — LOVE GURU',
  description: 'Browse the Love Guru style gallery.',
};

const GRADIENTS = [
  ['from-zinc-900 via-zinc-800 to-zinc-950', '3/4'],
  ['from-stone-900 via-stone-800 to-stone-950', '4/3'],
  ['from-neutral-900 via-neutral-800 to-neutral-950', '3/4'],
  ['from-slate-900 via-slate-800 to-slate-950', '4/5'],
  ['from-blue-950 via-blue-900 to-blue-950', '4/3'],
  ['from-gray-900 via-gray-800 to-gray-950', '3/4'],
  ['from-zinc-900 via-neutral-800 to-zinc-950', '4/5'],
  ['from-stone-900 via-neutral-800 to-stone-950', '3/4'],
  ['from-neutral-900 via-zinc-800 to-neutral-950', '4/3'],
];

export default function GalleryPage() {
  return (
    <CustomerLayout>
      <main className="bg-[#0A0A0A] min-h-screen pt-[72px]">

        <div className="py-16 px-6 text-center border-b border-white/5">
          <p className="text-[#C9A84C] text-[10px] font-bold tracking-[0.4em] uppercase mb-3">Style Lookbook</p>
          <h1 className="text-5xl font-black text-white mb-4" style={{ fontFamily: 'var(--font-playfair, Georgia, serif)' }}>
            Gallery
          </h1>
          <p className="text-white/30 text-lg">Editorial imagery — coming soon.</p>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-12 columns-2 md:columns-3 gap-4 space-y-4">
          {GRADIENTS.map(([g, aspect], i) => (
            <div key={i} className="break-inside-avoid overflow-hidden group">
              <div
                className={`bg-gradient-to-b ${g} flex items-center justify-center relative`}
                style={{ aspectRatio: aspect.replace('/', ' / ') }}
              >
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500" />
                <p className="text-white/10 text-xs font-mono">Add image</p>
                <div className="absolute inset-0 border border-[#C9A84C]/0 group-hover:border-[#C9A84C]/20 transition-all duration-500" />
              </div>
            </div>
          ))}
        </div>

        <div className="text-center pb-20 px-6">
          <a
            href="https://wa.me/919999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#C9A84C] text-[#0A0A0A] font-black px-8 py-4 text-xs tracking-[0.2em] uppercase hover:bg-[#E8D5A3] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Order Any Style
          </a>
        </div>
      </main>
    </CustomerLayout>
  );
}
