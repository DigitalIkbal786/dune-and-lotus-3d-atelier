import React, { useState } from 'react';
import { Layers, Sparkles } from 'lucide-react';

interface LayerItem {
  num: string;
  title: string;
  spec: string;
  desc: string;
  image: string;
  tint: string;
}

const LAYERS: LayerItem[] = [
  {
    num: '04',
    title: 'Envelope-Closure Pillow Shams',
    spec: '18" × 27" • Flanged Border',
    desc: 'Deep interior envelope flap keeps pillows tucked cleanly with zero exposed zippers.',
    image: '/images/dark-hero-packshot.jpg',
    tint: 'rgba(232, 213, 183, 0.14)',
  },
  {
    num: '03',
    title: 'Botanical Dyed Top Drape',
    spec: '180 GSM • Single-Ply Sateen',
    desc: 'Reactive earth-toned weave that breathes through warm Indian nights and drapes fluidly.',
    image: '/images/dark-fabric-wave.jpg',
    tint: 'rgba(168, 93, 59, 0.18)',
  },
  {
    num: '02',
    title: 'Generous Flat & Fitted Cut',
    spec: '90" × 100" Queen • 108" × 108" King',
    desc: 'Tailored with deep tuck-in margins for modern 10"–14" Indian mattresses.',
    image: '/images/cotton-weave.jpg',
    tint: 'rgba(109, 130, 105, 0.16)',
  },
  {
    num: '01',
    title: 'Reusable Cotton Keepsake Pouch',
    spec: '100% Plastic-Free Packaging',
    desc: 'Every set arrives pre-washed inside a matching drawstring cotton travel pouch.',
    image: '/images/folded-set-studio.jpg',
    tint: 'rgba(239, 229, 214, 0.14)',
  },
];

export const ExplodedLayers3D: React.FC = () => {
  const [isExploded, setIsExploded] = useState(true);
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="relative z-30 py-24 px-6 md:px-14 max-w-7xl mx-auto">
      <div className="glass-obsidian rounded-[36px] p-8 md:p-14 border border-white/15 overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#E8D5B7]">
              <Layers className="w-4 h-4" />
              Interactive 3D Anatomy
            </div>
            <h2 className="font-serif-editorial text-4xl md:text-5xl font-light text-[#F5EFE6]">
              Four Harmonious <span className="italic text-[#E8D5B7]">Layers</span> of Rest
            </h2>
          </div>

          <button
            onClick={() => setIsExploded((p) => !p)}
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#E8D5B7] text-[#0A0F0C] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-white transition cursor-pointer self-start md:self-auto"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {isExploded ? 'Collapse 3D Stack' : 'Explode 3D Layers'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Spacious Isometric 3D Stacked Planes with Clear Separation */}
          <div className="lg:col-span-6 h-[460px] sm:h-[520px] flex items-center justify-center relative">
            <div
              className="relative w-64 sm:w-76 h-48 sm:h-56"
              style={{ perspective: '1200px' }}
            >
              {LAYERS.map((layer, idx) => {
                const spreadY = isExploded ? (idx - 1.5) * 92 : (idx - 1.5) * 18;
                const isSelected = activeIdx === idx;
                const popX = isExploded ? (isSelected ? 34 : (idx - 1.5) * -10) : 0;
                const isAboveSelected = idx < activeIdx && isExploded;

                return (
                  <button
                    key={layer.num}
                    onClick={() => setActiveIdx(idx)}
                    style={{
                      transform: `translateX(${popX}px) translateY(${spreadY}px) rotateX(58deg) rotateZ(-24deg) scale(${
                        isSelected ? 1.06 : 0.98
                      })`,
                      zIndex: isSelected ? 20 : LAYERS.length - idx,
                    }}
                    className={`absolute inset-0 rounded-3xl overflow-hidden transition-all duration-700 ease-out cursor-pointer border-2 shadow-[0_24px_48px_rgba(0,0,0,0.7)] ${
                      isSelected
                        ? 'border-[#E8D5B7] opacity-100 shadow-[0_0_40px_rgba(232,213,183,0.4)]'
                        : isAboveSelected
                          ? 'border-white/15 opacity-35 hover:opacity-80'
                          : 'border-white/25 opacity-90 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={layer.image}
                      alt={layer.title}
                      className="w-full h-full object-cover"
                    />
                    <div
                      className="absolute inset-0"
                      style={{ backgroundColor: layer.tint }}
                    />
                    {/* Corner badge placed on bottom-left edge so it's always readable */}
                    <div className="absolute bottom-3 left-4 bg-[#0A0F0C]/85 backdrop-blur-md px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] text-[#E8D5B7] border border-[#E8D5B7]/35">
                      Layer {layer.num}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Interactive Layer Inspector List */}
          <div className="lg:col-span-6 space-y-3.5">
            {LAYERS.map((layer, idx) => {
              const isSelected = activeIdx === idx;
              return (
                <button
                  key={layer.num}
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full text-left p-5 rounded-2xl transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-white/10 border-[#E8D5B7] shadow-lg'
                      : 'bg-white/[0.03] border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span className="font-serif-editorial text-2xl text-[#E8D5B7]">
                        {layer.num}
                      </span>
                      <div>
                        <div className="text-sm font-medium text-[#F5EFE6]">{layer.title}</div>
                        <div className="text-[11px] uppercase tracking-wider text-[#E8D5B7]/80 mt-0.5">
                          {layer.spec}
                        </div>
                      </div>
                    </div>
                    <img
                      src={layer.image}
                      alt=""
                      className="w-11 h-11 rounded-xl object-cover border border-white/15 shrink-0"
                    />
                  </div>
                  {isSelected && (
                    <p className="text-xs text-[#9CA39B] leading-relaxed mt-3 pl-9">
                      {layer.desc}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
