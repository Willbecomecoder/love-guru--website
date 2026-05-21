"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";

/* ============================================================
   Data — men's summer collection 2025
   ============================================================ */
const DRESSES = [
  {
    id: "ivory",
    name: "Ivory Linen Set",
    cat: "Boho · Beach",
    tag: "NEW",
    price: "₹2,499",
    colors: ["#F7E8C4", "#EACC94", "#D4A868"],
    pattern: "dots",
  },
  {
    id: "rose",
    name: "Rose Poplin Shirt",
    cat: "Smart · Garden",
    tag: "BESTSELLER",
    price: "₹1,999",
    colors: ["#F4D0D8", "#E8A0B4", "#CC6E8A"],
    pattern: "floral",
  },
  {
    id: "sage",
    name: "Sage Linen Co-ord",
    cat: "Minimal · Resort",
    tag: "LIMITED",
    price: "₹3,299",
    colors: ["#CDE0C8", "#9EC298", "#6A9964"],
    pattern: "stripes",
  },
  {
    id: "coral",
    name: "Coral Polo Set",
    cat: "Beachy · Vibrant",
    tag: "SALE",
    price: "₹1,499",
    colors: ["#F8C4A4", "#EE8E68", "#CC5830"],
    pattern: "waves",
  },
  {
    id: "indigo",
    name: "Indigo Block Kaftan",
    cat: "Resort · Luxe",
    tag: "EXCLUSIVE",
    price: "₹4,299",
    colors: ["#C0C4E8", "#8888CC", "#48489C"],
    pattern: "block",
  },
];

/* ============================================================
   SVG Pattern strings — generated once at module load.
   Rendered via dangerouslySetInnerHTML (static, no user input).
   Layer settings: opacity 0.14, mix-blend-mode multiply (CSS).
   ============================================================ */
const W = 240, H = 360;

function svg(inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true">${inner}</svg>`;
}

