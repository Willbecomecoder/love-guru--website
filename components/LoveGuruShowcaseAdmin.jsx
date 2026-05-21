'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { GripVertical, Plus, Trash2, Eye, Save } from 'lucide-react';
import LoveGuruShowcase from '@/components/LoveGuruShowcase';

const STORAGE_KEY = 'love-guru-showcase-admin-state';

const DEFAULT_CARDS = [
  {
    id: 'card-1',
    name: 'Korean Silk Shirt',
    label: 'New Arrival',
    description: 'Premium poly blend with soft drape, designed for elevated everyday style.',
    sizes: 'S · M · L · XL',
    buttonText: 'ORDER VIA WHATSAPP',
    image: 'https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=900&q=80',
    ctaLink: 'https://wa.me/919999999999?text=Hi%20Love%20Guru%2C%20I%20want%20to%20order%20the%20Korean%20Silk%20Shirt.',
    active: true,
  },
  {
    id: 'card-2',
    name: 'Tailored Overshirt',
    label: 'Limited Edit',
    description: 'Structured silhouette with luxurious matte finish — the perfect evening layer.',
    sizes: 'S · M · L · XL',
    buttonText: 'ORDER VIA WHATSAPP',
    image: 'https://images.unsplash.com/photo-1530187587688-761c5f4e884f?auto=format&fit=crop&w=900&q=80',
    ctaLink: 'https://wa.me/919999999999?text=Hi%20Love%20Guru%2C%20I%20would%20like%20the%20Tailored%20Overshirt.',
    active: true,
  },
  {
    id: 'card-3',
    name: 'Minimalist Cargo Pant',
    label: 'Best Seller',
    description: 'Sharp tailoring, premium fabric, and a refined monochrome finish.',
    sizes: 'S · M · L · XL',
    buttonText: 'ORDER VIA WHATSAPP',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80',
    ctaLink: 'https://wa.me/919999999999?text=Hi%20Love%20Guru%2C%20I%20want%20to%20order%20the%20Minimalist%20Cargo%20Pant.',
    active: true,
  },
];

