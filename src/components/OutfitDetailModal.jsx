import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Bookmark,
  Sparkles,
  CloudSun,
  Layers,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { useStyle } from '../context/StyleContext';

export default function OutfitDetailModal() {
  const {
    activeModalOutfit: outfit,
    setActiveModalOutfit,
    isFavorite,
    toggleFavorite,
  } = useStyle();
  const navigate = useNavigate();

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveModalOutfit(null);
    };
    if (outfit) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [outfit, setActiveModalOutfit]);

  if (!outfit) return null;

  const saved = isFavorite(outfit.id);

  const pieceEntries = [
    outfit.pieces.outerwear && { label: 'Outerwear', value: outfit.pieces.outerwear },
    outfit.pieces.top && { label: 'Top / Drape', value: outfit.pieces.top },
    outfit.pieces.bottom && { label: 'Bottom', value: outfit.pieces.bottom },
    outfit.pieces.footwear && { label: 'Footwear', value: outfit.pieces.footwear },
    outfit.pieces.accessories && { label: 'Accessories', value: outfit.pieces.accessories },
  ].filter(Boolean);

  const handleStyleSimilar = () => {
    const target = outfit;
    setActiveModalOutfit(null);
    navigate('/stylist', {
      state: {
        preset: {
          gender: target.gender,
          style: target.styles[0],
          occasion: target.occasions[0],
          colors: target.colors.slice(0, 3),
          clothingPreferences: target.preferences.slice(0, 2),
        },
      },
    });
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setActiveModalOutfit(null)}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#171412]/65 p-3 backdrop-blur-sm sm:p-6"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          className="relative grid max-h-[92vh] w-full max-w-5xl overflow-hidden rounded-3xl bg-[#FAF8F5] shadow-2xl md:grid-cols-12"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={() => setActiveModalOutfit(null)}
            aria-label="Close look details"
            className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#171412] shadow-sm transition hover:bg-white"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Left Image Pane */}
          <div className="relative bg-[#ECE5DC] md:col-span-5">
            <img
              src={outfit.image}
              alt={outfit.title}
              className="h-72 w-full object-cover object-top md:h-full"
            />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl bg-[#171412]/75 px-4 py-2.5 text-white backdrop-blur-md">
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#D8B892]">
                  Color Harmony
                </p>
                <p className="text-xs text-[#EFE9E1]">{outfit.colors.join(' • ')}</p>
              </div>
              <div className="flex gap-1.5">
                {outfit.paletteHex.map((hex, i) => (
                  <span
                    key={i}
                    className="h-4 w-4 rounded-full border border-white/30"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Styling Dossier */}
          <div className="flex max-h-[60vh] flex-col overflow-y-auto p-6 sm:p-8 md:col-span-7 md:max-h-[92vh]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#EFE8DE] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8C6138]">
                {outfit.trendTag}
              </span>
              <span className="rounded-full border border-[#E2D8CD] px-3 py-1 text-[11px] text-[#6E655E]">
                {outfit.gender}
              </span>
              {outfit.matchScore && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#171412] px-3 py-1 text-[11px] font-medium text-[#FAF8F5]">
                  <Sparkles className="h-3 w-3 text-[#DFB889]" />
                  {outfit.matchScore}% Match
                </span>
              )}
            </div>

            <h2 className="mt-3 font-editorial text-3xl font-semibold text-[#171412] sm:text-4xl">
              {outfit.title}
            </h2>
            <p className="mt-1.5 text-sm text-[#6E655E]">{outfit.subtitle}</p>

            {/* Stylist's Editorial Note */}
            <div className="mt-5 rounded-2xl border border-[#E6DDD3] bg-[#F3EFE9] p-4">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8C6138]">
                <Sparkles className="h-3.5 w-3.5" />
                Personal Stylist’s Note
              </p>
              <p className="mt-2 font-editorial text-lg italic leading-relaxed text-[#241F1B]">
                “{outfit.stylistNote}”
              </p>
            </div>

            {/* Piece-by-Piece Breakdown */}
            <div className="mt-6">
              <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#6E655E]">
                <Layers className="h-3.5 w-3.5 text-[#9C7248]" />
                Curated Ensemble Breakdown
              </h3>
              <ul className="mt-3 divide-y divide-[#EAE2D9] rounded-2xl border border-[#EAE2D9] bg-white">
                {pieceEntries.map((item) => (
                  <li
                    key={item.label}
                    className="flex flex-col gap-0.5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  >
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8C7F74]">
                      {item.label}
                    </span>
                    <span className="text-sm text-[#171412] sm:text-right">
                      {item.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Context Tags */}
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[#EAE2D9] bg-white p-3.5">
                <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8C7F74]">
                  <CloudSun className="h-3.5 w-3.5 text-[#9C7248]" />
                  Ideal Climate & Fabric
                </p>
                <p className="mt-1 text-xs font-medium text-[#171412]">
                  {outfit.weather.join(', ')} Weather
                </p>
                <p className="mt-0.5 text-xs text-[#6E655E]">{outfit.fabricProfile}</p>
              </div>
              <div className="rounded-xl border border-[#EAE2D9] bg-white p-3.5">
                <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8C7F74]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#9C7248]" />
                  Best Suited For
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {outfit.occasions.map((occ) => (
                    <span
                      key={occ}
                      className="rounded-full bg-[#F3EFE9] px-2.5 py-0.5 text-[11px] font-medium text-[#3C352F]"
                    >
                      {occ}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-col gap-3 border-t border-[#E6DDD3] pt-5 sm:flex-row">
              <button
                type="button"
                onClick={() => toggleFavorite(outfit.id)}
                className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition ${
                  saved
                    ? 'border border-[#171412] bg-[#171412] text-[#FAF8F5]'
                    : 'border border-[#171412] bg-white text-[#171412] hover:bg-[#F3EFE9]'
                }`}
              >
                <Bookmark className={`h-4 w-4 ${saved ? 'fill-current text-[#E2BC8E]' : ''}`} />
                <span>{saved ? 'Saved in Style Profile' : 'Save to Style Profile'}</span>
              </button>

              <button
                type="button"
                onClick={handleStyleSimilar}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#9C7248] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#825C36]"
              >
                <span>Style Similar with AI</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
