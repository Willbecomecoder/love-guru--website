import CustomerLayout from '@/components/CustomerLayout';
import ProductCard from '@/components/ProductCard';
import { getCollections, getCollectionBySlug, getProducts } from '@/lib/db';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export async function generateStaticParams() {
  return getCollections().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const col = getCollectionBySlug(slug);
  return col
    ? { title: `${col.name} — LOVE GURU` }
    : { title: 'Collection — LOVE GURU' };
}

export default async function CollectionPage({ params }) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) notFound();

  const products = getProducts().filter((p) => p.collectionId === collection.id);

  return (
    <CustomerLayout>
      <div className="bg-[#0A0A0A] min-h-screen pt-[72px]">

        {/* Header */}
        <div className="border-b border-white/6 py-16 px-6 text-center relative overflow-hidden">
          {/* Ambient glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#C9A84C]/5 blur-[120px] pointer-events-none" />

          <div className="max-w-2xl mx-auto relative z-10">
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 text-white/25 text-xs tracking-[0.2em] uppercase hover:text-white/50 transition-colors mb-8"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All Collections
            </Link>
            <p className="text-[#C9A84C] text-[10px] font-bold tracking-[0.4em] uppercase mb-3">{collection.season}</p>
            <h1
              className="text-5xl sm:text-6xl font-black text-white mb-5"
              style={{ fontFamily: 'var(--font-playfair, Georgia, serif)' }}
            >
              {collection.name}
            </h1>
            <p className="text-white/35 text-lg leading-relaxed max-w-xl mx-auto">
              {collection.description}
            </p>
          </div>
        </div>

        {/* Products */}
        <div className="max-w-7xl mx-auto px-6 py-12">
          <p className="text-white/20 text-xs tracking-wider mb-8">{products.length} pieces</p>

          {products.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-10">
              {products.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div className="text-center py-24">
              <p className="text-white/20 text-sm tracking-wider">No products in this collection yet.</p>
              <Link
                href="/products"
                className="inline-block mt-6 text-[#C9A84C] text-xs tracking-[0.3em] uppercase border-b border-[#C9A84C]/40 pb-0.5"
              >
                Shop All Products
              </Link>
            </div>
          )}
        </div>
      </div>
    </CustomerLayout>
  );
}
