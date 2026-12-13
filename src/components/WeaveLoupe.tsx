import React, { useRef, useState } from 'react';
import { Search } from 'lucide-react';

interface WeaveLoupeProps {
  gsm: string;
  shadeName: string;
  shadeHex: string;
}

/**
 * Interactive Micro-Macro Optical Loupe:
 * Uses CSS background-image layers (no <img> tag) so browser image-overlay icons never clutter the lens,
 * and tints the 180 GSM weave live to match the selected colorway.
 */
export const WeaveLoupe: React.FC<WeaveLoupeProps> = ({ gsm, shadeName, shadeHex }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [lens, setLens] = useState({ active: false, x: 50, y: 50, px: 0, py: 0 });

  const handleMove = (clientX: number, clientY: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = Math.max(0, Math.min(rect.width, clientX - rect.left));
    const py = Math.max(0, Math.min(rect.height, clientY - rect.top));
    setLens({
      active: true,
      x: (px / rect.width) * 100,
      y: (py / rect.height) * 100,
      px,
      py,
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={(e) => handleMove(e.clientX, e.clientY)}
      onMouseLeave={() => setLens((prev) => ({ ...prev, active: false }))}
      onTouchMove={(e) => {
        if (e.touches[0]) handleMove(e.touches[0].clientX, e.touches[0].clientY);
      }}
      onTouchEnd={() => setLens((prev) => ({ ...prev, active: false }))}
      className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#0E1511] h-44 cursor-crosshair select-none group"
    >
      {/* Pure CSS background weave (no <img> overlay icons) */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-85 transition-transform duration-500 group-hover:scale-105"
        style={{ backgroundImage: `url('/images/cotton-weave.jpg')` }}
      />
      {/* Live colorway tint */}
      <div
        className="absolute inset-0 mix-blend-multiply opacity-60 transition-colors duration-500 pointer-events-none"
        style={{ backgroundColor: shadeHex }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F0C]/90 via-transparent to-transparent pointer-events-none" />

      {/* Bottom Label */}
      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between pointer-events-none">
        <div>
          <div className="text-[10px] uppercase tracking-[0.22em] text-[#E8D5B7]">
            Interactive Weave Loupe
          </div>
          <div className="text-xs text-[#F5EFE6] font-medium">
            {shadeName} • {gsm} Single-Ply Cotton
          </div>
        </div>
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-[10px] uppercase tracking-wider text-[#E8D5B7]">
          <Search className="w-3 h-3" />
          Hover to 3× Zoom
        </div>
      </div>

      {/* 3x Optical Magnifying Glass Lens */}
      {lens.active && (
        <div
          className="absolute w-32 h-32 -ml-16 -mt-16 rounded-full border-2 border-[#E8D5B7] shadow-[0_0_30px_rgba(0,0,0,0.9)] pointer-events-none overflow-hidden"
          style={{
            left: `${lens.px}px`,
            top: `${lens.py}px`,
            backgroundImage: `url('/images/cotton-weave.jpg')`,
            backgroundSize: '340% 340%',
            backgroundPosition: `${lens.x}% ${lens.y}%`,
          }}
        >
          <div
            className="absolute inset-0 mix-blend-multiply opacity-55"
            style={{ backgroundColor: shadeHex }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-3 h-3 border border-[#E8D5B7]/70 rounded-full" />
          </div>
          <div className="absolute bottom-1.5 inset-x-0 text-center text-[8px] uppercase tracking-[0.2em] text-[#0A0F0C] font-bold bg-[#E8D5B7]/90 py-0.5">
            3× Macro
          </div>
        </div>
      )}
    </div>
  );
};