export default function LoveGuruShowcaseAdmin() {
  const [cards, setCards] = useState(DEFAULT_CARDS);
  const [selectedId, setSelectedId] = useState(DEFAULT_CARDS[0].id);
  const [dragOverId, setDragOverId] = useState(null);
  const [previewMode, setPreviewMode] = useState(true);
  const selectedCard = useMemo(
    () => cards.find((card) => card.id === selectedId) ?? cards[0],
    [cards, selectedId]
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setCards(parsed);
          setSelectedId(parsed[0]?.id ?? DEFAULT_CARDS[0].id);
        }
      } catch (error) {
        console.warn('Invalid admin storage state', error);
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
  }, [cards]);

  const handleDragStart = (id) => {
    setDragOverId(id);
  };

  const handleDrop = (targetId) => {
    if (dragOverId === null || dragOverId === targetId) return;

    const sourceIndex = cards.findIndex((card) => card.id === dragOverId);
    const targetIndex = cards.findIndex((card) => card.id === targetId);
    const updated = [...cards];
    const [removed] = updated.splice(sourceIndex, 1);
    updated.splice(targetIndex, 0, removed);
    setCards(updated);
    setDragOverId(null);
  };

  const updateCard = (key, value) => {
    setCards((current) =>
      current.map((card) =>
        card.id === selectedCard.id ? { ...card, [key]: value } : card
      )
    );
  };

  const addCard = () => {
    const nextCard = {
      id: `card-${Date.now()}`,
      name: 'New Luxe Style',
      label: 'New Arrival',
      description: 'Edit the text, upload your own image, and update WhatsApp CTA.',
      sizes: 'S · M · L · XL',
      buttonText: 'ORDER VIA WHATSAPP',
      image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80',
      ctaLink: 'https://wa.me/919999999999?text=Hi%20Love%20Guru%2C%20I%20would%20like%20this%20look.',
      active: true,
    };
    setCards((current) => [...current, nextCard]);
    setSelectedId(nextCard.id);
  };

  const deleteCard = (id) => {
    setCards((current) => current.filter((card) => card.id !== id));
    if (selectedId === id && cards.length > 1) {
      const next = cards.find((card) => card.id !== id);
      setSelectedId(next?.id ?? null);
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file || !selectedCard) return;

    const url = URL.createObjectURL(file);
    updateCard('image', url);
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <div className="mx-auto flex max-w-[1480px] flex-col gap-8 px-6 py-10 xl:px-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.4em] text-pink-300/60">Admin Builder</p>
            <h1 className="mt-3 text-4xl font-black tracking-tight text-white sm:text-5xl">
              Love Guru Showcase Editor
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/50">
              Drag, reorder, edit product slides, toggle cards live, and preview the premium swipe section in real time.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPreviewMode((value) => !value)}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-pink-300/40 hover:bg-white/10"
            >
              <Eye className="h-4 w-4 text-pink-300" />
              {previewMode ? 'Hide Preview' : 'Show Preview'}
            </button>
            <button
              type="button"
              onClick={addCard}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 via-fuchsia-500 to-pink-300 px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#0A0A0A] shadow-[0_20px_50px_rgba(236,72,153,0.22)]"
            >
              <Plus className="h-4 w-4" />
              Add Card
            </button>
          </div>
        </div>

        <div className="grid gap-8 xl:grid-cols-[360px_1fr]">
          <div className="space-y-6 rounded-[32px] border border-white/10 bg-white/5 p-5 shadow-[0_40px_120px_rgba(0,0,0,0.18)] backdrop-blur-xl">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.34em] text-pink-300/80">Drag Order</p>
                <p className="mt-1 text-sm text-white/60">Reorder cards to set the swipe flow.</p>
              </div>
              <span className="rounded-full bg-white/5 px-3 py-2 text-[11px] uppercase tracking-[0.25em] text-pink-200/90">
                {cards.length} slides
              </span>
            </div>

            <div className="space-y-4">
              {cards.map((card) => (
                <div
                  key={card.id}
                  draggable
                  onDragStart={() => handleDragStart(card.id)}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={() => handleDrop(card.id)}
                  onClick={() => setSelectedId(card.id)}
                  className={`group flex cursor-pointer items-center justify-between gap-4 rounded-3xl border px-4 py-4 transition ${
                    selectedCard.id === card.id ? 'border-pink-300/40 bg-pink-300/10' : 'border-white/10 bg-white/5 hover:border-pink-300/20 hover:bg-white/10'
                  }`}
                >
                  <div>
                    <p className="font-semibold text-white">{card.name}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.28em] text-white/40">{card.label}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <GripVertical className="h-5 w-5 text-white/40" />
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        deleteCard(card.id);
                      }}
                      className="rounded-full bg-white/5 p-2 text-white/60 transition hover:bg-pink-300/20 hover:text-pink-100"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6">
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-[0_40px_120px_rgba(0,0,0,0.18)] backdrop-blur-xl">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.36em] text-pink-300/80">Slide Editor</p>
                  <h2 className="mt-2 text-xl font-black text-white">Edit Slide</h2>
                </div>
                <button
                  type="button"
                  onClick={() => window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cards))}
                  className="inline-flex items-center gap-2 rounded-full bg-pink-500 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0A0A0A]"
                >
                  <Save className="h-4 w-4" />
                  Save
                </button>
              </div>

              <div className="mt-6 space-y-4">
                <label className="block text-sm text-white/70">Product Name</label>
                <input
                  value={selectedCard.name}
                  onChange={(event) => updateCard('name', event.target.value)}
                  className="admin-input"
                />

                <label className="block text-sm text-white/70">Slide Label</label>
                <input
                  value={selectedCard.label}
                  onChange={(event) => updateCard('label', event.target.value)}
                  className="admin-input"
                />

                <label className="block text-sm text-white/70">Sizes</label>
                <input
                  value={selectedCard.sizes}
                  onChange={(event) => updateCard('sizes', event.target.value)}
                  className="admin-input"
                />

                <label className="block text-sm text-white/70">WhatsApp CTA</label>
                <input
                  value={selectedCard.buttonText}
                  onChange={(event) => updateCard('buttonText', event.target.value)}
                  className="admin-input"
                />

                <label className="block text-sm text-white/70">Description</label>
                <textarea
                  rows={3}
                  value={selectedCard.description}
                  onChange={(event) => updateCard('description', event.target.value)}
                  className="admin-input min-h-[120px] resize-none"
                />

                <label className="block text-sm text-white/70">WhatsApp Link</label>
                <input
                  value={selectedCard.ctaLink}
                  onChange={(event) => updateCard('ctaLink', event.target.value)}
                  className="admin-input"
                />

                <label className="block text-sm text-white/70">Upload Image</label>
                <input type="file" accept="image/*" onChange={handleFileChange} className="admin-input" />

                <div className="flex items-center gap-3">
                  <label className="inline-flex items-center gap-3 rounded-full bg-white/5 px-4 py-3 text-sm text-white/70">
                    <input
                      type="checkbox"
                      checked={selectedCard.active}
                      onChange={(event) => updateCard('active', event.target.checked)}
                      className="h-4 w-4 rounded border border-white/10 bg-[#111] text-pink-400"
                    />
                    Active slide
                  </label>
                </div>
              </div>
            </div>

            {previewMode ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="overflow-hidden rounded-[42px] border border-white/10 bg-[#070708] shadow-[0_40px_110px_rgba(0,0,0,0.24)]"
              >
                <LoveGuruShowcase products={cards.filter((card) => card.active)} />
              </motion.div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
