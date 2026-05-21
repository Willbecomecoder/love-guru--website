import CustomerLayout from '@/components/CustomerLayout';
import { getProducts, getProductById, getCollectionBySlug } from '@/lib/db';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { MessageCircle, ArrowLeft } from 'lucide-react';
import ProductCard from '@/components/ProductCard';

const CATEGORY_GRADIENTS = {
  'T-Shirt':  'from-zinc-900 via-zinc-800 to-zinc-900',
  'Shirt':    'from-stone-900 via-stone-800 to-stone-900',
  'Jeans':    'from-blue-950 via-blue-900 to-blue-950',
  'Hoodie':   'from-neutral-900 via-neutral-800 to-neutral-900',
  'Jacket':   'from-gray-900 via-gray-800 to-gray-900',
  'Trousers': 'from-slate-900 via-slate-800 to-slate-900',
};

export async function generateStaticParams() {
  return getProducts().map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = getProductById(id);
  return product
    ? { title: `${product.name} — LOVE GURU` }
    : { title: 'Product — LOVE GURU' };
}

export default async function ProductDetailPage({ params }) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();

  const collection = product.collectionId
    ? getCollectionBySlug(product.collectionId)
    : null;

  const related = getProducts()
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const gradient = CATEGORY_GRADIENTS[product.category] ?? 'from-zinc-900 to-zinc-800';
  const hasImage = product.images?.length > 0;

  const WA_BASE = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '919999999999'}`;
  const waLink  = `${WA_BASE}?text=${encodeURIComponent(`Hi Love Guru, I want to order the ${product.name}`)}`;

  return (
    <CustomerLayout>
      <div className="bg-[#0A0A0A] min-h-screen pt-[72px]">
        <div className="max-w-7xl mx-auto px-6 py-12">

          {/* Back */}
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-white/30 text-xs tracking-[0.2em] uppercase hover:text-white/60 transition-colors mb-10"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Collection
          </Link>

          <div className="grid lg:grid-cols-2 gap-16 mb-24">

            {/* Image */}
            <div className={`aspect-[3/4] relative overflow-hidden bg-gradient-to-b ${gradient}`}>
              {hasImage && (
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              )}
              {/* Gold corner accent */}
              <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-[#C9A84C]" />
              <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-[#C9A84C]" />
            </div>

            {/* Details */}
            <div className="flex flex-col justify-center lg:py-8">
              {/* Breadcrumb */}
              <div className="flex items-center gap-2 mb-5">
                <span className="text-[#C9A84C] text-[10px] font-bold tracking-[0.35em] uppercase">{product.category}</span>
                {collection && (
                  <>
                    <span className="text-white/20 text-[10px]">·</span>
                    <Link
                      href={`/collections/${collection.slug}`}
                      className="text-white/30 text-[10px] tracking-[0.25em] uppercase hover:text-[#C9A84C] transition-colors"
                    >
                      {collection.name}
                    </Link>
                  </>
                )}
              </div>

              <h1
                className="text-4xl lg:text-5xl font-black text-white mb-4 leading-tight"
                style={{ fontFamily: 'var(--font-playfair, Georgia, serif)' }}
              >
                {product.name}
              </h1>

              <p className="text-white/45 text-base leading-relaxed mb-8">{product.description}</p>

              {/* Fabric */}
              <div className="mb-6">
                <p className="text-white/25 text-[10px] font-bold tracking-[0.35em] uppercase mb-2">Material</p>
                <p className="text-white/70 text-sm">{product.fabric}</p>
              </div>

              {/* Sizes */}
              {product.sizes?.length > 0 && (
                <div className="mb-6">
                  <p className="text-white/25 text-[10px] font-bold tracking-[0.35em] uppercase mb-3">Available Sizes</p>
                  <div className="flex gap-2 flex-wrap">
                    {product.sizes.map((s) => (
                      <span
                        key={s}
                        className="min-w-[44px] h-11 flex items-center justify-center border border-white/15 text-white/60 text-sm hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all cursor-default"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Colors */}
              {product.colors?.length > 0 && (
                <div className="mb-10">
                  <p className="text-white/25 text-[10px] font-bold tracking-[0.35em] uppercase mb-3">Available Colours</p>
                  <div className="flex gap-2 flex-wrap">
                    {product.colors.map((c) => (
                      <span
                        key={c}
                        className="border border-white/12 text-white/50 text-xs px-3 py-1.5 hover:border-white/25 transition-colors"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* WhatsApp CTA */}
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-[#C9A84C] text-[#0A0A0A] font-black text-[12px] tracking-[0.2em] uppercase py-5 px-10 hover:bg-[#E8D5A3] transition-colors shadow-2xl shadow-[#C9A84C]/20"
              >
                <MessageCircle className="w-4 h-4" />
                Order on WhatsApp
              </a>

              <p className="text-white/20 text-xs mt-4 text-center">
                No checkout. No account needed. Just message us.
              </p>
            </div>
          </div>

          {/* Related products */}
          {related.length > 0 && (
            <div>
              <div className="border-t border-white/6 pt-16 mb-10">
                <p className="text-[#C9A84C] text-[10px] font-bold tracking-[0.4em] uppercase mb-3">You May Also Like</p>
                <h2
                  className="text-3xl font-black text-white"
                  style={{ fontFamily: 'var(--font-playfair, Georgia, serif)' }}
                >
                  More {product.category}s
                </h2>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                {related.map((p) => <ProductCard key={p.id} product={p} />)}
              </div>
            </div>
          )}
        </div>
      </div>
    </CustomerLayout>
  );
}
