import React, { useState } from 'react';
import { ArrowLeft, Check, Heart, Moon, ShieldCheck, ShoppingBag, Sun, Sunrise, Truck } from 'lucide-react';
import { CATALOG_PRODUCTS, SIZES, SWATCHES } from '../data/products';
import type { SizeOption, SwatchOption } from '../data/products';
import { WeaveLoupe } from '../components/WeaveLoupe';
import { Tilt3DCard } from '../components/Tilt3DCard';
import type { LightingMood } from '../components/SpatialBedsheetStage';
import type { PageRoute } from '../types';

interface ProductDetailPageProps {
  productId: string;
  onNavigate: (page: PageRoute) => void;
  onAddToBag: (swatch: SwatchOption, size: SizeOption, title: string) => void;
  wishlist: string[];
  onToggleWishlist: (id: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  productId,
  onNavigate,
  onAddToBag,
  wishlist,
  onToggleWishlist,
}) => {
  const product = CATALOG_PRODUCTS.find((p) => p.id === productId) || CATALOG_PRODUCTS[0];
  const initialSwatch = SWATCHES.find((s) => s.id === product.swatchId) || SWATCHES[0];

  const [activeImage, setActiveImage] = useState(product.gallery[0]);
  const [selectedSwatch, setSelectedSwatch] = useState<SwatchOption>(initialSwatch);
  const [selectedSize, setSelectedSize] = useState<SizeOption>(SIZES[0]);
  const [lightingMood, setLightingMood] = useState<LightingMood>('morning');
  const [activeTab, setActiveTab] = useState<'included' | 'care' | 'sizing'>('included');

  const lightingFilter =
    lightingMood === 'morning'
      ? 'brightness(1.06) contrast(1.04) sepia(0.08)'
      : lightingMood === 'daylight'
        ? 'brightness(1.12) contrast(1.02) saturate(0.95)'
        : 'brightness(0.9) contrast(1.12) sepia(0.18)';

  const finalPrice = product.price + (selectedSize.price - SIZES[0].price) + selectedSwatch.priceOffset;
  const isSaved = wishlist.includes(product.id);

  return (
    <div className="relative z-30 pt-28 pb-24 px-6 md:px-14 max-w-7xl mx-auto space-y-12">
      <button
        onClick={() => onNavigate('collections')}
        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#E8D5B7] hover:text-white transition cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Collections
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: 3D Tilt Multi-Image Gallery + Weave Loupe */}
        <div className="lg:col-span-7 space-y-5">
          <Tilt3DCard className="rounded-3xl overflow-hidden border border-white/15 bg-[#111914] h-[420px] sm:h-[520px]">
            <img
              src={activeImage}
              alt={product.title}
              style={{ filter: lightingFilter }}
              className="w-full h-full object-cover transition-[filter] duration-500"
            />
            <span className="absolute top-5 left-5 bg-[#0A0F0C]/80 backdrop-blur-md border border-[#E8D5B7]/30 text-[#E8D5B7] text-[10px] uppercase tracking-[0.22em] px-3.5 py-1.5 rounded-full">
              {product.collection} • {product.gsm}
            </span>
          </Tilt3DCard>

          <div className="grid grid-cols-3 gap-4">
            {product.gallery.map((imgUrl, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(imgUrl)}
                className={`rounded-2xl overflow-hidden h-24 sm:h-28 border-2 transition cursor-pointer ${
                  activeImage === imgUrl ? 'border-[#E8D5B7]' : 'border-white/10 opacity-70 hover:opacity-100'
                }`}
              >
                <img src={imgUrl} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          {/* Interactive 3x Weave Loupe */}
          <WeaveLoupe
            gsm={selectedSwatch.gsm}
            shadeName={selectedSwatch.name}
            shadeHex={selectedSwatch.hex}
          />
        </div>

        {/* Right: Configurator & Details */}
        <div className="lg:col-span-5 glass-obsidian rounded-3xl p-7 sm:p-9 space-y-6 sticky top-24">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-[0.22em] text-[#E8D5B7]">
                {product.collection} • {product.weave} Weave
              </div>
              <h1 className="font-serif-editorial text-4xl font-light text-[#F5EFE6] mt-1">
                {product.title}
              </h1>
            </div>
            <button
              onClick={() => onToggleWishlist(product.id)}
              className="p-3 rounded-full bg-white/5 border border-white/15 hover:border-[#E8D5B7] transition cursor-pointer"
              aria-label="Wishlist"
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-[#E8D5B7] text-[#E8D5B7]' : 'text-white'}`} />
            </button>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="font-serif-editorial text-3xl text-[#E8D5B7]">
              ₹ {finalPrice.toLocaleString('en-IN')}
            </span>
            <span className="text-xs text-[#9CA39B]">Inclusive of all taxes</span>
          </div>

          <p className="text-sm text-[#9CA39B] leading-relaxed">{product.description}</p>

          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-xs text-[#F5EFE6]">
            <span className="text-[#E8D5B7] uppercase tracking-wider mr-2">Tactile Feel:</span>
            {product.feel}
          </div>

          {/* Shade Picker */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="uppercase tracking-[0.18em] text-[#9CA39B]">Shade</span>
              <span className="text-[#F5EFE6] font-medium">
                {selectedSwatch.name} ({selectedSwatch.gsm})
              </span>
            </div>
            <div className="flex items-center gap-3">
              {SWATCHES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSelectedSwatch(s)}
                  className={`w-10 h-10 rounded-full transition-all cursor-pointer border-2 flex items-center justify-center ${
                    selectedSwatch.id === s.id ? 'border-[#E8D5B7] scale-110' : 'border-white/20'
                  }`}
                  style={{ backgroundColor: s.hex }}
                  aria-label={s.name}
                >
                  {selectedSwatch.id === s.id && (
                    <Check className={`w-4 h-4 ${s.id === 'lotus-cream' ? 'text-black' : 'text-white'}`} />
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
                  className={`py-2.5 px-2 rounded-xl text-[11px] flex items-center justify-center gap-1.5 transition cursor-pointer border ${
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
              <span className="uppercase tracking-[0.18em] text-[#9CA39B]">Mattress Size</span>
              <span className="text-[#E8D5B7]">{selectedSize.dimensions}</span>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {SIZES.map((sz) => (
                <button
                  key={sz.id}
                  onClick={() => setSelectedSize(sz)}
                  className={`py-3 px-2 rounded-xl text-xs transition cursor-pointer border ${
                    selectedSize.id === sz.id
                      ? 'bg-[#E8D5B7] text-[#0A0F0C] border-[#E8D5B7] font-semibold'
                      : 'bg-white/5 text-[#F5EFE6] border-white/15'
                  }`}
                >
                  {sz.label}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => onAddToBag(selectedSwatch, selectedSize, product.title)}
            className="w-full py-4 rounded-full bg-[#E8D5B7] text-[#0A0F0C] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-white transition flex items-center justify-center gap-3 cursor-pointer shadow-xl"
          >
            <ShoppingBag className="w-4 h-4" />
            Add to Bag — ₹ {finalPrice.toLocaleString('en-IN')}
          </button>

          <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-[#9CA39B]">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#E8D5B7]" />
              24h Pan-India Dispatch
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#E8D5B7]" />
              14-Day Easy Exchange
            </div>
          </div>

          {/* Spec Tabs */}
          <div className="pt-4 border-t border-white/10 space-y-3">
            <div className="flex gap-5 border-b border-white/10 pb-2 text-xs">
              {[
                { id: 'included' as const, label: 'What’s Included' },
                { id: 'care' as const, label: 'Wash & Care' },
                { id: 'sizing' as const, label: 'Dimensions' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  className={`cursor-pointer pb-2 -mb-2.5 border-b-2 transition ${
                    activeTab === t.id
                      ? 'text-[#E8D5B7] border-[#E8D5B7]'
                      : 'text-[#9CA39B] border-transparent'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="text-xs text-[#9CA39B] leading-relaxed">
              {activeTab === 'included' &&
                '1 × Pure Cotton Bedsheet, 2 × Envelope-Closure Pillow Covers (18" × 27"), and 1 × Reusable Cotton Keepsake Pouch.'}
              {activeTab === 'care' &&
                'Machine wash cold on gentle cycle with mild liquid detergent. Tumble dry low or line dry in shade. Avoid bleach.'}
              {activeTab === 'sizing' &&
                'Queen: 90" × 100" | King: 108" × 108" | Super King: 108" × 120". Generous tuck-in allowance for mattresses up to 14" thick.'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
