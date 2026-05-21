import { getProducts, getCollections } from '@/lib/db';
import Link from 'next/link';
import { Package, Layers, Star, Sparkles, PlusCircle, ArrowRight } from 'lucide-react';

export const metadata = { title: 'Dashboard — Love Guru Admin' };

export default function AdminDashboard() {
  const products    = getProducts();
  const collections = getCollections();
  const featured    = products.filter((p) => p.isFeatured);
  const newArrivals = products.filter((p) => p.isNewArrival);
  const recent      = [...products].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);

  const STATS = [
    { icon: Package, label: 'Total Products',   value: products.length,    color: '#C9A84C' },
    { icon: Layers,  label: 'Collections',      value: collections.length, color: '#8B9CF4' },
    { icon: Star,    label: 'Featured',         value: featured.length,    color: '#F59E0B' },
    { icon: Sparkles,label: 'New Arrivals',     value: newArrivals.length, color: '#34D399' },
  ];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-2xl font-black text-white mb-1">Dashboard</h1>
        <p className="text-white/30 text-sm">Manage your Love Guru product catalog.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {STATS.map(({ icon: Icon, label, value, color }) => (
          <div key={label} className="bg-[#1A1A1A] border border-white/6 p-6 rounded-sm">
            <div className="flex items-center justify-between mb-4">
              <p className="text-white/35 text-xs tracking-wider">{label}</p>
              <Icon className="w-4 h-4" style={{ color }} />
            </div>
            <p className="text-3xl font-black" style={{ color }}>{value}</p>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="grid lg:grid-cols-3 gap-4 mb-10">
        <Link
          href="/admin/products/new"
          className="bg-[#C9A84C] text-[#0A0A0A] p-6 flex items-center justify-between group hover:bg-[#E8D5A3] transition-colors"
        >
          <div>
            <p className="font-black text-lg">Add Product</p>
            <p className="text-[#0A0A0A]/60 text-sm">Upload a new item to the catalog</p>
          </div>
          <PlusCircle className="w-8 h-8 group-hover:scale-110 transition-transform" />
        </Link>

        <Link
          href="/admin/products"
          className="bg-[#1A1A1A] border border-white/8 p-6 flex items-center justify-between group hover:border-white/20 transition-colors"
        >
          <div>
            <p className="font-black text-lg text-white">Manage Products</p>
            <p className="text-white/35 text-sm">Edit, delete, reorder items</p>
          </div>
          <ArrowRight className="w-6 h-6 text-white/25 group-hover:text-white transition-colors" />
        </Link>

        <Link
          href="/"
          target="_blank"
          className="bg-[#1A1A1A] border border-white/8 p-6 flex items-center justify-between group hover:border-[#C9A84C]/30 transition-colors"
        >
          <div>
            <p className="font-black text-lg text-white">View Store</p>
            <p className="text-white/35 text-sm">Open customer-facing site</p>
          </div>
          <ArrowRight className="w-6 h-6 text-white/25 group-hover:text-[#C9A84C] transition-colors" />
        </Link>
      </div>

      {/* Recent products */}
      <div className="bg-[#1A1A1A] border border-white/6">
        <div className="px-6 py-4 border-b border-white/6 flex items-center justify-between">
          <h2 className="font-bold text-white">Recent Products</h2>
          <Link href="/admin/products" className="text-xs text-[#C9A84C] tracking-wider hover:underline">
            View All
          </Link>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/5">
              <th className="text-left px-6 py-3 text-[10px] font-bold tracking-[0.25em] uppercase text-white/25">Name</th>
              <th className="text-left px-4 py-3 text-[10px] font-bold tracking-[0.25em] uppercase text-white/25 hidden sm:table-cell">Category</th>
              <th className="text-left px-4 py-3 text-[10px] font-bold tracking-[0.25em] uppercase text-white/25 hidden lg:table-cell">Collection</th>
              <th className="text-right px-6 py-3 text-[10px] font-bold tracking-[0.25em] uppercase text-white/25">Actions</th>
            </tr>
          </thead>
          <tbody>
            {recent.map((p) => (
              <tr key={p.id} className="border-b border-white/4 hover:bg-white/2 transition-colors">
                <td className="px-6 py-4">
                  <p className="text-white text-sm font-semibold">{p.name}</p>
                  {p.badge && (
                    <span className="text-[9px] font-bold tracking-wide text-[#C9A84C]">{p.badge}</span>
                  )}
                </td>
                <td className="px-4 py-4 hidden sm:table-cell">
                  <span className="text-white/40 text-xs">{p.category}</span>
                </td>
                <td className="px-4 py-4 hidden lg:table-cell">
                  <span className="text-white/25 text-xs">{p.collectionId || '—'}</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <Link
                    href={`/admin/products/${p.id}/edit`}
                    className="text-[10px] font-bold tracking-wider text-[#C9A84C] hover:text-[#E8D5A3] transition-colors"
                  >
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
