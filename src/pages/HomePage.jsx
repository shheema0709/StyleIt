import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  CloudSun,
  Compass,
  SlidersHorizontal,
  UserCheck,
  Palette,
} from 'lucide-react';
import { OUTFITS } from '../data/outfits';
import OutfitCard from '../components/OutfitCard';
import { useStyle } from '../context/StyleContext';

const PILLARS = [
  {
    icon: SlidersHorizontal,
    step: '01',
    title: 'Define Your Style DNA',
    description:
      'Share your silhouette preferences, favorite neutral or statement tones, and daily occasions so your stylist learns how you move.',
  },
  {
    icon: CloudSun,
    step: '02',
    title: 'Climate & Context Aware',
    description:
      'From sunlit linen days to brisk winter layering and sudden rain, receive fabric-first outfit guidance built for real weather.',
  },
  {
    icon: Palette,
    step: '03',
    title: 'Curated, Not Crowded',
    description:
      'Every look arrives with a color harmony palette, piece-by-piece styling breakdown, and editorial tips—never noisy shopping grids.',
  },
];

export default function HomePage() {
  const { setActiveModalOutfit } = useStyle();
  const featuredLooks = [
    OUTFITS[0],
    OUTFITS[1],
    OUTFITS[7],
    OUTFITS[9],
  ];

  return (
    <div className="overflow-x-hidden">
      {/* Editorial Hero Section */}
      <section className="relative mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 lg:px-8 lg:pb-28 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Hero Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E2D8CC] bg-white/80 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#8C6138]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI-Powered Personal Fashion Atelier</span>
            </div>

            <h1 className="mt-6 font-editorial text-5xl font-semibold leading-[1.04] tracking-tight text-[#171412] sm:text-6xl lg:text-[4.25rem]">
              Your Style. Your Identity.{' '}
              <span className="italic font-normal text-[#8C6138]">
                Your AI Stylist.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5E564F] sm:text-lg">
              StyleIt curates thoughtful, head-to-toe outfit combinations tailored to your
              personal aesthetic, real-time weather conditions, upcoming occasions, and
              evolving editorial trends—so getting dressed feels effortless every morning.
            </p>

            {/* Primary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/stylist"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#171412] px-7 py-4 text-sm font-medium tracking-wide text-[#FAF8F5] shadow-[0_10px_30px_rgba(23,20,18,0.16)] transition hover:bg-[#2B2521]"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 rounded-full border border-[#CFC4B8] bg-white/80 px-7 py-4 text-sm font-medium tracking-wide text-[#171412] transition hover:border-[#171412] hover:bg-white"
              >
                <Compass className="h-4 w-4 text-[#9C7248]" />
                <span>Explore Styles</span>
              </Link>
            </div>

            {/* Subtle Atelier Metrics */}
            <div className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-[#E6DDD3] pt-7">
              <div>
                <p className="font-editorial text-3xl font-semibold text-[#171412]">5</p>
                <p className="mt-0.5 text-xs text-[#6E655E]">Occasion Modes</p>
              </div>
              <div>
                <p className="font-editorial text-3xl font-semibold text-[#171412]">4</p>
                <p className="mt-0.5 text-xs text-[#6E655E]">Climate Capsules</p>
              </div>
              <div>
                <p className="font-editorial text-3xl font-semibold text-[#171412]">100%</p>
                <p className="mt-0.5 text-xs text-[#6E655E]">Personalised DNA</p>
              </div>
            </div>
          </motion.div>

          {/* Hero Visual Editorial Collage */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12 }}
            className="relative lg:col-span-6"
          >
            <div className="grid grid-cols-12 items-end gap-4 sm:gap-5">
              {/* Primary Tall Editorial Frame */}
              <div
                onClick={() => setActiveModalOutfit(OUTFITS[0])}
                className="group relative col-span-7 cursor-pointer overflow-hidden rounded-[2rem] bg-[#EAE3D9] shadow-[0_24px_60px_rgba(23,20,18,0.12)]"
              >
                <img
                  src="/images/hero_editorial.jpg"
                  alt="Ivory Atelier Tailoring look"
                  className="aspect-[3/4] w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#171412]/75 via-[#171412]/20 to-transparent p-5 text-white">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.18em] backdrop-blur-md">
                    <Sparkles className="h-2.5 w-2.5 text-[#E8C59B]" />
                    98% Style Match
                  </span>
                  <p className="mt-1.5 font-editorial text-xl font-medium">
                    Ivory Atelier Tailoring
                  </p>
                  <p className="text-[11px] text-[#E6DDD3]">Office • Quiet Luxury • 22°C</p>
                </div>
              </div>

              {/* Secondary Stacked Frames */}
              <div className="col-span-5 space-y-4 sm:space-y-5">
                <div
                  onClick={() => setActiveModalOutfit(OUTFITS[1])}
                  className="group relative cursor-pointer overflow-hidden rounded-[1.6rem] bg-[#EAE3D9] shadow-lg"
                >
                  <img
                    src="/images/hero_menswear.jpg"
                    alt="Sandstone Gallery Minimalist menswear"
                    className="aspect-[3/4] w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-[#FAF8F5]/90 px-3 py-2 backdrop-blur-md">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9C7248]">
                      Menswear Edit
                    </p>
                    <p className="font-editorial text-sm font-semibold text-[#171412]">
                      Sandstone Minimalist
                    </p>
                  </div>
                </div>

                {/* Live Stylist Palette Card */}
                <div className="rounded-[1.4rem] border border-[#E5DDD4] bg-white p-4 shadow-sm">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8C6138]">
                    Today’s Harmony
                  </p>
                  <p className="mt-1 font-editorial text-base font-semibold text-[#171412]">
                    Warm Neutral Capsule
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    {['#F3EDE2', '#C29B70', '#828D78', '#2F2C29'].map((hex) => (
                      <span
                        key={hex}
                        className="h-6 w-6 rounded-full border border-black/10"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How Your AI Stylist Works */}
      <section className="border-y border-[#E6DDD3] bg-[#F3EFE9]/75 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9C7248]">
                The StyleIt Method
              </p>
              <h2 className="mt-2 font-editorial text-4xl font-semibold text-[#171412] sm:text-5xl">
                Designed Like a Private Stylist, Powered by AI
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#6E655E]">
              No cluttered product catalogs or generic algorithms. Every recommendation balances
              silhouette, texture, weather comfort, and occasion etiquette.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {PILLARS.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.step}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-3xl border border-[#E5DDD4] bg-[#FAF8F5] p-8 transition hover:border-[#CBBBA8]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EFE8DF] text-[#8C6138]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-editorial text-2xl italic text-[#B6A99C]">
                      {pillar.step}
                    </span>
                  </div>
                  <h3 className="mt-6 font-editorial text-2xl font-semibold text-[#171412]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#6E655E]">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Curated Editorial Lookbook Preview */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9C7248]">
              Curated Lookbook
            </p>
            <h2 className="mt-2 font-editorial text-4xl font-semibold text-[#171412] sm:text-5xl">
              Signature Ensembles This Week
            </h2>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#171412] transition hover:text-[#9C7248]"
          >
            <span>Browse Full Editorial Edit</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {featuredLooks.map((outfit, idx) => (
            <OutfitCard key={outfit.id} outfit={outfit} index={idx} />
          ))}
        </div>
      </section>

      {/* Weather-Based & Profile Dual Feature Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Weather Feature Card */}
          <div className="relative overflow-hidden rounded-[2rem] bg-[#1D1916] p-8 text-[#FAF8F5] sm:p-10 lg:col-span-7">
            <div className="grid items-center gap-8 sm:grid-cols-12">
              <div className="sm:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3A322C] bg-[#29231F] px-3.5 py-1 text-[11px] uppercase tracking-[0.18em] text-[#DFB889]">
                  <CloudSun className="h-3.5 w-3.5" />
                  Climate Intelligence
                </span>
                <h3 className="mt-4 font-editorial text-3xl font-semibold leading-tight sm:text-4xl">
                  Dress for the Forecast Without Compromising Elegance
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#BFB5AC]">
                  Explore breathable sunlit linen, crisp winter cashmere layering, and
                  water-resistant gabardine trenches curated for hot, cold, rainy, and
                  pleasant days.
                </p>
                <Link
                  to="/weather"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#FAF8F5] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#171412] transition hover:bg-[#E7DDD2]"
                >
                  <span>Open Weather Stylist</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="sm:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#352E28]">
                  <img
                    src="/images/weather_rainy_trench.jpg"
                    alt="Rainy weather gabardine trench styling"
                    className="aspect-[3/4] w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Style Profile Feature Card */}
          <div className="flex flex-col justify-between rounded-[2rem] border border-[#E5DDD4] bg-[#F3EFE9] p-8 sm:p-10 lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#8C6138]">
                <UserCheck className="h-3.5 w-3.5" />
                Personal Vault
              </span>
              <h3 className="mt-4 font-editorial text-3xl font-semibold text-[#171412] sm:text-4xl">
                Build Your Living Style Profile
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#625952]">
                Save your preferred silhouettes, favorite color palettes, bookmarked outfits,
                and every past AI curation session in one private wardrobe archive.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              <div className="flex items-center justify-between rounded-2xl border border-[#E6DDD3] bg-white px-4 py-3 text-xs">
                <span className="text-[#6E655E]">Saved Preferences</span>
                <span className="font-semibold text-[#171412]">Synced with AI Stylist</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-[#E6DDD3] bg-white px-4 py-3 text-xs">
                <span className="text-[#6E655E]">Outfit Archive</span>
                <span className="font-semibold text-[#171412]">Favorites & History</span>
              </div>
              <Link
                to="/profile"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#171412] bg-[#171412] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F5] transition hover:bg-[#2E2824]"
              >
                <span>View My Style Profile</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
