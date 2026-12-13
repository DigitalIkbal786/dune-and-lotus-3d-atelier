import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  Menu,
  Minus,
  Moon,
  Plus,
  ShoppingBag,
  Sparkles,
  Sun,
  Sunrise,
  Wind,
  X,
} from 'lucide-react';
import { Scene3D } from './components/Scene3D';
import { SpatialBedsheetStage } from './components/SpatialBedsheetStage';
import type { LightingMood } from './components/SpatialBedsheetStage';
import { WeaveLoupe } from './components/WeaveLoupe';
import { LuxuryVideoSection } from './components/LuxuryVideoSection';
import { COLLECTIONS, SIZES, SWATCHES } from './data/products';
import type { SizeOption, SwatchOption } from './data/products';

interface CartItem {
  swatch: SwatchOption;
  size: SizeOption;
  qty: number;
}

export function App() {
  const [selectedSwatch, setSelectedSwatch] = useState<SwatchOption>(SWATCHES[0]);
  const [selectedSize, setSelectedSize] = useState<SizeOption>(SIZES[0]);
  const [activeCollection, setActiveCollection] = useState<'BAAROMAS' | 'MOGAU'>('BAAROMAS');
  const [lightingMood, setLightingMood] = useState<LightingMood>('morning');
  const [sleepTemp, setSleepTemp] = useState<'warm' | 'cool'>('warm');
  const [sleepFeel, setSleepFeel] = useState<'crisp' | 'silky'>('silky');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  const scrollProgressRef = useRef(0);

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      scrollProgressRef.current = progress;
      const pct = Math.round(progress * 100);
      setScrollPct((prev) => (prev === pct ? prev : pct));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Show Spatial 3D Stage during Hero, Craft, Collections, and Studio; hide during Video & Lookbook
  const isStageVisible = scrollPct < 54 || (scrollPct >= 70 && scrollPct <= 86);

  const currentPrice = selectedSize.price + selectedSwatch.priceOffset;
  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = cart.reduce(
    (acc, item) => acc + (item.size.price + item.swatch.priceOffset) * item.qty,
    0
  );

  const handleAddToBag = (swatchOverride?: SwatchOption, sizeOverride?: SizeOption) => {
    const sw = swatchOverride || selectedSwatch;
    const sz = sizeOverride || selectedSize;
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (i) => i.swatch.id === sw.id && i.size.id === sz.id
      );
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx] = { ...updated[existingIdx], qty: updated[existingIdx].qty + 1 };
        return updated;
      }
      return [...prev, { swatch: sw, size: sz, qty: 1 }];
    });
    setIsBagOpen(true);
  };

  const updateQty = (index: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item, idx) => (idx === index ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const scrollToSection = (id: string) => {
    setIsMobileNavOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const currentCollection = COLLECTIONS[activeCollection];

  return (
    <div className="relative min-h-screen bg-[#0A0F0C] text-[#F5EFE6]">
      {/* WebGL 3D Atmospheric Orbital Rings & Golden Dust Particles */}
      <Scene3D scrollProgress={scrollProgressRef} />

      {/* Apple-Style Photorealistic 3D Spatial Product Stage */}
      <SpatialBedsheetStage
        scrollProgress={scrollProgressRef}
        swatch={selectedSwatch}
        lightingMood={lightingMood}
        isVisible={isStageVisible}
      />

      {/* Right-Edge Floating Chapter Rail (Desktop) */}
      <aside className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col gap-3">
        {[
          { id: 'stage-hero', label: '01 Hero', min: 0, max: 14 },
          { id: 'craft', label: '02 Craft', min: 14, max: 32 },
          { id: 'collections', label: '03 Editions', min: 32, max: 50 },
          { id: 'film', label: '04 Film', min: 50, max: 68 },
          { id: 'studio', label: '05 Studio', min: 68, max: 85 },
          { id: 'lookbook', label: '06 Lookbook', min: 85, max: 101 },
        ].map((chap) => {
          const active = scrollPct >= chap.min && scrollPct < chap.max;
          return (
            <button
              key={chap.id}
              onClick={() => scrollToSection(chap.id)}
              className="group flex items-center justify-end gap-2.5 cursor-pointer"
              aria-label={chap.label}
            >
              <span
                className={`text-[10px] uppercase tracking-[0.2em] transition-opacity ${
                  active ? 'opacity-100 text-[#E8D5B7]' : 'opacity-0 group-hover:opacity-80 text-[#9CA39B]'
                }`}
              >
                {chap.label}
              </span>
              <span
                className={`rounded-full transition-all ${
                  active
                    ? 'w-2.5 h-2.5 bg-[#E8D5B7] shadow-[0_0_12px_rgba(232,213,183,0.7)]'
                    : 'w-1.5 h-1.5 bg-white/25 group-hover:bg-white/60'
                }`}
              />
            </button>
          );
        })}
      </aside>

      {/* Minimalist Obsidian Glass Navbar */}
      <header className="fixed top-0 left-0 right-0 z-40 px-6 md:px-14 py-4 flex items-center justify-between backdrop-blur-xl bg-[#0A0F0C]/75 border-b border-white/10">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-3 cursor-pointer"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#E8D5B7]" />
          <span className="font-serif-editorial text-2xl md:text-3xl tracking-wide text-[#F5EFE6]">
            Dune &amp; Lotus
          </span>
        </button>

        <nav className="hidden lg:flex items-center gap-8 text-xs uppercase tracking-[0.22em] text-[#9CA39B]">
          <button onClick={() => scrollToSection('craft')} className="hover:text-[#E8D5B7] transition cursor-pointer">
            180 GSM Craft
          </button>
          <button onClick={() => scrollToSection('collections')} className="hover:text-[#E8D5B7] transition cursor-pointer">
            Collections
          </button>
          <button onClick={() => scrollToSection('film')} className="hover:text-[#E8D5B7] transition cursor-pointer">
            Brand Film
          </button>
          <button onClick={() => scrollToSection('studio')} className="hover:text-[#E8D5B7] transition cursor-pointer">
            3D Studio
          </button>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#E8D5B7] bg-white/5 border border-white/10 px-3.5 py-2 rounded-full">
            <span>Depth</span>
            <span className="font-semibold">{scrollPct}%</span>
          </div>
          <button
            onClick={() => setIsBagOpen(true)}
            className="inline-flex items-center gap-2.5 bg-[#E8D5B7] text-[#0A0F0C] px-4 sm:px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.16em] font-semibold hover:bg-white transition cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Bag ({totalItems})</span>
          </button>
          <button
            onClick={() => setIsMobileNavOpen((prev) => !prev)}
            className="lg:hidden p-2.5 rounded-full bg-white/5 border border-white/15 text-[#F5EFE6] cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {isMobileNavOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Dropdown Navigation */}
      {isMobileNavOpen && (
        <div className="fixed top-[68px] left-4 right-4 z-40 glass-obsidian rounded-2xl p-5 flex flex-col gap-3 lg:hidden">
          {[
            { id: 'craft', label: '180 GSM Craft' },
            { id: 'collections', label: 'Collections' },
            { id: 'film', label: 'Brand Film' },
            { id: 'studio', label: '3D Studio' },
          ].map((nav) => (
            <button
              key={nav.id}
              onClick={() => scrollToSection(nav.id)}
              className="text-left py-2 px-3 rounded-xl text-xs uppercase tracking-[0.2em] text-[#F5EFE6] hover:bg-white/10 transition cursor-pointer"
            >
              {nav.label}
            </button>
          ))}
        </div>
      )}

      {/* SECTION 1: HERO (Left Editorial Typography, Right 3D Spatial Packshot) */}
      <section className="relative z-30 min-h-screen flex items-center px-6 md:px-14 pt-24 pb-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center w-full">
          <div className="md:col-span-6 space-y-7">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-[#E8D5B7]/25 text-[11px] uppercase tracking-[0.26em] text-[#E8D5B7]">
              <Sparkles className="w-3.5 h-3.5" />
              Spatial 3D Atelier • 100% Cotton
            </div>

            <h1 className="font-serif-editorial text-5xl sm:text-6xl lg:text-[78px] font-light leading-[0.95] tracking-tight text-[#F5EFE6]">
              The <span className="italic text-[#E8D5B7]">Architecture</span> <br />
              of Pure Rest.
            </h1>

            <p className="text-base md:text-lg text-[#9CA39B] max-w-md leading-relaxed">
              Hand-finished 180 GSM organic cotton bedding crafted for Indian nights. Scroll to move through three-dimensional perspectives of our weave.
            </p>

            {/* Live Shade Selector */}
            <div className="space-y-2.5">
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#9CA39B]">
                Active Shade:{' '}
                <span className="text-[#E8D5B7] font-medium">
                  {selectedSwatch.name} ({selectedSwatch.gsm})
                </span>
              </div>
              <div className="flex items-center gap-3">
                {SWATCHES.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedSwatch(s)}
                    title={s.name}
                    className={`w-9 h-9 rounded-full transition-all cursor-pointer border-2 ${
                      selectedSwatch.id === s.id
                        ? 'border-[#E8D5B7] scale-115 shadow-[0_0_20px_rgba(232,213,183,0.4)]'
                        : 'border-white/20 hover:scale-105'
                    }`}
                    style={{ backgroundColor: s.hex }}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => scrollToSection('studio')}
                className="inline-flex items-center gap-3 bg-[#E8D5B7] text-[#0A0F0C] px-7 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-semibold hover:bg-white transition cursor-pointer shadow-xl"
              >
                Configure in 3D
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollToSection('craft')}
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-white/20 text-xs uppercase tracking-[0.2em] text-[#F5EFE6] hover:bg-white/10 transition cursor-pointer"
              >
                Scroll Journey
                <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
              </button>
            </div>
          </div>

          {/* Mobile fallback preview + Desktop stage anchor */}
          <div id="stage-hero" className="md:col-span-6 flex items-center justify-center md:h-[540px]">
            <img
              src="/images/dark-hero-packshot.jpg"
              alt="Dune and Lotus Studio Packshot"
              className="md:hidden w-full max-w-sm rounded-3xl studio-blend-mask"
            />
          </div>
        </div>
      </section>

      {/* Subtle Champagne Marquee */}
      <div className="relative z-30 border-y border-white/10 bg-[#111914]/80 py-3.5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-12 text-[11px] uppercase tracking-[0.28em] text-[#E8D5B7]/80">
          {[...Array(2)].map((_, idx) => (
            <React.Fragment key={idx}>
              <span>180 GSM Pure Cotton</span>
              <span>•</span>
              <span>Baaromas &amp; Mogau Editions</span>
              <span>•</span>
              <span>Queen 90&quot; × 100&quot; • ₹ 2,350</span>
              <span>•</span>
              <span>Botanical Earth Dyes</span>
              <span>•</span>
              <span>Pan-India Express Dispatch</span>
              <span>•</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* SECTION 2: 180 GSM CRAFT (Left 3D Macro Wave Stage, Right Editorial Card) */}
      <section
        id="craft"
        className="relative z-30 min-h-[90vh] flex items-center px-6 md:px-14 py-24 max-w-7xl mx-auto"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center w-full">
          <div id="stage-craft" className="md:col-span-6 flex items-center justify-center md:h-[520px]">
            <img
              src="/images/dark-fabric-wave.jpg"
              alt="180 GSM Macro Cotton Wave"
              className="md:hidden w-full rounded-3xl studio-blend-mask"
            />
          </div>

          <div className="md:col-span-6 glass-obsidian rounded-3xl p-8 md:p-11 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#E8D5B7]">
              <Wind className="w-4 h-4" />
              01 / Honest GSM Weight
            </div>
            <h2 className="font-serif-editorial text-4xl md:text-5xl font-light leading-[1.06] text-[#F5EFE6]">
              Rated by <span className="italic text-[#E8D5B7]">GSM</span>, Never Inflated Thread Counts.
            </h2>
            <p className="text-sm md:text-base text-[#9CA39B] leading-relaxed">
              True comfort lives in yarn thickness and airflow. Our single-ply 180 GSM long-staple cotton breathes effortlessly through warm nights while holding a crisp architectural drape.
            </p>

            {/* Interactive 3x Optical Cotton Weave Loupe */}
            <WeaveLoupe
              gsm={selectedSwatch.gsm}
              shadeName={selectedSwatch.name}
              shadeHex={selectedSwatch.hex}
            />

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
              <div>
                <div className="font-serif-editorial text-3xl text-[#E8D5B7]">180</div>
                <div className="text-[11px] uppercase tracking-wider text-[#9CA39B] mt-1">
                  True GSM
                </div>
              </div>
              <div>
                <div className="font-serif-editorial text-3xl text-[#E8D5B7]">100%</div>
                <div className="text-[11px] uppercase tracking-wider text-[#9CA39B] mt-1">
                  Organic Cotton
                </div>
              </div>
              <div>
                <div className="font-serif-editorial text-3xl text-[#E8D5B7]">₹ 2,350</div>
                <div className="text-[11px] uppercase tracking-wider text-[#9CA39B] mt-1">
                  Queen Complete
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: COLLECTIONS (Left Editorial Tabs, Right 3D Sanctuary Bed) */}
      <section
        id="collections"
        className="relative z-30 min-h-[90vh] flex items-center px-6 md:px-14 py-24 max-w-7xl mx-auto"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center w-full">
          <div className="md:col-span-6 space-y-6">
            <div className="text-xs uppercase tracking-[0.25em] text-[#E8D5B7]">
              02 / Curated Editions
            </div>

            <div className="flex items-center gap-8 border-b border-white/10 pb-3">
              {(['BAAROMAS', 'MOGAU'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveCollection(tab)}
                  className={`font-serif-editorial text-4xl transition cursor-pointer pb-2 -mb-3.5 border-b-2 ${
                    activeCollection === tab
                      ? 'text-[#F5EFE6] border-[#E8D5B7]'
                      : 'text-[#667067] border-transparent hover:text-[#9CA39B]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <p className="text-sm md:text-base text-[#9CA39B] leading-relaxed">
              {currentCollection.tagline}
            </p>

            <div className="space-y-3 pt-2">
              {currentCollection.patterns.map((pat, idx) => {
                const matchingSwatch = SWATCHES[idx % SWATCHES.length];
                return (
                  <div
                    key={pat.id}
                    className="glass-obsidian rounded-2xl p-4 flex items-center justify-between gap-4 hover:border-[#E8D5B7]/40 transition"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={pat.image}
                        alt={pat.name}
                        className="w-16 h-16 rounded-xl object-cover shrink-0"
                      />
                      <div>
                        <div className="text-sm font-medium text-[#F5EFE6]">{pat.name}</div>
                        <div className="text-xs text-[#9CA39B] mt-0.5">{pat.desc}</div>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-sm font-semibold text-[#E8D5B7]">₹ 2,350</div>
                      <button
                        onClick={() => {
                          setSelectedSwatch(matchingSwatch);
                          handleAddToBag(matchingSwatch, SIZES[0]);
                        }}
                        className="text-[11px] uppercase tracking-wider text-white/80 hover:text-[#E8D5B7] underline underline-offset-4 cursor-pointer mt-1"
                      >
                        + Add
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div id="stage-collections" className="md:col-span-6 flex items-center justify-center md:h-[520px]">
            <img
              src="/images/dark-editorial-bed.jpg"
              alt="Architectural Bedroom Sanctuary"
              className="md:hidden w-full rounded-3xl studio-blend-mask"
            />
          </div>
        </div>
      </section>

      {/* SECTION 4: CINEMA BRAND FILM */}
      <LuxuryVideoSection />

      {/* GUIDED SLEEP MATCHMAKER BAR */}
      <section className="relative z-30 px-6 md:px-14 max-w-7xl mx-auto pt-8">
        <div className="glass-obsidian rounded-3xl p-6 md:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="text-[11px] uppercase tracking-[0.24em] text-[#E8D5B7]">
              Sensory Sleep Matchmaker
            </div>
            <h3 className="font-serif-editorial text-2xl md:text-3xl font-light text-[#F5EFE6]">
              Tailor your weave to how you rest
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 bg-white/5 p-1 rounded-full border border-white/10">
              <button
                onClick={() => {
                  setSleepTemp('warm');
                  setSelectedSwatch(SWATCHES[1]);
                }}
                className={`px-3.5 py-2 rounded-full text-xs transition cursor-pointer ${
                  sleepTemp === 'warm'
                    ? 'bg-[#E8D5B7] text-[#0A0F0C] font-semibold'
                    : 'text-[#9CA39B] hover:text-white'
                }`}
              >
                Sleep Warm
              </button>
              <button
                onClick={() => {
                  setSleepTemp('cool');
                  setSelectedSwatch(SWATCHES[0]);
                }}
                className={`px-3.5 py-2 rounded-full text-xs transition cursor-pointer ${
                  sleepTemp === 'cool'
                    ? 'bg-[#E8D5B7] text-[#0A0F0C] font-semibold'
                    : 'text-[#9CA39B] hover:text-white'
                }`}
              >
                Sleep Cool
              </button>
            </div>

            <div className="flex items-center gap-1.5 bg-white/5 p-1 rounded-full border border-white/10">
              <button
                onClick={() => {
                  setSleepFeel('crisp');
                  setSelectedSwatch(SWATCHES[2]);
                }}
                className={`px-3.5 py-2 rounded-full text-xs transition cursor-pointer ${
                  sleepFeel === 'crisp'
                    ? 'bg-[#E8D5B7] text-[#0A0F0C] font-semibold'
                    : 'text-[#9CA39B] hover:text-white'
                }`}
              >
                Crisp &amp; Airy
              </button>
              <button
                onClick={() => {
                  setSleepFeel('silky');
                  setSelectedSwatch(SWATCHES[0]);
                }}
                className={`px-3.5 py-2 rounded-full text-xs transition cursor-pointer ${
                  sleepFeel === 'silky'
                    ? 'bg-[#E8D5B7] text-[#0A0F0C] font-semibold'
                    : 'text-[#9CA39B] hover:text-white'
                }`}
              >
                Silky &amp; Draped
              </button>
            </div>

            <button
              onClick={() => scrollToSection('studio')}
              className="px-5 py-2.5 rounded-full border border-[#E8D5B7]/40 text-xs text-[#E8D5B7] hover:bg-[#E8D5B7] hover:text-[#0A0F0C] transition cursor-pointer"
            >
              Match: {selectedSwatch.name} →
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 5: INTERACTIVE 3D BESPOKE STUDIO */}
      <section
        id="studio"
        className="relative z-30 min-h-[90vh] flex items-center px-6 md:px-14 py-24 max-w-7xl mx-auto"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center w-full">
          <div id="stage-studio" className="hidden md:block md:col-span-6 h-[520px]" />

          <div className="md:col-span-6 glass-obsidian rounded-3xl p-8 md:p-10 space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.24em] text-[#E8D5B7]">
                03 / Bespoke Configurator
              </span>
              <span className="font-serif-editorial text-3xl text-[#E8D5B7]">
                ₹ {currentPrice.toLocaleString('en-IN')}
              </span>
            </div>

            <div>
              <h2 className="font-serif-editorial text-4xl font-light text-[#F5EFE6]">
                Dune &amp; Lotus Pure Cotton Set
              </h2>
              <p className="text-xs text-[#9CA39B] mt-1">
                Includes 1 Fitted/Flat Bedsheet + 2 Pillowcases in Cotton Keepsake Pouch
              </p>
            </div>

            {/* Shade Picker */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-[0.18em] text-[#9CA39B]">Botanical Shade</span>
                <span className="font-medium text-[#F5EFE6]">
                  {selectedSwatch.name} • {selectedSwatch.gsm}
                </span>
              </div>
              <div className="flex items-center gap-3">
                {SWATCHES.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedSwatch(s)}
                    className={`w-11 h-11 rounded-full transition-all cursor-pointer border-2 flex items-center justify-center ${
                      selectedSwatch.id === s.id
                        ? 'border-[#E8D5B7] scale-110 shadow-[0_0_20px_rgba(232,213,183,0.35)]'
                        : 'border-white/20 hover:scale-105'
                    }`}
                    style={{ backgroundColor: s.hex }}
                    aria-label={s.name}
                  >
                    {selectedSwatch.id === s.id && (
                      <Check
                        className={`w-4 h-4 ${
                          s.id === 'lotus-cream' ? 'text-[#0A0F0C]' : 'text-white'
                        }`}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Room Lighting Simulator */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-[0.18em] text-[#9CA39B]">Room Lighting</span>
                <span className="text-[#E8D5B7] capitalize">{lightingMood} Light</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'morning' as const, label: 'Morning Sun', Icon: Sunrise },
                  { id: 'daylight' as const, label: 'Soft Daylight', Icon: Sun },
                  { id: 'evening' as const, label: 'Evening Warmth', Icon: Moon },
                ].map(({ id, label, Icon }) => (
                  <button
                    key={id}
                    onClick={() => setLightingMood(id)}
                    className={`py-2.5 px-2.5 rounded-xl text-[11px] flex items-center justify-center gap-1.5 transition cursor-pointer border ${
                      lightingMood === id
                        ? 'bg-[#E8D5B7]/20 text-[#E8D5B7] border-[#E8D5B7]'
                        : 'bg-white/5 text-[#9CA39B] border-white/10 hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Size Picker */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-[0.18em] text-[#9CA39B]">Dimensions</span>
                <span className="text-[#E8D5B7]">{selectedSize.dimensions}</span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {SIZES.map((sz) => (
                  <button
                    key={sz.id}
                    onClick={() => setSelectedSize(sz)}
                    className={`py-3 px-3 rounded-xl text-xs uppercase tracking-[0.14em] transition cursor-pointer border ${
                      selectedSize.id === sz.id
                        ? 'bg-[#E8D5B7] text-[#0A0F0C] border-[#E8D5B7] font-semibold'
                        : 'bg-white/5 text-[#F5EFE6] border-white/15 hover:border-[#E8D5B7]/50'
                    }`}
                  >
                    {sz.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => handleAddToBag()}
              className="w-full py-4 rounded-full bg-[#E8D5B7] text-[#0A0F0C] text-xs uppercase tracking-[0.22em] font-semibold hover:bg-white transition flex items-center justify-center gap-3 cursor-pointer shadow-xl"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Bag — ₹ {currentPrice.toLocaleString('en-IN')}
            </button>

            <div className="flex items-center justify-between text-[11px] text-[#9CA39B] pt-2 border-t border-white/10">
              <span>Free Pan-India Shipping</span>
              <span>100% Pure Cotton</span>
              <span>14-Day Exchange</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: DARK LUXURY LOOKBOOK & FOOTER */}
      <section id="lookbook" className="relative z-30 py-24 px-6 md:px-14 max-w-7xl mx-auto">
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#E8D5B7]">
              Lookbook Gallery
            </span>
            <h2 className="font-serif-editorial text-4xl md:text-5xl font-light mt-2 text-[#F5EFE6]">
              Crafted for <span className="italic text-[#E8D5B7]">Quiet</span> Evenings
            </h2>
          </div>
          <p className="text-sm text-[#9CA39B] max-w-sm">
            Every set arrives in a reusable 100% cotton keepsake pouch, pre-washed for first-night softness.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              img: '/images/hero-rainforest.jpg',
              tag: 'Baaromas Signature',
              title: 'Rainforest Terracotta',
            },
            {
              img: '/images/baaromas-sage.jpg',
              tag: '170 GSM Percale',
              title: 'Monsoon Sage Stripe',
            },
            {
              img: '/images/bedroom-terracotta.jpg',
              tag: 'Golden Hour Suite',
              title: 'Clay & Unbleached Ivory',
            },
            {
              img: '/images/folded-set-studio.jpg',
              tag: 'Keepsake Bundle',
              title: 'Hand-Tied Cotton Stack',
            },
            {
              img: '/images/hero-bedroom.jpg',
              tag: 'Mogau Minimal',
              title: 'Desert Lotus Sanctuary',
            },
            {
              img: '/images/macro-bedsheets.jpg',
              tag: '180 GSM Sateen',
              title: 'Triple-Folded Palette',
            },
          ].map((card) => (
            <div
              key={card.title}
              className="relative rounded-3xl overflow-hidden group border border-white/10 h-[320px] sm:h-[360px] bg-[#111914]"
            >
              <img
                src={card.img}
                alt={card.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F0C] via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="text-[10px] uppercase tracking-[0.24em] text-[#E8D5B7] mb-1">
                  {card.tag}
                </div>
                <h3 className="font-serif-editorial text-2xl font-light text-[#F5EFE6]">
                  {card.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        <footer className="mt-20 pt-10 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-[#9CA39B]">
          <div className="font-serif-editorial text-2xl text-[#F5EFE6]">Dune &amp; Lotus</div>
          <div className="uppercase tracking-[0.2em]">
            Spatial 3D Commerce Prototype • WebGL &amp; React
          </div>
          <div>© 2026 Dune &amp; Lotus</div>
        </footer>
      </section>

      {/* SLIDE-OVER SHOPPING BAG DRAWER */}
      {isBagOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#111914] border-l border-white/10 h-full p-8 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <h3 className="font-serif-editorial text-3xl font-light text-[#F5EFE6]">
                  Your Sanctuary Bag
                </h3>
                <button
                  onClick={() => setIsBagOpen(false)}
                  className="p-2 rounded-full hover:bg-white/10 transition cursor-pointer text-[#F5EFE6]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="py-20 text-center space-y-3 text-[#9CA39B]">
                  <ShoppingBag className="w-10 h-10 mx-auto opacity-30" />
                  <p className="text-sm">Your bag is currently empty.</p>
                </div>
              ) : (
                <div className="py-6 space-y-4 max-h-[60vh] overflow-y-auto">
                  {cart.map((item, idx) => (
                    <div
                      key={`${item.swatch.id}-${item.size.id}`}
                      className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-white/5 border border-white/10"
                    >
                      <div className="flex items-center gap-3.5">
                        <div
                          className="w-12 h-12 rounded-xl border border-white/20 shadow-inner"
                          style={{ backgroundColor: item.swatch.hex }}
                        />
                        <div>
                          <div className="font-medium text-sm text-[#F5EFE6]">
                            {item.swatch.name} Set
                          </div>
                          <div className="text-xs text-[#9CA39B]">
                            {item.size.label} • ₹{' '}
                            {(item.size.price + item.swatch.priceOffset).toLocaleString('en-IN')}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQty(idx, -1)}
                          className="p-1.5 rounded-full bg-white/10 text-white cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-medium w-5 text-center text-white">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => updateQty(idx, 1)}
                          className="p-1.5 rounded-full bg-white/10 text-white cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="pt-6 border-t border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#9CA39B]">Subtotal</span>
                  <span className="font-serif-editorial text-3xl text-[#E8D5B7]">
                    ₹ {totalPrice.toLocaleString('en-IN')}
                  </span>
                </div>
                <button
                  onClick={() => alert('Ready for Razorpay / Shopify India checkout integration!')}
                  className="w-full py-4 rounded-full bg-[#E8D5B7] text-[#0A0F0C] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-white transition cursor-pointer"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
