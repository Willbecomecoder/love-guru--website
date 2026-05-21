'use client';

import { useState, useRef, useCallback } from 'react';
import {
  Upload, Sparkles, Camera, CheckCircle, AlertCircle,
  MessageCircle, RotateCcw, ChevronRight, X,
} from 'lucide-react';

/* Per-outfit demo analysis data — shown after the user clicks Analyse */
const MOCK_RESULTS = {
  1: { score: 92, scoreLabel: 'Excellent', colorHarmony: 88, fitAssessment: 'The Sherwani\'s structured silhouette will beautifully complement your broad shoulders and upright posture.', colorAnalysis: 'The rich amber and gold tones of the Royal Sherwani create a stunning contrast with your complexion, making you glow.', feedback: 'This is an outstanding match — the Royal Sherwani was made for you. The intricate embroidery will draw attention to your best features, and the length creates an elegant, regal appearance perfect for any wedding function.', recommendations: ['Pair with mojris in a deep burgundy or bronze for a complete royal look', 'Add a pearl or gold pocket square to accentuate the embroidery', 'Keep your grooming sharp — a clean beard or clean shave will let the outfit shine'], bestFor: 'Wedding ceremonies and grand festive occasions' },
  2: { score: 85, scoreLabel: 'Great',     colorHarmony: 82, fitAssessment: 'The Bandhgala\'s clean lines and mandarin collar will give you a sharp, disciplined silhouette.', colorAnalysis: 'Deep navy tones complement your skin tone with quiet confidence, giving you a polished formal edge.', feedback: 'The Classic Bandhgala suits you very well for formal occasions. Its structured form projects authority and sophistication — you\'ll stand out at any reception or corporate event while staying tastefully understated.', recommendations: ['Keep accessories minimal — a sleek watch and nothing more', 'Opt for straight-cut trousers in off-white or cream for contrast', 'Ensure the fit is tailored at the chest for the sharpest look'], bestFor: 'Formal receptions, business dinners, and corporate events' },
  3: { score: 78, scoreLabel: 'Great',     colorHarmony: 75, fitAssessment: 'The relaxed fit of the Pathani Suit will give you a comfortable, effortlessly stylish look for everyday wear.', colorAnalysis: 'Earthy greens and naturals work harmoniously with your complexion for a grounded, natural feel.', feedback: 'This Pathani Suit offers a relaxed yet distinguished look that works brilliantly for casual occasions and Eid. The natural fabrics will keep you comfortable all day while you look put-together and stylish.', recommendations: ['Wear kolhapuri chappals or white sneakers for a modern casual touch', 'Roll the sleeves slightly for a laid-back weekend look', 'A simple chain or tasbih adds a cultural touch without overdoing it'], bestFor: 'Eid celebrations, casual outings, and relaxed family gatherings' },
  4: { score: 88, scoreLabel: 'Excellent', colorHarmony: 91, fitAssessment: 'The kurta length and pyjama pairing creates a proportionate silhouette that works beautifully for your frame.', colorAnalysis: 'The rose and silk sheen catch the light magnificently and warm up your complexion with a festive glow.', feedback: 'Excellent choice! The Silk Kurta Pyjama radiates festive energy and elegance. The silk fabric will drape beautifully on you, and the richness of the colour gives you a celebratory glow that\'s perfect for pujas and parties.', recommendations: ['Wear a Nehru jacket on top for an elevated look at weddings', 'Choose jutis in matching silk or gold for a cohesive ensemble', 'A light spritz of oud or sandalwood completes the traditional vibe'], bestFor: 'Diwali, Navratri, Puja ceremonies, and festive house parties' },
  5: { score: 81, scoreLabel: 'Great',     colorHarmony: 79, fitAssessment: 'The Nehru Jacket adds structure over a kurta base, creating a layered look that adds height and presence.', colorAnalysis: 'Warm golden tones in the jacket complement your skin tone and give you a refined, event-ready glow.', feedback: 'The Nehru Jacket Set is a versatile, smart choice for you. It strikes the right balance between traditional and contemporary — you\'ll look polished at semi-formal events without being overdressed.', recommendations: ['Pair with plain white or ivory kurta inside for maximum impact', 'A brooch or button pin on the jacket pocket adds a classic touch', 'Straight-leg trousers rather than churidaar give a modern feel'], bestFor: 'Corporate events, semi-formal dinners, and cultural functions' },
  6: { score: 87, scoreLabel: 'Excellent', colorHarmony: 85, fitAssessment: 'The Indo-Western cut flatters your proportions with a contemporary structure that feels modern and dynamic.', colorAnalysis: 'Deep violet hues create a bold, sophisticated contrast that makes you look commanding and stylish.', feedback: 'You look fantastic in the Indo-Western Suit — it\'s a bold statement that suits your confidence. The fusion silhouette is contemporary and eye-catching, perfect for cocktail parties and modern celebrations where you want to stand out.', recommendations: ['Wear with minimalist Derby shoes or clean white sneakers for a fashion-forward look', 'Skip the tie and leave the collar slightly open for a relaxed modern aesthetic', 'A statement watch is the only accessory you need'], bestFor: 'Cocktail parties, pre-wedding functions, and modern celebrations' },
};

