import CustomerLayout from '@/components/CustomerLayout';
import ProductsClient from './ProductsClient';
import { getProducts } from '@/lib/db';

export const metadata = {
  title: "Shop All — LOVE GURU",
  description: "Browse our full collection of premium men's fashion. Order directly on WhatsApp.",
};

export default function ProductsPage() {
  const products = getProducts();
  return (
    <CustomerLayout>
      <div className="pt-[72px] min-h-screen bg-[#0A0A0A]">
        {/* Header */}
        <div className="border-b border-white/6 py-16 px-6 text-center">
          <div className="max-w-2xl mx-auto">
            <p className="text-[#C9A84C] text-[10px] font-bold tracking-[0.4em] uppercase mb-3">Premium Menswear</p>
            <h1
              className="text-5xl sm:text-6xl font-black text-white mb-4"
              style={{ fontFamily: 'var(--font-playfair, Georgia, serif)' }}
            >
              The Collection
            </h1>
            <p className="text-white/35 text-lg">
              {products.length} curated pieces. No fast fashion. Just premium.
            </p>
          </div>
        </div>
        <ProductsClient products={products} />
      </div>
    </CustomerLayout>
  );
}
