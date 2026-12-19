import React, { useMemo, useState } from 'react';
import { ArrowRight, Heart, ShoppingBag, SlidersHorizontal } from 'lucide-react';
import { CATALOG_PRODUCTS, SIZES, SWATCHES } from '../data/products';
import type { CatalogProduct, SizeOption, SwatchOption } from '../data/products';
import { Tilt3DCard } from '../components/Tilt3DCard';
import type { PageRoute } from '../types';

interface CollectionsPageProps {
  onNavigate: (page: PageRoute, productId?: string) => void;
  onAddToBag: (swatch: SwatchOption, size: SizeOption, title: string) => void;
  wishlist: string[];
  onToggleWishlist: (id: string) => void;
}

export const CollectionsPage: React.FC<CollectionsPageProps> = ({
  onNavigate,
  onAddToBag,
  wishlist,
  onToggleWishlist,
}) => {
  const [collectionFilter, setCollectionFilter] = useState<'ALL' | 'BAAROMAS' | 'MOGAU'>('ALL');
  const [weaveFilter, setWeaveFilter] = useState<'ALL' | 'Sateen' | 'Percale'>('ALL');
  const [sortOrder, setSortOrder] = useState<'featured' | 'low-high' | 'high-low'>('featured');

  const filtered = useMemo(() => {
    const list = CATALOG_PRODUCTS.filter((p) => {
      if (collectionFilter !== 'ALL' && p.collection !== collectionFilter) return false;
      if (weaveFilter !== 'ALL' && p.weave !== weaveFilter) return false;
      return true;
    });

    if (sortOrder === 'low-high') return [...list].sort((a, b) => a.price - b.price);
    if (sortOrder === 'high-low') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [collectionFilter, weaveFilter, sortOrder]);

  const handleQuickAdd = (product: CatalogProduct) => {
    const swatch = SWATCHES.find((s) => s.id === product.swatchId) || SWATCHES[0];
    onAddToBag(swatch, SIZES[0], product.title);
  };

  return (
    <div className="relative z-30 pt-28 pb-24 px-6 md:px-14 max-w-7xl mx-auto space-y-12">
      {/* Header */}
      <div className="space-y-4 max-w-2xl">
        <div className="text-xs uppercase tracking-[0.26em] text-[#E8D5B7]">
          Dune &amp; Lotus Catalog
        </div>
        <h1 className="font-serif-editorial text-5xl md:text-6xl font-light text-[#F5EFE6]">
          All <span className="italic text-[#E8D5B7]">Botanical</span> Collections
        </h1>
        <p className="text-sm md:text-base text-[#9CA39B] leading-relaxed">
          Explore our Baaromas nature-inspired weaves and Mogau minimalist solids—every set crafted from 100% long-staple cotton and rated honestly by GSM.
        </p>
      </div>

      {/* Filters Bar */}
      <div className="glass-obsidian rounded-2xl p-4 md:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#9CA39B] mr-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#E8D5B7]" />
            Edition:
          </span>
          {(['ALL', 'BAAROMAS', 'MOGAU'] as const).map((ed) => (
            <button
              key={ed}
              onClick={() => setCollectionFilter(ed)}
              className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider transition cursor-pointer ${
                collectionFilter === ed
                  ? 'bg-[#E8D5B7] text-[#0A0F0C] font-semibold'
                  : 'bg-white/5 text-[#9CA39B] hover:text-white'
              }`}
            >
              {ed}
            </button>
          ))}

          <span className="text-white/20 mx-1 hidden sm:inline">|</span>

          {(['ALL', 'Sateen', 'Percale'] as const).map((wv) => (
            <button
              key={wv}
              onClick={() => setWeaveFilter(wv)}
              className={`px-3.5 py-2 rounded-full text-xs transition cursor-pointer border ${
                weaveFilter === wv
                  ? 'border-[#E8D5B7] text-[#E8D5B7] bg-[#E8D5B7]/10'
                  : 'border-white/10 text-[#9CA39B] hover:text-white'
              }`}
            >
              {wv === 'ALL' ? 'All Weaves' : wv}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-[#9CA39B]">{filtered.length} Sets</span>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as typeof sortOrder)}
            className="bg-[#111914] border border-white/15 rounded-full px-4 py-2 text-xs text-[#F5EFE6] focus:outline-none focus:border-[#E8D5B7] cursor-pointer"
          >
            <option value="featured">Sort: Featured</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((product) => {
          const isSaved = wishlist.includes(product.id);
          return (
            <Tilt3DCard
              key={product.id}
              className="glass-obsidian rounded-3xl overflow-hidden group flex flex-col justify-between hover:border-[#E8D5B7]/40 transition"
            >
              <div
                onClick={() => onNavigate('product', product.id)}
                className="relative h-72 overflow-hidden cursor-pointer"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F0C] via-transparent to-transparent" />
                <span className="absolute top-4 left-4 bg-[#0A0F0C]/75 backdrop-blur-md border border-[#E8D5B7]/30 text-[#E8D5B7] text-[10px] uppercase tracking-[0.2em] px-3 py-1.5 rounded-full">
                  {product.badge}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleWishlist(product.id);
                  }}
                  className="absolute top-4 right-4 p-2.5 rounded-full bg-[#0A0F0C]/70 backdrop-blur-md border border-white/15 text-white hover:border-[#E8D5B7] transition cursor-pointer"
                  aria-label="Save to wishlist"
                >
                  <Heart className={`w-4 h-4 ${isSaved ? 'fill-[#E8D5B7] text-[#E8D5B7]' : ''}`} />
                </button>
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#E8D5B7]">
                  <span>{product.collection}</span>
                  <span>
                    {product.gsm} • {product.weave}
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <button
                    onClick={() => onNavigate('product', product.id)}
                    className="font-serif-editorial text-2xl text-[#F5EFE6] hover:text-[#E8D5B7] transition text-left cursor-pointer"
                  >
                    {product.title}
                  </button>
                  <p className="text-xs text-[#9CA39B] mt-1.5 leading-relaxed line-clamp-2">
                    {product.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs text-[#9CA39B]">Queen 90&quot; × 100&quot;</div>
                    <div className="font-serif-editorial text-2xl text-[#E8D5B7]">
                      ₹ {product.price.toLocaleString('en-IN')}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onNavigate('product', product.id)}
                      className="p-3 rounded-full border border-white/15 text-[#F5EFE6] hover:border-[#E8D5B7] transition cursor-pointer"
                      aria-label="View details"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleQuickAdd(product)}
                      className="inline-flex items-center gap-2 bg-[#E8D5B7] text-[#0A0F0C] px-4 py-3 rounded-full text-xs uppercase tracking-wider font-semibold hover:bg-white transition cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      Add
                    </button>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          );
        })}
      </div>
    </div>
  );
};
