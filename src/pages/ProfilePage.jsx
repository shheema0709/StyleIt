import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Bookmark,
  Clock,
  Sliders,
  Check,
  Trash2,
  ArrowRight,
  Save,
} from 'lucide-react';
import { useStyle } from '../context/StyleContext';
import {
  OUTFITS,
  GENDER_OPTIONS,
  STYLE_OPTIONS,
  OCCASION_OPTIONS,
  COLOR_PALETTE_OPTIONS,
  CLOTHING_PREFERENCES,
} from '../data/outfits';
import { computeStylePersona } from '../utils/stylistEngine';
import OutfitCard from '../components/OutfitCard';

export default function ProfilePage() {
  const {
    profile,
    updateProfile,
    favoriteOutfits,
    recommendationHistory,
    clearHistory,
    setActiveModalOutfit,
  } = useStyle();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('favorites');

  // Local editable form state synced with profile
  const [name, setName] = useState(profile.name || '');
  const [gender, setGender] = useState(profile.gender || 'All');
  const [preferredStyles, setPreferredStyles] = useState(
    profile.preferredStyles || ['Quiet Luxury']
  );
  const [favoriteColors, setFavoriteColors] = useState(
    profile.favoriteColors || ['Ivory', 'Camel']
  );
  const [clothingPreferences, setClothingPreferences] = useState(
    profile.clothingPreferences || ['Tailored Silhouettes']
  );
  const [defaultOccasion, setDefaultOccasion] = useState(
    profile.defaultOccasion || 'Office'
  );

  const persona = computeStylePersona(profile);

  const toggleMulti = (list, setter, value) => {
    setter(
      list.includes(value) ? list.filter((x) => x !== value) : [...list, value]
    );
  };

  const handleSavePreferences = (e) => {
    e.preventDefault();
    updateProfile({
      name: name.trim() || 'StyleIt Member',
      gender,
      preferredStyles: preferredStyles.length ? preferredStyles : ['Minimalist'],
      favoriteColors: favoriteColors.length ? favoriteColors : ['Ivory'],
      clothingPreferences,
      defaultOccasion,
    });
  };

  const formatDate = (iso) => {
    try {
      return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      }).format(new Date(iso));
    } catch {
      return 'Recently';
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Personal Style Identity Header Card */}
      <section className="overflow-hidden rounded-[2rem] bg-[#171412] p-7 text-[#FAF8F5] shadow-xl sm:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#362F2A] bg-[#241F1B] px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#DFB889]">
              <Sparkles className="h-3 w-3" />
              Personal Style DNA
            </span>
            <h1 className="mt-4 font-editorial text-4xl font-semibold sm:text-5xl">
              {profile.name}
            </h1>
            <p className="mt-1.5 font-editorial text-2xl italic text-[#DFB889]">
              {persona.title}
            </p>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#BFB5AC]">
              {persona.tagline}
            </p>

            {/* Color Palette Swatches */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#9A8F85]">
                Signature Palette:
              </span>
              {(profile.favoriteColors || []).slice(0, 5).map((colName) => {
                const match = COLOR_PALETTE_OPTIONS.find((c) => c.id === colName);
                return (
                  <span
                    key={colName}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#352E28] bg-[#231E1A] px-3 py-1 text-xs text-[#E7DFD6]"
                  >
                    {match && (
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-white/25"
                        style={{ backgroundColor: match.hex }}
                      />
                    )}
                    {colName}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Right Profile Summary Stats */}
          <div className="grid grid-cols-3 gap-3 lg:col-span-5">
            <div className="rounded-2xl border border-[#2F2924] bg-[#211C18] p-4 text-center">
              <p className="font-editorial text-3xl font-semibold text-white">
                {favoriteOutfits.length}
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-[#A89E94]">
                Saved Looks
              </p>
            </div>
            <div className="rounded-2xl border border-[#2F2924] bg-[#211C18] p-4 text-center">
              <p className="font-editorial text-3xl font-semibold text-white">
                {recommendationHistory.length}
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-[#A89E94]">
                AI Sessions
              </p>
            </div>
            <div className="rounded-2xl border border-[#2F2924] bg-[#211C18] p-4 text-center">
              <p className="font-editorial text-3xl font-semibold text-[#DFB889]">
                {profile.defaultOccasion}
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-[#A89E94]">
                Focus Mood
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Navigation */}
      <div className="mt-10 flex flex-wrap items-center gap-2 border-b border-[#E6DDD3] pb-4">
        {[
          {
            id: 'favorites',
            label: `Favorite Outfits (${favoriteOutfits.length})`,
            icon: Bookmark,
          },
          {
            id: 'history',
            label: `Previous Recommendations (${recommendationHistory.length})`,
            icon: Clock,
          },
          {
            id: 'preferences',
            label: 'Edit Style Preferences',
            icon: Sliders,
          },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium transition ${
                active
                  ? 'bg-[#171412] text-[#FAF8F5] shadow-sm'
                  : 'bg-[#F3EFE9] text-[#5B524B] hover:bg-[#E8E0D6] hover:text-[#171412]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Favorite Outfits */}
      {activeTab === 'favorites' && (
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8"
        >
          {favoriteOutfits.length > 0 ? (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {favoriteOutfits.map((outfit, idx) => (
                <OutfitCard key={outfit.id} outfit={outfit} index={idx} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-[#E6DDD3] bg-white px-6 py-16 text-center">
              <Bookmark className="mx-auto h-8 w-8 text-[#B5A798]" />
              <h3 className="mt-4 font-editorial text-3xl font-semibold text-[#171412]">
                Your Favorite Looks Vault is Empty
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#6E655E]">
                Bookmark any curated look from AI Stylist, Weather, or Explore to build your
                personal reference archive.
              </p>
              <div className="mt-6 flex justify-center gap-3">
                <Link
                  to="/stylist"
                  className="inline-flex items-center gap-2 rounded-full bg-[#171412] px-6 py-3 text-xs font-medium text-white"
                >
                  <span>Start AI Styling</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/explore"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D8CFC4] bg-white px-6 py-3 text-xs font-medium text-[#171412]"
                >
                  <span>Explore Lookbook</span>
                </Link>
              </div>
            </div>
          )}
        </motion.section>
      )}

      {/* Tab 2: Previous AI Recommendations */}
      {activeTab === 'history' && (
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8"
        >
          {recommendationHistory.length > 0 ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <p className="text-xs text-[#6E655E]">
                  Showing your {recommendationHistory.length} most recent AI Stylist consultations.
                </p>
                <button
                  type="button"
                  onClick={clearHistory}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E6DDD3] bg-white px-3.5 py-1.5 text-xs text-[#7D6557] transition hover:border-red-300 hover:text-red-700"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Clear History</span>
                </button>
              </div>

              {recommendationHistory.map((session) => {
                const sessionLooks = session.outfitIds
                  .map((id) => OUTFITS.find((o) => o.id === id))
                  .filter(Boolean);

                return (
                  <div
                    key={session.id}
                    className="rounded-3xl border border-[#E5DDD4] bg-white p-6 shadow-sm"
                  >
                    <div className="flex flex-col justify-between gap-4 border-b border-[#F0EAE2] pb-4 sm:flex-row sm:items-center">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9C7248]">
                          {formatDate(session.timestamp)} • {session.preferences.gender}
                        </p>
                        <h3 className="mt-1 font-editorial text-2xl font-semibold text-[#171412]">
                          {session.summary}
                        </h3>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {(session.preferences.colors || []).map((c) => (
                            <span
                              key={c}
                              className="rounded-full bg-[#F3EFE9] px-2.5 py-0.5 text-[11px] text-[#554C45]"
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          navigate('/stylist', {
                            state: { preset: session.preferences },
                          })
                        }
                        className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#171412] px-4 py-2 text-xs font-medium text-[#171412] transition hover:bg-[#171412] hover:text-white sm:self-center"
                      >
                        <span>Re-open in AI Stylist</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
                      {sessionLooks.map((look) => (
                        <button
                          key={look.id}
                          type="button"
                          onClick={() => setActiveModalOutfit(look)}
                          className="group overflow-hidden rounded-2xl border border-[#ECE4DB] bg-[#FAF8F5] text-left transition hover:border-[#CBBBA8]"
                        >
                          <div className="aspect-[3/4] overflow-hidden">
                            <img
                              src={look.image}
                              alt={look.title}
                              className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                            />
                          </div>
                          <div className="p-3">
                            <p className="truncate font-editorial text-base font-semibold text-[#171412]">
                              {look.title}
                            </p>
                            <p className="text-[10px] text-[#7D7268]">{look.trendTag}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-3xl border border-[#E6DDD3] bg-white px-6 py-16 text-center">
              <Clock className="mx-auto h-8 w-8 text-[#B5A798]" />
              <h3 className="mt-4 font-editorial text-3xl font-semibold text-[#171412]">
                No Past AI Recommendations Yet
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#6E655E]">
                Run a styling consultation in AI Stylist and StyleIt will archive every session
                here automatically.
              </p>
              <Link
                to="/stylist"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#171412] px-6 py-3 text-xs font-medium text-white"
              >
                <span>Open AI Stylist</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </motion.section>
      )}

      {/* Tab 3: Edit Style Preferences */}
      {activeTab === 'preferences' && (
        <motion.form
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSavePreferences}
          className="mt-8 rounded-3xl border border-[#E5DDD4] bg-white p-6 shadow-sm sm:p-9"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[#EFE8DF] pb-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-editorial text-3xl font-semibold text-[#171412]">
                Personal Style Preferences
              </h2>
              <p className="mt-1 text-xs text-[#6E655E]">
                Saved preferences automatically pre-populate your AI Style Recommendations.
              </p>
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#171412] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F5] transition hover:bg-[#2E2824]"
            >
              <Save className="h-3.5 w-3.5 text-[#DFB889]" />
              <span>Save Profile</span>
            </button>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {/* Name & Gender */}
            <div className="space-y-6">
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6E655E]">
                  Display Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#DFD5C8] bg-[#FAF8F5] px-4 py-3 text-sm text-[#171412] outline-none focus:border-[#9C7248]"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6E655E]">
                  Wardrobe Expression
                </label>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {GENDER_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setGender(opt.id)}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-medium transition ${
                        gender === opt.id
                          ? 'border-[#171412] bg-[#171412] text-white'
                          : 'border-[#E6DDD3] bg-[#FAF8F5] text-[#4C433D]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6E655E]">
                  Primary Occasion Focus
                </label>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {OCCASION_OPTIONS.map((occ) => (
                    <button
                      key={occ.id}
                      type="button"
                      onClick={() => setDefaultOccasion(occ.id)}
                      className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
                        defaultOccasion === occ.id
                          ? 'border-[#9C7248] bg-[#9C7248] text-white'
                          : 'border-[#E6DDD3] bg-[#FAF8F5] text-[#4C433D]'
                      }`}
                    >
                      {occ.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Preferred Styles, Colors & Clothing Preferences */}
            <div className="space-y-6">
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6E655E]">
                  Preferred Aesthetics (Select 1–3)
                </label>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {STYLE_OPTIONS.map((s) => {
                    const active = preferredStyles.includes(s.id);
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => toggleMulti(preferredStyles, setPreferredStyles, s.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition ${
                          active
                            ? 'border-[#171412] bg-[#171412] text-white'
                            : 'border-[#E6DDD3] bg-[#FAF8F5] text-[#4C433D]'
                        }`}
                      >
                        {active && <Check className="h-3 w-3 text-[#DFB889]" />}
                        <span>{s.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6E655E]">
                  Favorite Colors
                </label>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {COLOR_PALETTE_OPTIONS.map((c) => {
                    const active = favoriteColors.includes(c.id);
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => toggleMulti(favoriteColors, setFavoriteColors, c.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition ${
                          active
                            ? 'border-[#171412] bg-[#171412] text-white'
                            : 'border-[#E6DDD3] bg-[#FAF8F5] text-[#4C433D]'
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

              <div>
                <label className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6E655E]">
                  Clothing & Silhouette Preferences
                </label>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {CLOTHING_PREFERENCES.map((pref) => {
                    const active = clothingPreferences.includes(pref);
                    return (
                      <button
                        key={pref}
                        type="button"
                        onClick={() =>
                          toggleMulti(clothingPreferences, setClothingPreferences, pref)
                        }
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition ${
                          active
                            ? 'border-[#9C7248] bg-[#F5ECE2] font-medium text-[#6B4826]'
                            : 'border-[#E6DDD3] bg-white text-[#5D544D]'
                        }`}
                      >
                        {active && <Check className="h-3 w-3" />}
                        <span>{pref}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </motion.form>
      )}
    </div>
  );
}