const PATTERNS = {
  dots: (() => {
    let s = "";
    for (let y = 16; y < H + 32; y += 32)
      for (let x = 15; x < W + 30; x += 30)
        s += `<circle cx="${x}" cy="${y}" r="3.5" fill="#1C1612"/>`;
    return svg(s);
  })(),

  floral: (() => {
    let s = "";
    for (let y = 27; y < H + 54; y += 54) {
      for (let x = 21; x < W + 42; x += 42) {
        const c = "#1C1612", sw = "0.9", r = 9;
        s += `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${sw}"/>`;
        s += `<circle cx="${x}" cy="${y}" r="2.5" fill="${c}"/>`;
        s += `<line x1="${x}" y1="${y - r}" x2="${x}" y2="${y - 16}" stroke="${c}" stroke-width="${sw}"/>`;
        s += `<line x1="${+(x + 7.8).toFixed(1)}" y1="${+(y + 4.5).toFixed(1)}" x2="${+(x + 13.9).toFixed(1)}" y2="${+(y + 8).toFixed(1)}" stroke="${c}" stroke-width="${sw}"/>`;
        s += `<line x1="${+(x - 7.8).toFixed(1)}" y1="${+(y + 4.5).toFixed(1)}" x2="${+(x - 13.9).toFixed(1)}" y2="${+(y + 8).toFixed(1)}" stroke="${c}" stroke-width="${sw}"/>`;
      }
    }
    return svg(s);
  })(),

  stripes: (() => {
    let s = "";
    for (let x = 0; x <= W; x += 18)
      s += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="#1C1612" stroke-width="1.2"/>`;
    return svg(s);
  })(),

  waves: (() => {
    let s = "";
    for (let y = 14; y < H + 29; y += 29)
      s += `<path d="M0,${y} Q${W * 0.25},${y - 10} ${W * 0.5},${y} Q${W * 0.75},${y + 10} ${W},${y}" fill="none" stroke="#1C1612" stroke-width="1.2"/>`;
    return svg(s);
  })(),

  block: (() => {
    const cw = 48, ch = 45;
    let s = "";
    for (let row = 0; row <= Math.ceil(H / ch); row++)
      for (let col = 0; col <= Math.ceil(W / cw); col++)
        if ((row + col) % 2 === 0)
          s += `<rect x="${col * cw}" y="${row * ch}" width="${cw}" height="${ch}" fill="#1C1612"/>`;
    return svg(s);
  })(),
};

/* ============================================================
   Position resolver — circular wrap-around
   ============================================================ */
function getPos(cardIdx, activeIdx, total) {
  let d = cardIdx - activeIdx;
  if (d >  total / 2) d -= total;
  if (d < -total / 2) d += total;
  if (d ===  0) return "pos-center";
  if (d ===  1) return "pos-right";
  if (d === -1) return "pos-left";
  return d >= 2 ? "pos-far-right" : "pos-far-left";
}

/* ============================================================
   Heart SVG (static)
   ============================================================ */
const HeartIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="1.5"
       strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06
             a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78
             1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

/* ============================================================
   Page Component
   ============================================================ */
export default function SummerCollectionPage() {
  const [activeIndex, setActiveIndex]     = useState(0);
  const [likedSet, setLikedSet]           = useState(new Set());
  const [preloaderOff, setPreloaderOff]   = useState(false);

  // Info section name animation
  const [displayDress, setDisplayDress]   = useState(DRESSES[0]);
  const [nameVisible,  setNameVisible]    = useState(true);
  const nameTimerRef = useRef(null);

  // Drag / swipe state in refs (avoids re-renders during pointer move)
  const isDragging    = useRef(false);
  const dragStartX    = useRef(0);
  const dragDelta     = useRef(0);
  const suppressClick = useRef(false);

  // Card element refs for stagger-entry opacity animation
  const cardRefs = useRef([]);

  /* ---- Navigation helper ---- */
  const navigate = useCallback((dir) => {
    setActiveIndex((prev) =>
      ((prev + dir) % DRESSES.length + DRESSES.length) % DRESSES.length
    );
  }, []);

  /* ---- Info name cross-fade when activeIndex changes ---- */
  useEffect(() => {
    setNameVisible(false);
    clearTimeout(nameTimerRef.current);
    nameTimerRef.current = setTimeout(() => {
      setDisplayDress(DRESSES[activeIndex]);
      setNameVisible(true);
    }, 220);
    return () => clearTimeout(nameTimerRef.current);
  }, [activeIndex]);

  /* ---- Keyboard navigation ---- */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft")  navigate(-1);
      if (e.key === "ArrowRight") navigate(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navigate]);

  /* ---- Preloader: hide when fonts are ready ---- */
  useEffect(() => {
    const hide = () => setPreloaderOff(true);
    const guard = setTimeout(hide, 3000); // failsafe
    if (document.fonts?.ready) document.fonts.ready.then(hide);
    else setTimeout(hide, 800);
    return () => clearTimeout(guard);
  }, []);

  /* ---- Card stagger-entry: start invisible, fade in sequentially ---- */
  useEffect(() => {
    cardRefs.current.forEach((el, i) => {
      if (!el) return;
      // Disable transition, set opacity 0 immediately
      el.style.transition = "none";
      el.style.opacity    = "0";
      // Re-enable after a frame, then fade in with stagger delay
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (!el) return;
          el.style.transition = ""; // restore CSS transition
          setTimeout(() => {
            if (!el) return;
            el.style.opacity = ""; // let position class opacity take over
          }, 160 + i * 90);
        });
      });
    });
  }, []); // mount only

  /* ---- Global mouse listeners (so drag continues outside track) ---- */
  useEffect(() => {
    const onMove = (e) => {
      if (!isDragging.current) return;
      dragDelta.current = e.clientX - dragStartX.current;
    };
    const onUp = () => {
      if (!isDragging.current) return;
      isDragging.current = false;
      const d = dragDelta.current;
      dragDelta.current = 0;
      if (Math.abs(d) > 5) suppressClick.current = true;
      if (d < -45) navigate(1);
      else if (d > 45) navigate(-1);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, [navigate]);

  /* ---- Touch handlers ---- */
  const touchStartX = useRef(0);
  const onTouchStart = useCallback((e) => {
    touchStartX.current   = e.touches[0].clientX;
    suppressClick.current = false;
  }, []);
  const onTouchEnd = useCallback((e) => {
    const d = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(d) > 5) suppressClick.current = true;
    if (d < -45) navigate(1);
    else if (d > 45) navigate(-1);
  }, [navigate]);

  /* ---- Heart toggle ---- */
  const toggleLike = useCallback((id) => {
    setLikedSet((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  /* ========================================================
     Render
     ======================================================== */
  return (
    <>
      {/* Preloader */}
      <div
        className={`sc-preloader${preloaderOff ? " hidden" : ""}`}
        aria-hidden="true"
      >
        <div className="sc-preloader-dots">
          <span /><span /><span />
        </div>
      </div>

      {/* App shell */}
      <div className="sc-app">

        {/* ── Logo ── */}
        <div className="sc-logo-bar">
          <Image
            src="/logo/love-guru-logo.png"
            alt="Love Guru"
            width={120}
            height={40}
            className="sc-logo-img"
            priority
          />
        </div>

        {/* ── Header ── */}
        <header className="sc-header">
          <span className="sc-header-label">Summer Collection</span>
          <button className="sc-header-search" aria-label="Search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" strokeWidth="1.5"
                 strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </header>

        {/* ── Hero ── */}
        <section className="sc-hero">
          <p className="sc-hero-eyebrow">Curated · 2025</p>
          <h1 className="sc-hero-title">SUMMER</h1>
          <p className="sc-hero-subtitle"><em>Collection</em></p>
        </section>

        {/* ── Swiper ── */}
        <section className="sc-swiper-section" aria-label="Collection carousel">
          <div
            className="sc-track"
            onMouseDown={(e) => {
              isDragging.current    = true;
              dragStartX.current    = e.clientX;
              dragDelta.current     = 0;
              suppressClick.current = false;
            }}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            {DRESSES.map((dress, i) => {
              const pos = getPos(i, activeIndex, DRESSES.length);
              const [c1, c2, c3] = dress.colors;
              const isLiked = likedSet.has(dress.id);

              return (
                <div
                  key={dress.id}
                  ref={(el) => { cardRefs.current[i] = el; }}
                  className={`sc-card ${pos}`}
                  onClick={(e) => {
                    if (suppressClick.current) { suppressClick.current = false; return; }
                    if (e.target.closest(".sc-card-heart")) return;
                    if (pos === "pos-right") navigate(1);
                    if (pos === "pos-left")  navigate(-1);
                  }}
                  role={pos === "pos-right" || pos === "pos-left" ? "button" : undefined}
                  aria-label={
                    pos === "pos-right" ? `Next: ${DRESSES[(i + 1) % DRESSES.length]?.name}` :
                    pos === "pos-left"  ? "Previous item" : dress.name
                  }
                >
                  {/* Gradient background */}
                  <div
                    className="sc-card-bg"
                    style={{
                      background: `linear-gradient(155deg, ${c1} 0%, ${c2} 52%, ${c3} 100%)`,
                    }}
                  />

                  {/* SVG pattern overlay */}
                  <div
                    className="sc-card-pattern"
                    dangerouslySetInnerHTML={{ __html: PATTERNS[dress.pattern] }}
                  />

                  {/* Bottom vignette */}
                  <div className="sc-card-vignette" />

                  {/* Tag chip */}
                  <span className="sc-card-tag">{dress.tag}</span>

                  {/* Price + heart */}
                  <div className="sc-card-bottom">
                    <span className="sc-card-price">{dress.price}</span>
                    <button
                      className={`sc-card-heart${isLiked ? " liked" : ""}`}
                      onClick={(e) => { e.stopPropagation(); toggleLike(dress.id); }}
                      aria-label={isLiked ? "Remove from wishlist" : "Add to wishlist"}
                    >
                      <HeartIcon />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── Info section ── */}
        <div className="sc-info" aria-live="polite">
          <h2
            className="sc-info-name"
            style={{
              opacity:   nameVisible ? 1 : 0,
              transform: nameVisible ? "translateY(0)" : "translateY(6px)",
            }}
          >
            {displayDress.name}
          </h2>
          <p className="sc-info-cat">{displayDress.cat}</p>
          <div className="sc-info-divider" />

          <div className="sc-info-controls">
            {/* Prev button */}
            <button className="sc-nav-btn" onClick={() => navigate(-1)} aria-label="Previous">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                   stroke="currentColor" strokeWidth="1.5"
                   strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            {/* Indicator dots */}
            <div className="sc-dots" role="tablist">
              {DRESSES.map((d, i) => (
                <button
                  key={d.id}
                  className={`sc-dot${i === activeIndex ? " active" : ""}`}
                  onClick={() => setActiveIndex(i)}
                  role="tab"
                  aria-selected={i === activeIndex}
                  aria-label={`View ${d.name}`}
                />
              ))}
            </div>

            {/* Next button */}
            <button className="sc-nav-btn" onClick={() => navigate(1)} aria-label="Next">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                   stroke="currentColor" strokeWidth="1.5"
                   strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* ── CTA bar ── */}
        <div className="sc-cta">
          <span className="sc-cta-text">
            Shop the Look<span className="sc-cta-arrow"> →</span>
          </span>
        </div>

      </div>
    </>
  );
}
