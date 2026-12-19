import React, { useState } from 'react';
import { ChevronDown, Ruler, Sparkles } from 'lucide-react';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { FAQS, SIZES } from '../data/products';

export const CareGuidePage: React.FC = () => {
  const [mattressWidth, setMattressWidth] = useState(60);
  const [mattressDepth, setMattressDepth] = useState(8);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const recommendedSize =
    mattressWidth <= 64 && mattressDepth <= 10
      ? SIZES[0]
      : mattressWidth <= 74 && mattressDepth <= 12
        ? SIZES[1]
        : SIZES[2];

  return (
    <div className="relative z-30 pt-28 pb-24 px-6 md:px-14 max-w-7xl mx-auto space-y-20">
      <div className="space-y-4 max-w-2xl">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#E8D5B7]">
          <Sparkles className="w-3.5 h-3.5" />
          Care Rituals &amp; Sizing
        </div>
        <h1 className="font-serif-editorial text-5xl md:text-6xl font-light text-[#F5EFE6]">
          Built to Soften for <span className="italic text-[#E8D5B7]">Years</span>.
        </h1>
        <p className="text-sm md:text-base text-[#9CA39B] leading-relaxed">
          Calculate your exact Indian mattress fit below and follow our simple botanical wash rituals to preserve fiber strength.
        </p>
      </div>

      {/* Interactive Mattress Size Calculator */}
      <div className="glass-obsidian rounded-3xl p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#E8D5B7]">
            <Ruler className="w-4 h-4" />
            Interactive Mattress Fit Calculator
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-2">
                <span className="text-[#9CA39B]">Mattress Width (inches)</span>
                <span className="text-[#E8D5B7] font-semibold">{mattressWidth}&quot;</span>
              </div>
              <input
                type="range"
                min={48}
                max={84}
                value={mattressWidth}
                onChange={(e) => setMattressWidth(Number(e.target.value))}
                className="w-full accent-[#E8D5B7] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-2">
                <span className="text-[#9CA39B]">Mattress Thickness / Depth (inches)</span>
                <span className="text-[#E8D5B7] font-semibold">{mattressDepth}&quot;</span>
              </div>
              <input
                type="range"
                min={4}
                max={16}
                value={mattressDepth}
                onChange={(e) => setMattressDepth(Number(e.target.value))}
                className="w-full accent-[#E8D5B7] cursor-pointer"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-white/5 border border-[#E8D5B7]/30 p-6 space-y-4">
          {/* Live 3D Isometric Mattress Fit Visualizer */}
          <div className="h-32 flex items-center justify-center" style={{ perspective: '700px' }}>
            <div
              className="rounded-2xl border-2 border-[#E8D5B7] bg-gradient-to-br from-[#A85D3B]/45 to-[#E8D5B7]/20 shadow-[0_20px_35px_rgba(0,0,0,0.65)] transition-all duration-300 flex items-center justify-center"
              style={{
                width: `${Math.round(110 + (mattressWidth - 48) * 2.2)}px`,
                height: `${Math.round(52 + mattressDepth * 2.4)}px`,
                transform: 'rotateX(48deg) rotateZ(-22deg)',
              }}
            >
              <span className="text-[10px] uppercase tracking-widest text-[#F5EFE6] font-semibold">
                {mattressWidth}&quot; × {mattressDepth}&quot;
              </span>
            </div>
          </div>
          <div className="text-[11px] uppercase tracking-[0.22em] text-[#E8D5B7]">
            Recommended Fit
          </div>
          <div className="font-serif-editorial text-4xl text-[#F5EFE6]">
            {recommendedSize.label}
          </div>
          <div className="text-sm text-[#9CA39B]">
            Sheet Cut: <span className="text-white">{recommendedSize.dimensions}</span>
          </div>
          <div className="text-xs text-[#E8D5B7] pt-2">
            Starts at ₹ {recommendedSize.price.toLocaleString('en-IN')}
          </div>
        </div>
      </div>

      {/* Wash & Care Steps */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { step: '01', title: 'Cold Gentle Wash', desc: 'Wash at 30°C with mild liquid detergent. Never use optical brighteners or bleach.' },
          { step: '02', title: 'Wash Like Colours', desc: 'Wash botanical-dyed Terracotta and Sage separately for the first two cycles.' },
          { step: '03', title: 'Line Dry in Shade', desc: 'Preserve rich earth pigments by drying away from harsh midday direct sun.' },
          { step: '04', title: 'Warm Steam Press', desc: 'Light steam while slightly damp brings out the luminous sateen finish.' },
        ].map((item) => (
          <Tilt3DCard key={item.step} className="glass-obsidian rounded-2xl p-6 space-y-2.5">
            <div className="font-serif-editorial text-3xl text-[#E8D5B7]">{item.step}</div>
            <div className="font-medium text-base text-[#F5EFE6]">{item.title}</div>
            <p className="text-xs text-[#9CA39B] leading-relaxed">{item.desc}</p>
          </Tilt3DCard>
        ))}
      </div>

      {/* FAQ Accordion */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pt-4">
        <div className="md:col-span-4">
          <h2 className="font-serif-editorial text-4xl text-[#F5EFE6]">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="md:col-span-8 divide-y divide-white/10">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.q} className="py-5">
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-medium text-base text-[#F5EFE6]">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#E8D5B7] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm text-[#9CA39B] leading-relaxed pr-6">{faq.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
