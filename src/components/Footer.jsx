import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-[#2D2723] bg-[#171412] text-[#EFE9E1]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="font-editorial text-3xl font-semibold tracking-tight text-white">
              StyleIt<span className="text-[#C89F72]">.</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#B6ABA1]">
              An AI-powered personal fashion atelier designed around your silhouette,
              color harmony, local climate, and daily rituals—never generic trends.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#302A25] bg-[#211C19] px-3.5 py-1.5 text-xs text-[#D5C7B8]">
              <Sparkles className="h-3.5 w-3.5 text-[#C89F72]" />
              <span>Personal Styling Intelligence • React + Python AI Ready</span>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E9388]">
              Atelier
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D6CEC5]">
              <li>
                <Link to="/stylist" className="transition hover:text-white">
                  AI Style Recommendations
                </Link>
              </li>
              <li>
                <Link to="/weather" className="transition hover:text-white">
                  Weather-Based Outfits
                </Link>
              </li>
              <li>
                <Link to="/explore" className="transition hover:text-white">
                  Explore Fashion Edit
                </Link>
              </li>
              <li>
                <Link to="/profile" className="transition hover:text-white">
                  My Style Profile
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E9388]">
              Styling Philosophy
            </h4>
            <p className="mt-4 font-editorial text-lg italic leading-relaxed text-[#E5DDD4]">
              “True personal style isn’t about owning more—it’s knowing which silhouette,
              fabric, and proportion lets you walk into any room effortlessly yourself.”
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#2B2521] pt-8 text-xs text-[#8D8278] sm:flex-row">
          <p>© {new Date().getFullYear()} StyleIt AI Atelier. Crafted for effortless personal styling.</p>
          <p>Editorial Curation • Climate-Aware Lookbooks • Private Style Vault</p>
        </div>
      </div>
    </footer>
  );
}
