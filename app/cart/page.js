import CustomerLayout from '@/components/CustomerLayout';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';

export const metadata = { title: 'Order — LOVE GURU' };

export default function CartPage() {
  return (
    <CustomerLayout>
      <main className="bg-[#0A0A0A] min-h-screen flex items-center justify-center px-6">
        <div className="max-w-md w-full text-center py-24">
          <h1 className="text-3xl font-black text-white mb-4" style={{ fontFamily: 'var(--font-playfair, Georgia, serif)' }}>
            Order via WhatsApp
          </h1>
          <p className="text-white/35 mb-8">
            We don&apos;t have a checkout form — just message us on WhatsApp with your item and size. Fast, personal, easy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/919999999999?text=Hi%20Love%20Guru%2C%20I%20want%20to%20order"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#C9A84C] text-[#0A0A0A] font-black px-8 py-4 text-xs tracking-[0.2em] uppercase hover:bg-[#E8D5A3] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Open WhatsApp
            </a>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 border border-white/12 text-white/50 font-bold px-8 py-4 text-xs tracking-[0.2em] uppercase hover:border-white/25 hover:text-white/70 transition-all"
            >
              Browse Collection
            </Link>
          </div>
        </div>
      </main>
    </CustomerLayout>
  );
}
