import React from 'react';
import { ArrowRight, Droplets, Leaf, Sparkles, Wind } from 'lucide-react';
import { Tilt3DCard } from '../components/Tilt3DCard';
import type { PageRoute } from '../types';

interface CraftPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const CraftPage: React.FC<CraftPageProps> = ({ onNavigate }) => {
  return (
    <div className="relative z-30 pt-28 pb-24 px-6 md:px-14 max-w-7xl mx-auto space-y-20">
      {/* Hero Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#E8D5B7]">
            <Sparkles className="w-3.5 h-3.5" />
            Our Craft &amp; Philosophy
          </div>
          <h1 className="font-serif-editorial text-5xl md:text-6xl font-light text-[#F5EFE6] leading-[1.04]">
            Honest <span className="italic text-[#E8D5B7]">GSM</span> Over Inflated Thread Counts.
          </h1>
          <p className="text-base text-[#9CA39B] leading-relaxed">
            Most bedding brands twist weak, multi-ply fibers together to advertise “1000 thread count”—trapping heat and pilling after three washes. At Dune &amp; Lotus, we weave single-ply long-staple Indian cotton and quote its true weight in Grams per Square Meter (GSM).
          </p>
          <button
            onClick={() => onNavigate('collections')}
            className="inline-flex items-center gap-3 bg-[#E8D5B7] text-[#0A0F0C] px-7 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-semibold hover:bg-white transition cursor-pointer"
          >
            Explore the Weaves <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="lg:col-span-6">
          <Tilt3DCard className="rounded-3xl overflow-hidden border border-white/15 h-[440px]">
            <img
              src="/images/dark-fabric-wave.jpg"
              alt="180 GSM Organic Cotton"
              className="w-full h-full object-cover"
            />
          </Tilt3DCard>
        </div>
      </div>

      {/* 3D Macro Detail Duo (Pillow Stitching + Keepsake Pouch) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Tilt3DCard className="rounded-3xl overflow-hidden border border-white/15 h-80 bg-[#111914]">
          <img
            src="/images/pillow-stitching.jpg"
            alt="Double-stitched flanged pillow corners"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F0C] via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <div className="text-[10px] uppercase tracking-[0.22em] text-[#E8D5B7]">
              Tailored Finishing
            </div>
            <div className="font-serif-editorial text-2xl text-[#F5EFE6]">
              Parallel Double-Stitched Flanges
            </div>
          </div>
        </Tilt3DCard>

        <Tilt3DCard className="rounded-3xl overflow-hidden border border-white/15 h-80 bg-[#111914]">
          <img
            src="/images/keepsake-pouch.jpg"
            alt="Reusable cotton keepsake pouch"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F0C] via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <div className="text-[10px] uppercase tracking-[0.22em] text-[#E8D5B7]">
              Zero-Plastic Ritual
            </div>
            <div className="font-serif-editorial text-2xl text-[#F5EFE6]">
              Drawstring Cotton Keepsake Pouch
            </div>
          </div>
        </Tilt3DCard>
      </div>

      {/* 3 Craft Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            Icon: Wind,
            title: 'Single-Ply Airflow',
            metric: '160 – 190 GSM',
            desc: 'Engineered specifically for humid Indian summers and air-conditioned bedrooms without trapping body heat.',
          },
          {
            Icon: Droplets,
            title: 'Botanical Reactive Dyes',
            metric: 'Zero Harsh Azo',
            desc: 'Earth-inspired pigments that bond at the molecular level so Terracotta and Sage stay vibrant wash after wash.',
          },
          {
            Icon: Leaf,
            title: 'Plastic-Free Keepsake',
            metric: '100% Cotton',
            desc: 'Every sheet set arrives folded inside a matching reusable cotton drawstring pouch—zero single-use plastic.',
          },
        ].map(({ Icon, title, metric, desc }) => (
          <div key={title} className="glass-obsidian rounded-3xl p-8 space-y-4">
            <div className="w-11 h-11 rounded-2xl bg-[#E8D5B7]/15 border border-[#E8D5B7]/30 flex items-center justify-center text-[#E8D5B7]">
              <Icon className="w-5 h-5" />
            </div>
            <div className="text-xs uppercase tracking-[0.2em] text-[#E8D5B7]">{metric}</div>
            <h3 className="font-serif-editorial text-2xl text-[#F5EFE6]">{title}</h3>
            <p className="text-sm text-[#9CA39B] leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>

      {/* Percale vs Sateen Comparison */}
      <div className="glass-obsidian rounded-3xl p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-3 border-b md:border-b-0 md:border-r border-white/10 pb-8 md:pb-0 md:pr-8">
          <div className="text-xs uppercase tracking-[0.24em] text-[#E8D5B7]">160–170 GSM</div>
          <h3 className="font-serif-editorial text-3xl text-[#F5EFE6]">Matte Percale (Baaromas)</h3>
          <p className="text-sm text-[#9CA39B] leading-relaxed">
            One-over-one grid weave. Feels crisp, cool, and airy—like stepping into a freshly made boutique hotel bed. Ideal for warm sleepers.
          </p>
        </div>
        <div className="space-y-3 md:pl-4">
          <div className="text-xs uppercase tracking-[0.24em] text-[#E8D5B7]">180–190 GSM</div>
          <h3 className="font-serif-editorial text-3xl text-[#F5EFE6]">Luminous Sateen (Mogau)</h3>
          <p className="text-sm text-[#9CA39B] leading-relaxed">
            Four-over-one weave that exposes more yarn surface for a buttery, fluid drape and subtle golden-hour sheen.
          </p>
        </div>
      </div>
    </div>
  );
};
