import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Sparkles, SlidersHorizontal } from 'lucide-react';
import { OUTFITS, EXPLORE_CATEGORIES, GENDER_OPTIONS } from '../data/outfits';
import OutfitCard from '../components/OutfitCard';

export default function ExplorePage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedGender, setSelectedGender] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categoryMeta =
    EXPLORE_CATEGORIES.find((c) => c.id === activeCategory) || EXPLORE_CATEGORIES[0];

  const filteredOutfits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return OUTFITS.filter((outfit) => {
      const matchesCat =
        activeCategory === 'All' || outfit.category === activeCategory;
      const matchesGender =
        selectedGender === 'All' ||
        outfit.gender === selectedGender ||
        outfit.gender === 'Unisex';
      const matchesSearch =
        !q ||
        outfit.title.toLowerCase().includes(q) ||
        outfit.subtitle.toLowerCase().includes(q) ||
        outfit.trendTag.toLowerCase().includes(q) ||
        outfit.styles.some((s) => s.toLowerCase().includes(q)) ||
        outfit.colors.some((c) => c.toLowerCase().includes(q));
      return matchesCat && matchesGender && matchesSearch;
    });
  }, [activeCategory, selectedGender, searchQuery]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#9C7248]">
            <Sparkles className="h-3.5 w-3.5" />
            Editorial Lookbook & Trends
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#171412] sm:text-5xl">
            Explore Fashion Collections
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#6E655E]">
            Browse curated outfit combinations across every signature mood—from relaxed
            everyday linen to tailored formalwear, urban streetwear, modern heritage, and
            evening silhouettes.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C7F74]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search color, fabric, or trend..."
            className="w-full rounded-full border border-[#DFD5C8] bg-white py-2.5 pl-11 pr-4 text-xs text-[#171412] placeholder-[#9B9086] outline-none transition focus:border-[#9C7248]"
          />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-y border-[#E6DDD3] py-4">
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
          {EXPLORE_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`whitespace-nowrap rounded-full px-5 py-2 text-xs font-medium tracking-wide transition ${
                  active
                    ? 'bg-[#171412] text-[#FAF8F5] shadow-sm'
                    : 'bg-transparent text-[#645B54] hover:bg-[#EFE9E1] hover:text-[#171412]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Gender Filter */}
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="hidden h-3.5 w-3.5 text-[#9C7248] sm:block" />
          <div className="flex flex-wrap gap-1.5">
            {GENDER_OPTIONS.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setSelectedGender(g.id)}
                className={`rounded-full border px-3 py-1 text-[11px] font-medium transition ${
                  selectedGender === g.id
                    ? 'border-[#9C7248] bg-[#F5ECE2] text-[#7A532E]'
                    : 'border-[#E6DDD3] bg-white text-[#6E655E] hover:border-[#C7B8A7]'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Dynamic Trend Spotlight Banner */}
      <motion.div
        key={categoryMeta.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mt-8 flex flex-col justify-between gap-4 rounded-3xl border border-[#E5DDD4] bg-[#F3EFE9] px-7 py-6 sm:flex-row sm:items-center"
      >
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9C7248]">
            Trend Spotlight • {categoryMeta.label}
          </p>
          <h2 className="mt-1 font-editorial text-3xl font-semibold text-[#171412]">
            {categoryMeta.spotlightTitle}
          </h2>
          <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[#625952] sm:text-sm">
            {categoryMeta.spotlightDesc}
          </p>
        </div>
        <div className="shrink-0 rounded-2xl border border-[#E5DDD4] bg-white px-5 py-3 text-center">
          <p className="font-editorial text-3xl font-semibold text-[#171412]">
            {filteredOutfits.length}
          </p>
          <p className="text-[10px] uppercase tracking-[0.18em] text-[#8A7F76]">
            Curated Looks
          </p>
        </div>
      </motion.div>

      {/* Outfits Editorial Grid */}
      {filteredOutfits.length > 0 ? (
        <div className="mt-9 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredOutfits.map((outfit, idx) => (
            <OutfitCard key={outfit.id} outfit={outfit} index={idx} />
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-3xl border border-[#E6DDD3] bg-white px-6 py-16 text-center">
          <p className="font-editorial text-2xl font-semibold text-[#171412]">
            No looks match that exact filter yet
          </p>
          <p className="mt-2 text-sm text-[#6E655E]">
            Try clearing your search query or switching back to All Collections.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('All');
              setSelectedGender('All');
              setSearchQuery('');
            }}
            className="mt-5 rounded-full bg-[#171412] px-6 py-2.5 text-xs font-medium text-white"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
