import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sun,
  Snowflake,
  CloudRain,
  Wind,
  MapPin,
  Layers,
  Footprints,
  Palette,
  Sparkles,
} from 'lucide-react';
import { OUTFITS, WEATHER_CONDITIONS, GENDER_OPTIONS } from '../data/outfits';
import OutfitCard from '../components/OutfitCard';

const WEATHER_TABS = [
  { id: 'Hot', icon: Sun, accent: 'from-[#FAF1E4] to-[#F3E2CA]' },
  { id: 'Cold', icon: Snowflake, accent: 'from-[#ECEFF2] to-[#DFE5EC]' },
  { id: 'Rainy', icon: CloudRain, accent: 'from-[#EAECEB] to-[#D9E0DE]' },
  { id: 'Pleasant', icon: Wind, accent: 'from-[#F3F0E9] to-[#E6E0D3]' },
];

export default function WeatherPage() {
  const [selectedWeather, setSelectedWeather] = useState('Pleasant');
  const [selectedGender, setSelectedGender] = useState('All');
  const [activeCityIdx, setActiveCityIdx] = useState(0);

  const weatherMeta = WEATHER_CONDITIONS[selectedWeather];
  const activeCity = weatherMeta.cityPresets[activeCityIdx] || weatherMeta.cityPresets[0];

  const handleWeatherChange = (id) => {
    setSelectedWeather(id);
    setActiveCityIdx(0);
  };

  const weatherOutfits = useMemo(() => {
    return OUTFITS.filter((outfit) => {
      const matchesWeather = outfit.weather.includes(selectedWeather);
      const matchesGender =
        selectedGender === 'All' ||
        outfit.gender === selectedGender ||
        outfit.gender === 'Unisex';
      return matchesWeather && matchesGender;
    });
  }, [selectedWeather, selectedGender]);

  const activeTabMeta = WEATHER_TABS.find((t) => t.id === selectedWeather);
  const ActiveWeatherIcon = activeTabMeta.icon;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-3xl">
        <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#9C7248]">
          <Sparkles className="h-3.5 w-3.5" />
          Climate-Adaptive Wardrobe
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#171412] sm:text-5xl">
          Weather-Based Outfit Curation
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#6E655E]">
          Select your current weather condition or pick a city climate below. StyleIt adapts
          fabric weight, layering structure, and footwear so you stay comfortable and composed.
        </p>
      </div>

      {/* Weather Condition Selector Cards */}
      <div className="mt-9 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
        {WEATHER_TABS.map((tab) => {
          const Icon = tab.icon;
          const info = WEATHER_CONDITIONS[tab.id];
          const active = selectedWeather === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleWeatherChange(tab.id)}
              className={`group flex flex-col items-start rounded-2xl border p-5 text-left transition-all ${
                active
                  ? 'border-[#171412] bg-[#171412] text-[#FAF8F5] shadow-lg'
                  : 'border-[#E6DDD3] bg-white text-[#171412] hover:border-[#C7B8A7]'
              }`}
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl transition ${
                  active
                    ? 'bg-[#2C2622] text-[#DFB889]'
                    : 'bg-[#F3EFE9] text-[#8C6138] group-hover:bg-[#EAE1D5]'
                }`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <p className="mt-4 font-editorial text-2xl font-semibold">{tab.id}</p>
              <p
                className={`mt-0.5 text-xs ${
                  active ? 'text-[#C8BEB4]' : 'text-[#756B63]'
                }`}
              >
                {info.tempRange}
              </p>
            </button>
          );
        })}
      </div>

      {/* Atmospheric Climate Brief Panel */}
      <motion.section
        key={selectedWeather}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className={`mt-8 rounded-[2rem] border border-[#E5DDD4] bg-gradient-to-br ${activeTabMeta.accent} p-6 sm:p-9`}
      >
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Brief */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3.5 py-1 text-xs font-semibold text-[#171412]">
                <ActiveWeatherIcon className="h-3.5 w-3.5 text-[#9C7248]" />
                {weatherMeta.label}
              </span>
              <span className="rounded-full bg-[#171412]/10 px-3 py-1 text-xs font-medium text-[#3A332D]">
                {weatherMeta.tempRange} • {weatherMeta.humidity}
              </span>
            </div>

            <h2 className="mt-4 font-editorial text-3xl font-semibold text-[#171412] sm:text-4xl">
              {weatherMeta.headline}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#473F38]">
              {weatherMeta.summary}
            </p>

            {/* City Presets */}
            <div className="mt-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7A6F65]">
                Simulated City Forecast
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {weatherMeta.cityPresets.map((preset, idx) => (
                  <button
                    key={preset.city}
                    type="button"
                    onClick={() => setActiveCityIdx(idx)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                      activeCityIdx === idx
                        ? 'border-[#171412] bg-[#171412] text-white'
                        : 'border-white/60 bg-white/75 text-[#2E2824] hover:bg-white'
                    }`}
                  >
                    <MapPin className="h-3 w-3" />
                    <span>
                      {preset.city} • {preset.temp}
                    </span>
                  </button>
                ))}
              </div>
              <p className="mt-2.5 text-xs italic text-[#595048]">
                Stylist Forecast Note for {activeCity.city}: {activeCity.note}
              </p>
            </div>
          </div>

          {/* Right Fabric & Layering Cheat Sheet */}
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <div className="rounded-2xl border border-white/70 bg-white/80 p-4 backdrop-blur-sm">
              <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8C6138]">
                <Layers className="h-3.5 w-3.5" />
                Recommended Fabrics & Layering
              </p>
              <p className="mt-1.5 text-xs font-semibold text-[#171412]">
                {weatherMeta.layeringIndex}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {weatherMeta.fabrics.map((f) => (
                  <span
                    key={f}
                    className="rounded-full bg-[#F3EFE9] px-2.5 py-0.5 text-[11px] text-[#4C433C]"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/70 bg-white/80 p-4 backdrop-blur-sm">
              <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8C6138]">
                <Footprints className="h-3.5 w-3.5" />
                Footwear & Color Guidance
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#3E3731]">
                {weatherMeta.footwearAdvice}
              </p>
              <p className="mt-2 flex items-start gap-1.5 text-xs text-[#6B6158]">
                <Palette className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9C7248]" />
                <span>{weatherMeta.colorStrategy}</span>
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Recommended Outfits Header & Gender Filter */}
      <div className="mt-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9C7248]">
            {weatherOutfits.length} Curated Looks
          </p>
          <h2 className="mt-1 font-editorial text-3xl font-semibold text-[#171412] sm:text-4xl">
            Ideal Outfits for {weatherMeta.label} Weather
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {GENDER_OPTIONS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setSelectedGender(g.id)}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                selectedGender === g.id
                  ? 'border-[#171412] bg-[#171412] text-white'
                  : 'border-[#E2D8CC] bg-white text-[#5B524B] hover:border-[#B6A797]'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      {/* Outfits Grid */}
      <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {weatherOutfits.map((outfit, idx) => (
          <OutfitCard key={outfit.id} outfit={outfit} index={idx} />
        ))}
      </div>
    </div>
  );
}