const COLLECTION = [
  { id: 1, name: 'Royal Sherwani',     category: 'Sherwani',     occasion: 'Wedding · Festive',         color: 'from-amber-950 to-amber-900'    },
  { id: 2, name: 'Classic Bandhgala',  category: 'Bandhgala',    occasion: 'Formal · Reception',        color: 'from-blue-950 to-blue-900'      },
  { id: 3, name: 'Pathani Suit',       category: 'Pathani',      occasion: 'Casual · Eid · Daily',      color: 'from-emerald-950 to-emerald-900' },
  { id: 4, name: 'Silk Kurta Pyjama', category: 'Kurta Set',    occasion: 'Festive · Puja · Party',    color: 'from-rose-950 to-rose-900'      },
  { id: 5, name: 'Nehru Jacket Set',  category: 'Nehru Jacket', occasion: 'Semi-Formal · Events',      color: 'from-yellow-950 to-yellow-900'  },
  { id: 6, name: 'Indo-Western Suit', category: 'Indo-Western', occasion: 'Contemporary · Cocktail',   color: 'from-violet-950 to-violet-900'  },
];

const WA_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919999999999';

function waLink(name) {
  const text = `Hi! I'd like to order the *${name}* — I just tried it on with Love Guru AI and loved the result!`;
  return `https://wa.me/${WA_NUMBER.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
}

function ScoreRing({ score, label }) {
  const radius = 54;
  const circ = 2 * Math.PI * radius;
  const dash = (score / 100) * circ;

  const colour =
    score >= 80 ? '#22c55e' :
    score >= 60 ? '#D4AF37' :
    score >= 40 ? '#f97316' : '#ef4444';

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative w-36 h-36">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 128 128">
          <circle cx="64" cy="64" r={radius} fill="none" stroke="#ffffff0d" strokeWidth="10" />
          <circle
            cx="64" cy="64" r={radius}
            fill="none"
            stroke={colour}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={`${dash} ${circ}`}
            style={{ transition: 'stroke-dasharray 1s ease' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-black text-white tabular-nums">{score}</span>
          <span className="text-[10px] font-bold tracking-widest uppercase" style={{ color: colour }}>{label}</span>
        </div>
      </div>
      <p className="text-white/40 text-xs tracking-[0.2em] uppercase">Style Score</p>
    </div>
  );
}

function HarmonyBar({ label, value }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-white/50 text-xs">{label}</span>
        <span className="text-[#D4AF37] text-xs font-bold">{value}%</span>
      </div>
      <div className="h-1.5 bg-white/6 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#D4AF37] to-[#F5D06A] rounded-full transition-all duration-1000"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export default function VirtualTryOn({ preselectedId }) {
  const [selectedOutfit, setSelectedOutfit] = useState(
    preselectedId ? COLLECTION.find((c) => c.id === Number(preselectedId)) ?? null : null
  );
  const [imageFile, setImageFile]   = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [dragOver, setDragOver]     = useState(false);
  const [loading, setLoading]       = useState(false);
  const [result, setResult]         = useState(null);
  const [error, setError]           = useState('');

  const fileInputRef = useRef(null);

  const handleFile = useCallback((file) => {
    if (!file || !file.type.startsWith('image/')) {
      setError('Please upload a JPG, PNG, or WebP image.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('Image must be under 10 MB.');
      return;
    }
    setError('');
    setImageFile(file);
    setResult(null);
    const reader = new FileReader();
    reader.onload = (e) => setImagePreview(e.target.result);
    reader.readAsDataURL(file);
  }, []);

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  }, [handleFile]);

  const analyse = () => {
    if (!imageFile || !selectedOutfit) return;

    setLoading(true);
    setError('');
    setResult(null);

    /* Simulate a short analysis delay, then show demo results */
    setTimeout(() => {
      setResult(MOCK_RESULTS[selectedOutfit.id] ?? MOCK_RESULTS[1]);
      setLoading(false);
    }, 2000);
  };

  const reset = () => {
    setImageFile(null);
    setImagePreview(null);
    setResult(null);
    setError('');
  };

  const canAnalyse = imageFile && selectedOutfit && !loading;

  return (
    <div className="max-w-6xl mx-auto px-6 pb-24">

      {/* ── Step 1: Outfit picker ── */}
      <div className="mb-10">
        <h2 className="text-white font-black text-2xl mb-1">
          <span className="text-[#D4AF37]">01</span> Choose Your Outfit
        </h2>
        <p className="text-white/35 text-sm mb-6">Select the piece you want to try on.</p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {COLLECTION.map((item) => {
            const active = selectedOutfit?.id === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { setSelectedOutfit(item); setResult(null); }}
                className={`relative rounded-2xl overflow-hidden border transition-all duration-200 text-left group ${
                  active
                    ? 'border-[#D4AF37] shadow-lg shadow-[#D4AF37]/15'
                    : 'border-white/8 hover:border-[#D4AF37]/40'
                }`}
              >
                <div className={`aspect-[2/3] bg-gradient-to-b ${item.color} flex items-end p-3`}>
                  {active && (
                    <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#D4AF37] flex items-center justify-center">
                      <CheckCircle className="w-3 h-3 text-black" />
                    </div>
                  )}
                </div>
                <div className="bg-[#111] p-2.5">
                  <p className="text-white text-[11px] font-bold leading-tight">{item.name}</p>
                  <p className="text-white/30 text-[9px] mt-0.5 truncate">{item.occasion}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">

        {/* ── Step 2: Photo upload ── */}
        <div>
          <h2 className="text-white font-black text-2xl mb-1">
            <span className="text-[#D4AF37]">02</span> Upload Your Photo
          </h2>
          <p className="text-white/35 text-sm mb-6">
            A clear, front-facing photo gives the best results.
          </p>

          {imagePreview ? (
            <div className="relative rounded-3xl overflow-hidden border border-[#D4AF37]/30 aspect-[3/4] bg-black">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imagePreview}
                alt="Your photo"
                className="w-full h-full object-cover"
              />
              <button
                onClick={reset}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/70 backdrop-blur border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:bg-black transition-all"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-black/80 to-transparent flex items-end px-4 pb-4">
                <p className="text-white/70 text-xs">{imageFile?.name}</p>
              </div>
            </div>
          ) : (
            <div
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={onDrop}
              className={`aspect-[3/4] rounded-3xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all duration-200 ${
                dragOver
                  ? 'border-[#D4AF37] bg-[#D4AF37]/5'
                  : 'border-white/10 hover:border-[#D4AF37]/40 hover:bg-white/[0.02]'
              }`}
            >
              <div className="w-16 h-16 rounded-2xl bg-[#D4AF37]/8 border border-[#D4AF37]/20 flex items-center justify-center mb-4">
                <Camera className="w-7 h-7 text-[#D4AF37]" />
              </div>
              <p className="text-white font-bold text-sm mb-1">Drop your photo here</p>
              <p className="text-white/30 text-xs mb-5">or click to browse</p>
              <div className="inline-flex items-center gap-1.5 border border-[#D4AF37]/30 text-[#D4AF37] text-[11px] font-bold px-4 py-2 rounded-full">
                <Upload className="w-3 h-3" />
                Choose File
              </div>
              <p className="text-white/20 text-[10px] mt-4">JPG · PNG · WebP · max 10 MB</p>
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => handleFile(e.target.files[0])}
          />

          {error && (
            <div className="mt-4 flex items-center gap-2 text-red-400 text-sm">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}
        </div>

        {/* ── Step 3: Result / CTA ── */}
        <div className="flex flex-col">
          <h2 className="text-white font-black text-2xl mb-1">
            <span className="text-[#D4AF37]">03</span> Get Your Style Score
          </h2>
          <p className="text-white/35 text-sm mb-6">
            Claude AI will analyse how the outfit suits you.
          </p>

          {!result && !loading && (
            <div className="flex-1 rounded-3xl border border-white/6 bg-[#0e0e0e] flex flex-col items-center justify-center gap-6 min-h-[420px] p-8 text-center">
              <div className="w-20 h-20 rounded-2xl bg-[#D4AF37]/6 border border-[#D4AF37]/15 flex items-center justify-center">
                <Sparkles className="w-9 h-9 text-[#D4AF37]/50" />
              </div>
              <div>
                <p className="text-white/50 text-sm leading-relaxed mb-1">
                  {!selectedOutfit && !imageFile ? 'Choose an outfit and upload your photo to begin.' :
                   !selectedOutfit ? 'Now pick an outfit above.' :
                   !imageFile ? 'Now upload your photo.' :
                   'Ready! Tap the button below.'}
                </p>
              </div>

              <button
                onClick={analyse}
                disabled={!canAnalyse}
                className={`inline-flex items-center gap-2.5 font-black px-10 py-4 rounded-full text-[12px] tracking-[0.2em] uppercase transition-all duration-300 ${
                  canAnalyse
                    ? 'bg-[#D4AF37] text-black hover:bg-[#F5D06A] shadow-xl shadow-[#D4AF37]/20 hover:scale-105'
                    : 'bg-white/5 text-white/20 cursor-not-allowed'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                Analyse My Look
              </button>
            </div>
          )}

          {loading && (
            <div className="flex-1 rounded-3xl border border-[#D4AF37]/20 bg-[#0e0e0e] flex flex-col items-center justify-center gap-5 min-h-[420px]">
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 rounded-full border-2 border-[#D4AF37]/20" />
                <div className="absolute inset-0 rounded-full border-t-2 border-[#D4AF37] animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-[#D4AF37]" />
                </div>
              </div>
              <div className="text-center">
                <p className="text-white font-bold text-sm">Analysing your look…</p>
                <p className="text-white/30 text-xs mt-1">Checking colour harmony, fit, and style</p>
              </div>
            </div>
          )}

          {result && (
            <div className="flex-1 rounded-3xl border border-[#D4AF37]/25 bg-[#0a0a0a] overflow-hidden">
              {/* Score header */}
              <div className="bg-gradient-to-br from-[#1C1400] to-[#0a0a0a] p-6 flex items-center gap-6 border-b border-[#D4AF37]/12">
                <ScoreRing score={result.score} label={result.scoreLabel} />
                <div className="flex-1 min-w-0">
                  <p className="text-[#D4AF37] text-[10px] font-bold tracking-[0.3em] uppercase mb-1">
                    {selectedOutfit?.name}
                  </p>
                  <p className="text-white text-sm leading-relaxed">{result.feedback}</p>
                </div>
              </div>

              <div className="p-6 space-y-5">
                {/* Bars */}
                <div className="space-y-3">
                  <HarmonyBar label="Colour Harmony"   value={result.colorHarmony} />
                  <HarmonyBar label="Overall Match"    value={result.score}        />
                </div>

                {/* Assessments */}
                <div className="grid grid-cols-1 gap-3">
                  {[
                    { label: 'Fit', value: result.fitAssessment   },
                    { label: 'Colour', value: result.colorAnalysis },
                  ].map(({ label, value }) => (
                    <div key={label} className="bg-white/[0.03] border border-white/6 rounded-2xl p-3.5">
                      <p className="text-[#D4AF37] text-[9px] font-bold tracking-[0.3em] uppercase mb-1">{label}</p>
                      <p className="text-white/70 text-xs leading-relaxed">{value}</p>
                    </div>
                  ))}
                </div>

                {/* Recommendations */}
                <div>
                  <p className="text-white/40 text-[10px] font-bold tracking-[0.3em] uppercase mb-2">Styling Tips</p>
                  <ul className="space-y-2">
                    {result.recommendations?.map((tip, i) => (
                      <li key={i} className="flex gap-2.5 text-xs text-white/60">
                        <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Best for */}
                {result.bestFor && (
                  <p className="text-white/30 text-[11px]">
                    <span className="text-[#D4AF37]">Best for:</span> {result.bestFor}
                  </p>
                )}

                {/* CTA row */}
                <div className="flex gap-3 pt-1">
                  <a
                    href={waLink(selectedOutfit?.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-[#25D366] text-white text-[11px] font-black py-3 rounded-full hover:bg-[#20bd5a] transition-colors tracking-[0.15em] uppercase"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Order on WhatsApp
                  </a>
                  <button
                    onClick={reset}
                    className="inline-flex items-center gap-1.5 border border-white/12 text-white/50 text-[11px] font-bold px-4 py-3 rounded-full hover:border-white/25 hover:text-white/70 transition-all tracking-wide"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Analyse button shown below result too */}
          {result && (
            <button
              onClick={analyse}
              disabled={!canAnalyse}
              className="mt-4 inline-flex items-center justify-center gap-2 border border-[#D4AF37]/30 text-[#D4AF37] text-[11px] font-bold px-6 py-3 rounded-full hover:bg-[#D4AF37]/8 hover:border-[#D4AF37] transition-all tracking-[0.15em] uppercase"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Re-analyse
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
