import { getProducts } from '@/lib/db';
import Link from 'next/link';
import ProductsTableClient from './ProductsTableClient';

export const metadata = { title: 'Products — Love Guru Admin' };

export default function AdminProductsPage() {
  const products = getProducts();
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-black text-white mb-1">Products</h1>
          <p className="text-white/30 text-sm">{products.length} items in catalog</p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 bg-[#C9A84C] text-[#0A0A0A] font-black text-xs px-5 py-3 tracking-[0.2em] uppercase hover:bg-[#E8D5A3] transition-colors"
        >
          + Add Product
        </Link>
      </div>
      <ProductsTableClient products={products} />
    </div>
  );
}
