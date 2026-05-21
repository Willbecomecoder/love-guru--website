'use client';

import { useState, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Pencil, Trash2, Star, Sparkles } from 'lucide-react';

export default function ProductsTableClient({ products: initial }) {
  const [products, setProducts] = useState(initial);
  const [deleting, setDeleting] = useState(null);
  const [, startTransition] = useTransition();
  const router = useRouter();

  const handleDelete = async (id, name) => {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
    setDeleting(id);
    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (res.ok || res.status === 204) {
        setProducts((prev) => prev.filter((p) => p.id !== id));
        startTransition(() => router.refresh());
      } else {
        alert('Failed to delete product.');
      }
    } catch {
      alert('Network error. Please try again.');
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="bg-[#1A1A1A] border border-white/6 overflow-hidden">
      {/* Mobile list */}
      <div className="lg:hidden divide-y divide-white/5">
        {products.map((p) => (
          <div key={p.id} className="p-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-white font-semibold text-sm">{p.name}</p>
              <p className="text-white/35 text-xs mt-0.5">{p.category} · {p.collectionId || 'No collection'}</p>
            </div>
            <div className="flex gap-2 shrink-0">
              <Link href={`/admin/products/${p.id}/edit`} className="w-8 h-8 border border-white/12 flex items-center justify-center text-white/40 hover:text-[#C9A84C] hover:border-[#C9A84C]/30 transition-all">
                <Pencil className="w-3.5 h-3.5" />
              </Link>
              <button
                onClick={() => handleDelete(p.id, p.name)}
                disabled={deleting === p.id}
                className="w-8 h-8 border border-white/12 flex items-center justify-center text-white/40 hover:text-red-400 hover:border-red-400/30 transition-all disabled:opacity-30"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/6">
              {['Product', 'Category', 'Collection', 'Status', 'Actions'].map((h, i) => (
                <th
                  key={h}
                  className={`py-3 text-[10px] font-bold tracking-[0.25em] uppercase text-white/25 ${i === 4 ? 'text-right pr-6' : 'text-left pl-6'}`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/4">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-white/2 transition-colors group">
                <td className="pl-6 py-4">
                  <p className="text-white font-semibold text-sm group-hover:text-[#C9A84C] transition-colors">{p.name}</p>
                  {p.badge && <span className="text-[9px] font-bold text-[#C9A84C]/70 tracking-wide">{p.badge}</span>}
                </td>
                <td className="pl-6 py-4 text-white/40 text-sm">{p.category}</td>
                <td className="pl-6 py-4 text-white/25 text-sm">{p.collectionId || '—'}</td>
                <td className="pl-6 py-4">
                  <div className="flex gap-1.5">
                    {p.isFeatured && (
                      <span className="inline-flex items-center gap-1 bg-[#C9A84C]/12 text-[#C9A84C] text-[9px] font-bold px-2 py-0.5 tracking-wide">
                        <Star className="w-2.5 h-2.5" /> Featured
                      </span>
                    )}
                    {p.isNewArrival && (
                      <span className="inline-flex items-center gap-1 bg-emerald-500/12 text-emerald-400 text-[9px] font-bold px-2 py-0.5 tracking-wide">
                        <Sparkles className="w-2.5 h-2.5" /> New
                      </span>
                    )}
                    {!p.isFeatured && !p.isNewArrival && (
                      <span className="text-white/15 text-[9px]">—</span>
                    )}
                  </div>
                </td>
                <td className="pr-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/admin/products/${p.id}/edit`}
                      className="w-8 h-8 border border-white/10 flex items-center justify-center text-white/35 hover:text-[#C9A84C] hover:border-[#C9A84C]/30 transition-all"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href={`/products/${p.id}`}
                      target="_blank"
                      className="w-8 h-8 border border-white/10 flex items-center justify-center text-white/35 hover:text-white hover:border-white/25 transition-all text-xs font-mono"
                    >
                      ↗
                    </Link>
                    <button
                      onClick={() => handleDelete(p.id, p.name)}
                      disabled={deleting === p.id}
                      className="w-8 h-8 border border-white/10 flex items-center justify-center text-white/35 hover:text-red-400 hover:border-red-400/25 transition-all disabled:opacity-30"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {products.length === 0 && (
          <div className="text-center py-16">
            <p className="text-white/20 text-sm">No products yet.</p>
            <Link href="/admin/products/new" className="inline-block mt-4 text-[#C9A84C] text-xs tracking-wider hover:underline">
              Add your first product →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
