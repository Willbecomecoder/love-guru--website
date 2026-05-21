'use client';

import { useEffect, useMemo, useState } from 'react';
import { ChevronDown } from 'lucide-react';

const CARDS = [
  {
    id: '1',
    name: 'Classic White Shirt',
    price: '£320',
    image:
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '2',
    name: 'Urban Black Oversized Tee',
    price: '£285',
    image:
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '3',
    name: 'Premium Linen Wear',
    price: '£360',
    image:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '4',
    name: 'Modern Beige Layer',
    price: '£295',
    image:
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '5',
    name: 'Tokyo Street Fit',
    price: '£340',
    image:
      'https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1200&q=80',
  },
];

const clampIndex = (index, length) => {
  if (index < 0) return length - 1;
  if (index >= length) return 0;
  return index;
};

export default function LoveGuruShowcase({ products = CARDS }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);

  const visibleProducts = useMemo(
    () => products.filter((product) => product),
    [products]
  );

  useEffect(() => {
    const autoplay = setInterval(() => {
      setActiveIndex((current) => clampIndex(current + 1, visibleProducts.length));
    }, 3000);
    return () => clearInterval(autoplay);
  }, [visibleProducts.length]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowRight') {
        setActiveIndex((current) => clampIndex(current + 1, visibleProducts.length));
      }
      if (event.key === 'ArrowLeft') {
        setActiveIndex((current) => clampIndex(current - 1, visibleProducts.length));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [visibleProducts.length]);

  const handleTouchStart = (event) => {
    setTouchStartX(event.touches[0].clientX);
  };

  const handleTouchEnd = (event) => {
    if (touchStartX === null) return;
    const touchEndX = event.changedTouches[0].clientX;
    const deltaX = touchEndX - touchStartX;
    if (deltaX < -60) {
      setActiveIndex((current) => clampIndex(current + 1, visibleProducts.length));
    }
    if (deltaX > 60) {
      setActiveIndex((current) => clampIndex(current - 1, visibleProducts.length));
    }
    setTouchStartX(null);
  };

  const centerOffset = `calc(-${activeIndex} * (78vw + 16px))`;

  return (
    <main className="min-h-screen bg-[#F5F0EA] text-[#111]">
      <div className="mx-auto flex min-h-screen w-full max-w-[428px] flex-col px-5 py-6">
        <header className="flex items-center justify-between gap-3 text-sm font-semibold uppercase tracking-[0.24em] text-[#111]">
          <span className="font-serif text-[15px] tracking-[0.35em]">LOVE GURU</span>
          <button className="inline-flex items-center gap-2 text-[#111]">
            <span className="text-[13px] uppercase tracking-[0.35em]">stylish fashion</span>
            <ChevronDown className="h-4 w-4" />
          </button>
        </header>

        <div className="mt-8 text-center">
          <p className="text-[18px] font-light uppercase tracking-[0.4em] text-[#111] opacity-90">
            Discover Our
          </p>
          <h1 className="mt-3 font-serif text-[42px] font-semibold uppercase leading-[0.9] tracking-[0.2em] text-[#111]">
            NEW COLLECTION
          </h1>
        </div>

        <div className="relative mt-8 flex-1 overflow-hidden rounded-[42px] bg-[#F5F0EA]">
          <div className="pointer-events-none absolute right-0 top-10 h-[60%] w-[32%] rounded-l-[80px] bg-[#11151F] opacity-95" />

          <div
            className="relative mx-auto flex h-full touch-pan-x items-center overflow-visible"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex items-center justify-start transition-transform duration-500"
              style={{
                transform: centerOffset,
                transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
              }}
            >
              {visibleProducts.map((product, index) => {
                const isActive = index === activeIndex;
                return (
                  <div
                    key={product.id}
                    className={`relative mx-2 flex h-[520px] w-[78vw] flex-shrink-0 flex-col overflow-hidden rounded-[32px] bg-white transition-all duration-500 ${
                      isActive ? 'scale-100 opacity-100' : 'scale-95 opacity-70'
                    }`}
                    style={{
                      boxShadow: isActive
                        ? '0 40px 90px rgba(15,15,15,0.18)'
                        : '0 18px 48px rgba(15,15,15,0.08)',
                    }}
                  >
                    <div className="group relative overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className={`h-[420px] w-full object-cover transition-transform duration-500 ${
                          isActive ? 'scale-105' : 'scale-100'
                        }`}
                      />
                    </div>
                    <div className="flex flex-col items-center justify-center gap-2 px-6 py-4 text-center">
                      <p className="text-[16px] font-semibold uppercase tracking-[0.22em] text-[#111]">
                        {product.name}
                      </p>
                      <p className="text-sm uppercase tracking-[0.3em] text-[#C9A84C]">
                        {product.price}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2">
          {visibleProducts.map((_, index) => (
            <span
              key={index}
              className={`h-2.5 w-2.5 rounded-full transition ${
                index === activeIndex ? 'bg-[#111]' : 'bg-[#C9A84C]/50'
              }`}
            />
          ))}
        </div>

        <div className="mt-8 text-center text-[12px] uppercase tracking-[0.28em] text-[#777]">
          loveguru.fashion
        </div>
      </div>
    </main>
  );
}
