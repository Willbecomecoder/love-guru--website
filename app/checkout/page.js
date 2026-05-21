import Link from 'next/link';
import { MessageCircle } from 'lucide-react';

export const metadata = { title: 'Order — LOVEGURU' };

export default function CheckoutPage() {
  return (
    <main className="bg-black min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <h1 className="text-3xl font-black text-white mb-4">Order via WhatsApp</h1>
        <p className="text-white/40 mb-8">We don&apos;t have a checkout form — just message us on WhatsApp with your order and size. Fast, easy, personal.</p>
        <a
          href="https://wa.me/919999999999?text=Hi%20LOVEGURU%20I%20want%20to%20order"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#25D366] text-white font-bold px-8 py-4 rounded-full text-sm tracking-wider uppercase"
        >
          <MessageCircle className="w-4 h-4" />
          Open WhatsApp
        </a>
        <div className="mt-6">
          <Link href="/" className="text-white/30 text-sm hover:text-white/60 transition-colors">← Back to home</Link>
        </div>
      </div>
    </main>
  );
}
