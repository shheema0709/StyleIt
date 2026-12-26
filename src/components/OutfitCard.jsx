import React from 'react';
import { motion } from 'framer-motion';
import { Bookmark, Sparkles, ArrowUpRight } from 'lucide-react';
import { useStyle } from '../context/StyleContext';

export default function OutfitCard({ outfit, showMatchScore = false, index = 0 }) {
  const { isFavorite, toggleFavorite, setActiveModalOutfit } = useStyle();
  const saved = isFavorite(outfit.id);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3) }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#E8E0D7] bg-white shadow-[0_2px_20px_rgba(23,20,18,0.03)] transition-all duration-300 hover:border-[#D4C6B6] hover:shadow-[0_14px_38px_rgba(23,20,18,0.08)]"
    >
      {/* Editorial Image Container */}
      <div
        className="relative aspect-[3/4] cursor-pointer overflow-hidden bg-[#EFEAE2]"
        onClick={() => setActiveModalOutfit(outfit)}
      >
        <img
          src={outfit.image}
          alt={outfit.title}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />

        {/* Subtle Bottom Gradient */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#171412]/65 via-[#171412]/15 to-transparent" />

        {/* Top Badges */}
        <div className="absolute left-3.5 top-3.5 flex flex-wrap items-center gap-2">
          {showMatchScore && outfit.matchScore ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#171412]/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#FAF8F5] backdrop-blur-md">
              <Sparkles className="h-3 w-3 text-[#DFB889]" />
              {outfit.matchScore}% Style Match
            </span>
          ) : (
            <span className="rounded-full bg-[#FAF8F5]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#171412] backdrop-blur-md">
              {outfit.trendTag}
            </span>
          )}
        </div>

        {/* Save Look Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(outfit.id);
          }}
          aria-label={saved ? 'Remove from saved looks' : 'Save look'}
          className={`absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all ${
            saved
              ? 'bg-[#171412] text-[#E6C397] shadow-md'
              : 'bg-[#FAF8F5]/85 text-[#171412] hover:bg-white'
          }`}
        >
          <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
        </button>

        {/* Bottom Overlay Tags */}
        <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between">
          <div className="flex flex-wrap gap-1.5">
            {outfit.occasions.slice(0, 2).map((occ) => (
              <span
                key={occ}
                className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-white backdrop-blur-md"
              >
                {occ}
              </span>
            ))}
          </div>
          <span className="rounded-full bg-black/35 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[#F4ECE3] backdrop-blur-sm">
            {outfit.gender}
          </span>
        </div>
      </div>

      {/* Editorial Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9C7248]">
              {outfit.category} • {outfit.styles[0]}
            </p>
            <h3
              onClick={() => setActiveModalOutfit(outfit)}
              className="mt-1 cursor-pointer font-editorial text-2xl font-semibold leading-snug text-[#171412] transition-colors group-hover:text-[#8C6138]"
            >
              {outfit.title}
            </h3>
          </div>
        </div>

        <p className="mt-1.5 text-xs leading-relaxed text-[#6E655E]">
          {outfit.subtitle}
        </p>

        {/* AI Personal Rationale (when present) */}
        {outfit.personalRationale && (
          <div className="mt-3.5 rounded-xl border border-[#EFE7DD] bg-[#FAF7F2] px-3.5 py-2.5 text-xs leading-relaxed text-[#4C433D]">
            <span className="font-semibold text-[#8C6138]">Stylist Note: </span>
            {outfit.personalRationale}
          </div>
        )}

        {/* Color Palette & Inspect Trigger */}
        <div className="mt-auto flex items-center justify-between border-t border-[#F0EAE2] pt-4 mt-4">
          <div className="flex items-center gap-1.5" title="Color Harmony Palette">
            {outfit.paletteHex.map((hex, i) => (
              <span
                key={`${outfit.id}-swatch-${i}`}
                className="h-3.5 w-3.5 rounded-full border border-black/10"
                style={{ backgroundColor: hex }}
              />
            ))}
            <span className="ml-1 text-[10px] text-[#8A7F76]">Palette</span>
          </div>

          <button
            type="button"
            onClick={() => setActiveModalOutfit(outfit)}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#171412] transition hover:text-[#9C7248]"
          >
            <span>Inspect Look</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
