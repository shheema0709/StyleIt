import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Bookmark, Menu, X, ArrowUpRight } from 'lucide-react';
import { useStyle } from '../context/StyleContext';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/stylist', label: 'AI Stylist' },
  { to: '/weather', label: 'Weather' },
  { to: '/explore', label: 'Explore' },
  { to: '/profile', label: 'My Profile' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { favorites } = useStyle();
  const location = useLocation();

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6DDD3]/80 bg-[#FAF8F5]/88 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-baseline gap-2.5"
        >
          <span className="font-editorial text-3xl font-semibold tracking-tight text-[#171412]">
            StyleIt<span className="text-[#9C7248]">.</span>
          </span>
          <span className="hidden border-l border-[#D8CFC4] pl-2.5 text-[10px] font-medium uppercase tracking-[0.24em] text-[#6E655E] sm:inline-block">
            AI Atelier
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.to);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`relative py-1 text-sm tracking-wide transition-colors ${
                  isActive
                    ? 'font-medium text-[#171412]'
                    : 'text-[#6E655E] hover:text-[#171412]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-0 -bottom-1 h-[1.5px] bg-[#9C7248]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/profile"
            className="flex items-center gap-1.5 rounded-full border border-[#E2D8CD] bg-white/70 px-3.5 py-2 text-xs font-medium text-[#171412] transition hover:border-[#9C7248]/60 hover:bg-white"
            title="View Saved Looks in My Style Profile"
          >
            <Bookmark className="h-3.5 w-3.5 text-[#9C7248]" />
            <span>{favorites.length} Saved</span>
          </Link>
          <Link
            to="/stylist"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#171412] px-4 py-2 text-xs font-medium tracking-wide text-[#FAF8F5] transition hover:bg-[#2E2824]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#D8B48A]" />
            <span>Curate Look</span>
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            to="/profile"
            className="flex items-center gap-1 rounded-full border border-[#E2D8CD] bg-white px-2.5 py-1.5 text-xs font-medium text-[#171412]"
          >
            <Bookmark className="h-3.5 w-3.5 text-[#9C7248]" />
            <span>{favorites.length}</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-full border border-[#E2D8CD] bg-white p-2 text-[#171412]"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-[#E6DDD3] bg-[#FAF8F5] md:hidden"
          >
            <div className="space-y-1 px-4 pb-6 pt-3">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.to === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-base transition ${
                      isActive
                        ? 'bg-[#EFE9E1] font-medium text-[#171412]'
                        : 'text-[#6E655E] hover:bg-[#F3EFE9]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-50" />
                  </Link>
                );
              })}
              <div className="pt-3">
                <Link
                  to="/stylist"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#171412] px-5 py-3 text-sm font-medium text-[#FAF8F5]"
                >
                  <Sparkles className="h-4 w-4 text-[#D8B48A]" />
                  <span>Start AI Style Session</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
