import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Check,
  RotateCcw,
  UserCheck,
  Wand2,
  SlidersHorizontal,
} from 'lucide-react';
import {
  OUTFITS,
  GENDER_OPTIONS,
  STYLE_OPTIONS,
  OCCASION_OPTIONS,
  COLOR_PALETTE_OPTIONS,
  CLOTHING_PREFERENCES,
} from '../data/outfits';
import { generateStyleRecommendations } from '../utils/stylistEngine';
import { useStyle } from '../context/StyleContext';
import OutfitCard from '../components/OutfitCard';

const ANALYSIS_STEPS = [
  'Reading your personal silhouette & fit cues...',
  'Harmonizing color palette & fabric drape...',
  'Curating occasion-ready combinations...',
];

export default function StylistPage() {
  const { profile, addRecommendationSession, showToast } = useStyle();
  const location = useLocation();

  const [gender, setGender] = useState(profile.gender || 'All');
  const [style, setStyle] = useState(profile.preferredStyles?.[0] || 'Quiet Luxury');
  const [occasion, setOccasion] = useState(profile.defaultOccasion || 'Office');
  const [colors, setColors] = useState(
    profile.favoriteColors?.length ? profile.favoriteColors : ['Ivory', 'Camel', 'Charcoal']
  );
  const [clothingPreferences, setClothingPreferences] = useState(
    profile.clothingPreferences?.length
      ? profile.clothingPreferences
      : ['Tailored Silhouettes', 'Natural Fabrics']
  );

  const [isCurating, setIsCurating] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(0);
  const [recommendations, setRecommendations] = useState(() =>
    generateStyleRecommendations(
      {
        gender: profile.gender || 'All',
        style: profile.preferredStyles?.[0] || 'Quiet Luxury',
        occasion: profile.defaultOccasion || 'Office',
        colors: profile.favoriteColors || ['Ivory', 'Camel'],
        clothingPreferences: profile.clothingPreferences || ['Tailored Silhouettes'],
      },
      OUTFITS
    )
  );
  const [hasGeneratedOnce, setHasGeneratedOnce] = useState(false);

  // Support deep-link preset from "Style Similar with AI" in OutfitDetailModal
  useEffect(() => {
    const preset = location.state?.preset;
    if (preset) {
      if (preset.gender) setGender(preset.gender);
      if (preset.style) setStyle(preset.style);
      if (preset.occasion) setOccasion(preset.occasion);
      if (preset.colors) setColors(preset.colors);
      if (preset.clothingPreferences) setClothingPreferences(preset.clothingPreferences);

      const results = generateStyleRecommendations(preset, OUTFITS);
      setRecommendations(results);
      setHasGeneratedOnce(true);
    }
  }, [location.state]);

  const toggleItem = (list, setter, value) => {
    setter(
      list.includes(value) ? list.filter((item) => item !== value) : [...list, value]
    );
  };

  const applySavedProfile = () => {
    setGender(profile.gender || 'All');
    setStyle(profile.preferredStyles?.[0] || 'Minimalist');
    setOccasion(profile.defaultOccasion || 'Office');
    setColors(profile.favoriteColors || ['Ivory', 'Camel']);
    setClothingPreferences(profile.clothingPreferences || ['Tailored Silhouettes']);
    showToast('Loaded preferences from My Style Profile.');
  };

  const handleCurate = () => {
    setIsCurating(true);
    setAnalysisStep(0);

    const prefs = {
      gender,
      style,
      occasion,
      colors,
      clothingPreferences,
    };

    const t1 = setTimeout(() => setAnalysisStep(1), 280);
    const t2 = setTimeout(() => setAnalysisStep(2), 560);
    const t3 = setTimeout(() => {
      const curated = generateStyleRecommendations(prefs, OUTFITS);
      setRecommendations(curated);
      setHasGeneratedOnce(true);
      setIsCurating(false);
      addRecommendationSession(prefs, curated);
      showToast(`Curated ${curated.length} looks for your ${occasion} edit.`);
    }, 880);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  };

  const handleReset = () => {
    setGender('All');
    setStyle('Minimalist');
    setOccasion('Casual');
    setColors(['Ivory', 'Stone']);
    setClothingPreferences(['Natural Fabrics']);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-[#E6DDD3] pb-8 md:flex-row md:items-end">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#9C7248]">
            <Sparkles className="h-3.5 w-3.5" />
            AI Styling Consultation
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#171412] sm:text-5xl">
            Personalized Outfit Recommendations
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#6E655E]">
            Tell StyleIt about your aesthetic, color mood, clothing preferences, and upcoming
            occasion. Our styling engine curates complete, harmonious outfit combinations.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={applySavedProfile}
            className="inline-flex items-center gap-2 rounded-full border border-[#D8CFC4] bg-white px-4 py-2.5 text-xs font-medium text-[#171412] transition hover:border-[#9C7248]"
          >
            <UserCheck className="h-3.5 w-3.5 text-[#9C7248]" />
            <span>Load My Profile</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E5DDD4] bg-[#F3EFE9] px-4 py-2.5 text-xs font-medium text-[#6E655E] transition hover:text-[#171412]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Main Split Consultation Studio */}
      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        {/* Left Control Panel */}
        <aside className="lg:col-span-5 xl:col-span-4">
          <div className="sticky top-24 space-y-7 rounded-3xl border border-[#E5DDD4] bg-white p-6 shadow-[0_10px_35px_rgba(23,20,18,0.04)] sm:p-7">
            <div className="flex items-center justify-between border-b border-[#EFE8DF] pb-4">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-[#9C7248]" />
                <h2 className="font-editorial text-2xl font-semibold text-[#171412]">
                  Style Consultation
                </h2>
              </div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9C7248]">
                5 Signals
              </span>
            </div>

            {/* 1. Gender / Expression */}
            <div>
              <label className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6E655E]">
                1. Wardrobe Expression
              </label>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {GENDER_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setGender(opt.id)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-medium transition ${
                      gender === opt.id
                        ? 'border-[#171412] bg-[#171412] text-[#FAF8F5]'
                        : 'border-[#E6DDD3] bg-[#FAF8F5] text-[#4C443E] hover:border-[#C7B9A8]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Occasion */}
            <div>
              <label className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6E655E]">
                2. Select Occasion
              </label>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {OCCASION_OPTIONS.map((occ) => (
                  <button
                    key={occ.id}
                    type="button"
                    onClick={() => setOccasion(occ.id)}
                    className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
                      occasion === occ.id
                        ? 'border-[#9C7248] bg-[#9C7248] text-white shadow-sm'
                        : 'border-[#E6DDD3] bg-[#FAF8F5] text-[#4C443E] hover:border-[#9C7248]/50'
                    }`}
                  >
                    {occ.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Preferred Style */}
            <div>
              <label className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6E655E]">
                3. Preferred Aesthetic
              </label>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {STYLE_OPTIONS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setStyle(s.id)}
                    className={`rounded-xl border p-2.5 text-left transition ${
                      style === s.id
                        ? 'border-[#171412] bg-[#F5EFE7]'
                        : 'border-[#EAE2D9] bg-white hover:border-[#CFC3B4]'
                    }`}
                  >
                    <p className="text-xs font-semibold text-[#171412]">{s.label}</p>
                    <p className="mt-0.5 line-clamp-1 text-[10px] text-[#7A7068]">{s.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Favorite Colors */}
            <div>
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6E655E]">
                  4. Favorite Colors
                </label>
                <span className="text-[11px] text-[#8E837A]">{colors.length} selected</span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {COLOR_PALETTE_OPTIONS.map((c) => {
                  const active = colors.includes(c.id);
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => toggleItem(colors, setColors, c.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition ${
                        active
                          ? 'border-[#171412] bg-[#171412] text-white'
                          : 'border-[#E6DDD3] bg-[#FAF8F5] text-[#4C443E] hover:border-[#B9AA9A]'
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-black/15"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span>{c.id}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5. Clothing Preferences */}
            <div>
              <label className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6E655E]">
                5. Clothing Preferences
              </label>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {CLOTHING_PREFERENCES.map((pref) => {
                  const active = clothingPreferences.includes(pref);
                  return (
                    <button
                      key={pref}
                      type="button"
                      onClick={() =>
                        toggleItem(clothingPreferences, setClothingPreferences, pref)
                      }
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition ${
                        active
                          ? 'border-[#9C7248] bg-[#F5ECE2] font-medium text-[#6B4826]'
                          : 'border-[#E6DDD3] bg-white text-[#5D544D] hover:border-[#C7B8A7]'
                      }`}
                    >
                      {active && <Check className="h-3 w-3" />}
                      <span>{pref}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Generate CTA */}
            <button
              type="button"
              onClick={handleCurate}
              disabled={isCurating}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#171412] px-6 py-4 text-sm font-medium tracking-wide text-[#FAF8F5] shadow-lg transition hover:bg-[#2E2824] disabled:opacity-60"
            >
              <Wand2 className={`h-4 w-4 text-[#DFB889] ${isCurating ? 'animate-spin' : ''}`} />
              <span>
                {isCurating ? 'Curating Your Wardrobe...' : 'Curate Personalized Outfits'}
              </span>
            </button>
          </div>
        </aside>

        {/* Right Curated Results Pane */}
        <div className="lg:col-span-7 xl:col-span-8">
          {/* Active Brief Summary Strip */}
          <div className="rounded-2xl border border-[#E6DDD3] bg-[#F3EFE9] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8C6138]">
                  {hasGeneratedOnce ? 'Fresh AI Consultation Ready' : 'Live Preview From Your Brief'}
                </p>
                <h3 className="mt-1 font-editorial text-2xl font-semibold text-[#171412]">
                  {style} • {occasion} Lookbook ({gender})
                </h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {colors.slice(0, 4).map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-[#DFD5C8] bg-white px-3 py-1 text-[11px] text-[#4B433C]"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Loading / Analyzing Overlay State */}
          <AnimatePresence mode="wait">
            {isCurating ? (
              <motion.div
                key="curating"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-8 flex min-h-[420px] flex-col items-center justify-center rounded-3xl border border-[#E6DDD3] bg-white p-10 text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F3EFE9] text-[#9C7248]">
                  <Sparkles className="h-7 w-7 animate-pulse" />
                </div>
                <h3 className="mt-5 font-editorial text-3xl font-semibold text-[#171412]">
                  Your AI Stylist is Curating...
                </h3>
                <p className="mt-2 text-sm text-[#6E655E]">
                  {ANALYSIS_STEPS[analysisStep]}
                </p>
                <div className="mt-6 h-1.5 w-56 overflow-hidden rounded-full bg-[#EDE6DC]">
                  <motion.div
                    initial={{ width: '15%' }}
                    animate={{ width: `${(analysisStep + 1) * 33}%` }}
                    className="h-full rounded-full bg-[#9C7248]"
                  />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-8 grid gap-7 sm:grid-cols-2"
              >
                {recommendations.map((outfit, idx) => (
                  <OutfitCard
                    key={`${outfit.id}-${idx}`}
                    outfit={outfit}
                    showMatchScore
                    index={idx}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
