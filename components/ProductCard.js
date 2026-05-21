import Link from 'next/link';
import Image from 'next/image';
import { MessageCircle } from 'lucide-react';

const CATEGORY_GRADIENTS = {
  'T-Shirt':  'from-zinc-900 via-zinc-800 to-zinc-900',
  'Shirt':    'from-stone-900 via-stone-800 to-stone-900',
  'Jeans':    'from-blue-950 via-blue-900 to-blue-950',
  'Hoodie':   'from-neutral-900 via-neutral-800 to-neutral-900',
  'Jacket':   'from-gray-900 via-gray-800 to-gray-900',
  'Trousers': 'from-slate-900 via-slate-800 to-slate-900',
};

const BADGE_STYLES = {
  Bestseller: 'bg-[#C9A84C] text-[#0A0A0A]',
  New:        'bg-white text-[#0A0A0A]',
  Trending:   'bg-violet-500 text-white',
  Premium:    'bg-[#9A7D2E] text-white',
  Popular:    'bg-blue-600 text-white',
};

const WA_BASE = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '919999999999'}`;

export default function ProductCard({ product }) {
  const gradient = CATEGORY_GRADIENTS[product.category] ?? 'from-zinc-900 to-zinc-800';
  const hasImage = product.images?.length > 0;
  const waLink   = `${WA_BASE}?text=${encodeURIComponent(`Hi Love Guru, I want to order the ${product.name}`)}`;

  return (
    <div className="product-card group">
      <Link href={`/products/${product.id}`} className="block">
        {/* Image area */}
        <div className={`aspect-[3/4] relative overflow-hidden bg-gradient-to-b ${gradient}`}>
          {hasImage && (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover product-img"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          )}

          {/* Badge */}
          {product.badge && (
            <span className={`absolute top-3 left-3 text-[10px] font-black px-2.5 py-1 tracking-[0.15em] uppercase ${BADGE_STYLES[product.badge] ?? 'bg-white/15 text-white'}`}>
              {product.badge}
            </span>
          )}

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-500 flex items-center justify-center">
            <span className="text-white text-[11px] font-bold tracking-[0.3em] uppercase opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
              View Product
            </span>
          </div>

          {/* Gold bottom bar */}
          <div className="absolute inset-x-0 bottom-0 h-0.5 bg-[#C9A84C] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
        </div>
      </Link>

      {/* Info */}
      <div className="pt-4 pb-5">
        <p className="text-[#C9A84C] text-[9px] font-bold tracking-[0.35em] uppercase mb-1.5">{product.category}</p>
        <Link href={`/products/${product.id}`}>
          <h3 className="text-white font-semibold text-base leading-snug mb-3 hover:text-[#C9A84C] transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Colors */}
        {product.colors?.length > 0 && (
          <div className="flex gap-1.5 mb-4 flex-wrap">
            {product.colors.slice(0, 3).map((c) => (
              <span key={c} className="text-[10px] text-white/35 border border-white/10 px-2 py-0.5">{c}</span>
            ))}
            {product.colors.length > 3 && <span className="text-[10px] text-white/25">+{product.colors.length - 3}</span>}
          </div>
        )}

        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 bg-[#C9A84C] text-[#0A0A0A] text-[10px] font-black py-3 tracking-[0.2em] uppercase hover:bg-[#E8D5A3] transition-colors"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          Order on WhatsApp
        </a>
      </div>
    </div>
  );
}
