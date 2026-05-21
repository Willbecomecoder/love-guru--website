'use client';

import { useState, useMemo } from 'react';
import ProductCard from '@/components/ProductCard';
import { SlidersHorizontal } from 'lucide-react';

const SORT_OPTIONS = [
  { value: 'newest',  label: 'Newest First'  },
  { value: 'az',      label: 'A → Z'         },
  { value: 'featured', label: 'Featured'     },
];

export default function ProductsClient({ products }) {
  const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))];

  const [activeCategory, setActiveCategory] = useState('All');
  const [sort, setSort] = useState('newest');

  const filtered = useMemo(() => {
    let list = activeCategory === 'All'
      ? [...products]
      : products.filter((p) => p.category === activeCategory);

    if (sort === 'newest')  list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    if (sort === 'az')      list.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'featured') list.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));

    return list;
  }, [products, activeCategory, sort]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      {/* Filter bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-6 border-b border-white/6">
        {/* Category tabs */}
        <div className="flex gap-1.5 flex-wrap">
          <SlidersHorizontal className="w-4 h-4 text-white/25 self-center mr-1 shrink-0" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-[10px] font-bold tracking-[0.25em] uppercase px-4 py-2 transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-[#C9A84C] text-[#0A0A0A]'
                  : 'border border-white/12 text-white/45 hover:text-white hover:border-white/25'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sort */}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="bg-transparent border border-white/12 text-white/50 text-[10px] font-bold tracking-[0.2em] uppercase px-4 py-2 outline-none hover:border-white/25 transition-colors cursor-pointer"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value} className="bg-[#1A1A1A] text-white">
              {o.label}
            </option>
          ))}
        </select>
      </div>

      {/* Results count */}
      <p className="text-white/20 text-xs tracking-wider mb-8">{filtered.length} items</p>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-10">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-24">
          <p className="text-white/20 text-sm tracking-wider">No products in this category yet.</p>
        </div>
      )}
    </div>
  );
}
