"use client";

import { useState, useRef } from "react";

const outfits = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1200&auto=format&fit=crop",
    title: "Cashmere Overcoat",
    category: "NEW COLLECTION",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1200&auto=format&fit=crop",
    title: "Tailored Wool Suit",
    category: "SIGNATURE SERIES",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop",
    title: "Slim Formal Blazer",
    category: "URBAN ELITE",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1200&auto=format&fit=crop",
    title: "Minimal Street Set",
    category: "TRENDING",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop",
    title: "Linen Resort Shirt",
    category: "SUMMER EDIT",
  },
];

export default function Home() {
  const [active, setActive] = useState(0);
  const dragStartX = useRef(null);

  const prev = () => setActive((i) => (i - 1 + outfits.length) % outfits.length);
  const next = () => setActive((i) => (i + 1) % outfits.length);

  const onDragStart = (e) => {
    dragStartX.current = e.type === "touchstart" ? e.touches[0].clientX : e.clientX;
  };
  const onDragEnd = (e) => {
    if (dragStartX.current === null) return;
    const endX = e.type === "touchend" ? e.changedTouches[0].clientX : e.clientX;
    const diff = dragStartX.current - endX;
    if (Math.abs(diff) > 40) diff > 0 ? next() : prev();
    dragStartX.current = null;
  };

  return (
    <main className="bg-[#f0ede8] min-h-screen flex flex-col items-center justify-center overflow-hidden select-none">

      {/* Header */}
      <div className="text-center mb-8">
        <img
          src="/logo/love-guru-logo.png"
          alt="Love Guru"
          className="h-20 w-auto mx-auto object-contain"
        />
      </div>

      {/* Card stack */}
      <div
        className="w-full max-w-[340px] px-4 relative"
        style={{ height: 580 }}
        onMouseDown={onDragStart}
        onMouseUp={onDragEnd}
        onTouchStart={onDragStart}
        onTouchEnd={onDragEnd}
      >
        {outfits.map((item, i) => {
          const offset = (i - active + outfits.length) % outfits.length;
          const isActive = offset === 0;
          const isBehind1 = offset === 1;
          const isBehind2 = offset === 2;
          const isHidden = offset > 2 && offset < outfits.length - 1;
          const isPrev = offset === outfits.length - 1;

          let transform = "translateX(0) scale(1) rotate(0deg)";
          let zIndex = 0;
          let opacity = 1;

          if (isActive) {
            transform = "translateX(0) scale(1) rotate(0deg)";
            zIndex = 10;
          } else if (isBehind1) {
            transform = "translateX(8px) scale(0.95) rotate(2deg)";
            zIndex = 9;
            opacity = 0.85;
          } else if (isBehind2) {
            transform = "translateX(16px) scale(0.9) rotate(4deg)";
            zIndex = 8;
            opacity = 0.6;
          } else if (isPrev) {
            transform = "translateX(-8px) scale(0.95) rotate(-2deg)";
            zIndex = 9;
            opacity = 0.5;
          } else if (isHidden) {
            opacity = 0;
            zIndex = 0;
          }

          return (
            <div
              key={item.id}
              style={{
                position: "absolute",
                inset: 0,
                transform,
                zIndex,
                opacity,
                transition: "all 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
              }}
            >
              <div className="bg-white rounded-[36px] shadow-2xl overflow-hidden h-full">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full object-cover"
                  style={{ height: 500 }}
                  draggable={false}
                />
                <div className="px-6 py-5 text-center">
                  <p className="text-[9px] tracking-[0.45em] text-gray-400 uppercase mb-1">
                    {item.category}
                  </p>
                  <h2 className="text-[15px] tracking-[0.25em] uppercase font-semibold text-black">
                    {item.title}
                  </h2>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Dots */}
      <div className="flex gap-2 mt-6">
        {outfits.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`rounded-full transition-all ${
              i === active ? "w-4 h-1.5 bg-black" : "w-1.5 h-1.5 bg-gray-300"
            }`}
          />
        ))}
      </div>

      {/* Swipe hint */}
      <p className="mt-4 text-[9px] tracking-[0.4em] text-gray-400 uppercase">
        Swipe to explore
      </p>

    </main>
  );
}
