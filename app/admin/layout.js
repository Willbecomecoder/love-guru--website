'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Package, PlusCircle, Settings, ExternalLink,
} from 'lucide-react';

const NAV = [
  { href: '/admin',           icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/admin/products',  icon: Package,         label: 'Products'  },
  { href: '/admin/products/new', icon: PlusCircle,   label: 'Add Product' },
];

function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed top-0 left-0 h-screen w-60 bg-[#0D0D0D] border-r border-white/6 flex flex-col z-40">
      {/* Logo */}
      <div className="px-6 py-6 border-b border-white/6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#C9A84C] flex items-center justify-center">
            <span className="text-[#0A0A0A] font-black text-sm" style={{ fontFamily: 'Georgia, serif' }}>LG</span>
          </div>
          <div>
            <p className="text-white font-black text-sm tracking-[0.1em]">LOVE GURU</p>
            <p className="text-[#C9A84C] text-[9px] tracking-[0.3em] uppercase">Admin Panel</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV.map(({ href, icon: Icon, label }) => {
          const active = href === '/admin'
            ? pathname === '/admin'
            : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
                active
                  ? 'bg-[#C9A84C]/12 text-[#C9A84C] border-l-2 border-[#C9A84C]'
                  : 'text-white/40 hover:text-white hover:bg-white/4 border-l-2 border-transparent'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-3 py-4 border-t border-white/6">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 px-3 py-2.5 text-sm text-white/25 hover:text-white/50 transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          View Store
        </Link>
      </div>
    </aside>
  );
}

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#111111] text-white">
      <AdminSidebar />
      <div className="ml-60 min-h-screen">
        {children}
      </div>
    </div>
  );
}
