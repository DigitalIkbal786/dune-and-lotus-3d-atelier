import React, { useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import type { PageRoute } from '../types';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, productId?: string) => void;
  totalItems: number;
  wishlistCount: number;
  scrollPct: number;
  onOpenBag: () => void;
  onOpenSearch: () => void;
}

const NAV_LINKS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: '3D Experience' },
  { id: 'collections', label: 'Collections' },
  { id: 'craft', label: 'Our Craft' },
  { id: 'care', label: 'Care & FAQ' },
  { id: 'contact', label: 'Concierge' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  totalItems,
  wishlistCount,
  scrollPct,
  onOpenBag,
  onOpenSearch,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const go = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 px-5 sm:px-8 md:px-14 py-3.5 flex items-center justify-between backdrop-blur-xl bg-[#0A0F0C]/80 border-b border-white/10">
        <button
          onClick={() => go('home')}
          className="flex items-center gap-3 cursor-pointer"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#E8D5B7]" />
          <span className="font-serif-editorial text-2xl md:text-3xl tracking-wide text-[#F5EFE6]">
            Dune &amp; Lotus
          </span>
        </button>

        <nav className="hidden lg:flex items-center gap-7 text-[11px] uppercase tracking-[0.2em]">
          {NAV_LINKS.map((link) => {
            const active = currentPage === link.id;
            return (
              <button
                key={link.id}
                onClick={() => go(link.id)}
                className={`transition cursor-pointer pb-1 border-b ${
                  active
                    ? 'text-[#E8D5B7] border-[#E8D5B7]'
                    : 'text-[#9CA39B] border-transparent hover:text-[#F5EFE6]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          {currentPage === 'home' && (
            <div className="hidden xl:flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#E8D5B7] bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
              <span>Depth</span>
              <span className="font-semibold">{scrollPct}%</span>
            </div>
          )}

          <button
            onClick={onOpenSearch}
            className="p-2.5 rounded-full bg-white/5 border border-white/10 text-[#F5EFE6] hover:border-[#E8D5B7]/50 transition cursor-pointer"
            aria-label="Search collections"
          >
            <Search className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => go('collections')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/5 border border-white/10 text-xs text-[#F5EFE6] hover:border-[#E8D5B7]/50 transition cursor-pointer"
            aria-label="Saved items"
          >
            <Heart className={`w-3.5 h-3.5 ${wishlistCount > 0 ? 'fill-[#E8D5B7] text-[#E8D5B7]' : ''}`} />
            <span>{wishlistCount}</span>
          </button>

          <button
            onClick={onOpenBag}
            className="inline-flex items-center gap-2 bg-[#E8D5B7] text-[#0A0F0C] px-4 sm:px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.16em] font-semibold hover:bg-white transition cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Bag ({totalItems})</span>
          </button>

          <button
            onClick={() => setMobileOpen((p) => !p)}
            className="lg:hidden p-2.5 rounded-full bg-white/5 border border-white/15 text-[#F5EFE6] cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed top-[68px] left-4 right-4 z-40 glass-obsidian rounded-2xl p-5 flex flex-col gap-2 lg:hidden">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => go(link.id)}
              className={`text-left py-2.5 px-3 rounded-xl text-xs uppercase tracking-[0.2em] transition cursor-pointer ${
                currentPage === link.id
                  ? 'bg-[#E8D5B7] text-[#0A0F0C] font-semibold'
                  : 'text-[#F5EFE6] hover:bg-white/10'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </>
  );
};
