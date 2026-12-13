import React, { useEffect, useRef, useState } from 'react';
import type { SwatchOption } from '../data/products';

export type LightingMood = 'morning' | 'daylight' | 'evening';

interface SpatialBedsheetStageProps {
  scrollProgress: React.MutableRefObject<number>;
  swatch: SwatchOption;
  lightingMood: LightingMood;
  isVisible?: boolean;
}

const LIGHTING_FILTERS: Record<LightingMood, { filter: string; glow: string }> = {
  morning: {
    filter: 'brightness(1.06) contrast(1.04) sepia(0.08)',
    glow: 'rgba(244, 210, 160, 0.45)',
  },
  daylight: {
    filter: 'brightness(1.12) contrast(1.02) saturate(0.95)',
    glow: 'rgba(220, 232, 240, 0.35)',
  },
  evening: {
    filter: 'brightness(0.94) contrast(1.1) sepia(0.18)',
    glow: 'rgba(196, 113, 79, 0.48)',
  },
};

const STAGE_IMAGES = [
  { src: '/images/dark-hero-packshot.jpg', alt: 'Dune and Lotus 3D Studio Packshot', isDarkBg: true },
  { src: '/images/dark-fabric-wave.jpg', alt: '180 GSM Organic Cotton Macro Wave', isDarkBg: false },
  { src: '/images/dark-editorial-bed.jpg', alt: 'Moody Architectural Bed Sanctuary', isDarkBg: false },
  { src: '/images/macro-bedsheets.jpg', alt: 'Triple-Folded Organic Cotton & Silk Stack', isDarkBg: false },
];

const ANCHOR_CONFIG = [
  { id: 'stage-hero', rotX: 6, rotY: -18, rotZ: 1.5, scale: 1.02, imgIdx: 0 },
  { id: 'stage-craft', rotX: -5, rotY: 18, rotZ: -1.5, scale: 1.04, imgIdx: 1 },
  { id: 'stage-collections', rotX: 7, rotY: -16, rotZ: 1.2, scale: 1.0, imgIdx: 2 },
  { id: 'stage-studio', rotX: 4, rotY: 15, rotZ: -1, scale: 1.02, imgIdx: 3 },
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export const SpatialBedsheetStage: React.FC<SpatialBedsheetStageProps> = ({
  swatch,
  lightingMood,
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  const pointer = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const current = useRef({ x: 300, y: 0, rotX: 6, rotY: -18, rotZ: 1.5, scale: 1.02, opacity: 1 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pointer.current.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    let rafId = 0;
    const tick = () => {
      pointer.current.x = lerp(pointer.current.x, pointer.current.tx, 0.08);
      pointer.current.y = lerp(pointer.current.y, pointer.current.ty, 0.08);

      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const centerScreenY = vh * 0.52;

      const measured = ANCHOR_CONFIG.map((cfg) => {
        const el = document.getElementById(cfg.id);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return {
          ...cfg,
          centerX: r.left + r.width / 2 - vw / 2,
          centerY: r.top + r.height / 2 - vh / 2,
          absCenterY: r.top + r.height / 2,
        };
      }).filter((x): x is NonNullable<typeof x> => x !== null);

      let targetX = vw * 0.22;
      let targetY = 0;
      let rotX = 6;
      let rotY = -18;
      let rotZ = 1.5;
      let scale = 1.02;
      let nextActiveIdx = 0;

      if (measured.length > 0) {
        let prev = measured[0];
        let next = measured[0];
        for (let i = 0; i < measured.length; i++) {
          if (measured[i].absCenterY <= centerScreenY) {
            prev = measured[i];
            next = measured[Math.min(i + 1, measured.length - 1)];
          }
        }

        if (centerScreenY <= measured[0].absCenterY) {
          prev = measured[0];
          next = measured[0];
        }

        const span = next.absCenterY - prev.absCenterY;
        const rawK = span > 1 ? clamp01((centerScreenY - prev.absCenterY) / span) : 0;
        const k = clamp01((rawK - 0.22) / 0.56);
        const ease = k * k * (3 - 2 * k);

        targetX = lerp(prev.centerX, next.centerX, ease);
        targetY = lerp(prev.centerY, next.centerY, ease) * 0.25;
        rotX = lerp(prev.rotX, next.rotX, ease);
        rotY = lerp(prev.rotY, next.rotY, ease);
        rotZ = lerp(prev.rotZ, next.rotZ, ease);
        scale = lerp(prev.scale, next.scale, ease);
        nextActiveIdx = rawK > 0.5 ? next.imgIdx : prev.imgIdx;
      }

      setActiveImgIdx((prev) => (prev === nextActiveIdx ? prev : nextActiveIdx));

      // Hide cleanly when Brand Film (#film), Exploded Anatomy (#exploded-anatomy), or Lookbook occupies center viewport
      let targetOpacity = 1;
      for (const hideId of ['film', 'exploded-anatomy']) {
        const el = document.getElementById(hideId);
        if (el) {
          const fr = el.getBoundingClientRect();
          if (fr.top < vh * 0.65 && fr.bottom > vh * 0.35) {
            targetOpacity = 0;
          }
        }
      }
      const lastStudio = measured[measured.length - 1];
      if (lastStudio && lastStudio.absCenterY < -vh * 0.15) {
        targetOpacity = 0;
      }

      current.current.x = lerp(current.current.x, targetX, 0.12);
      current.current.y = lerp(current.current.y, targetY, 0.12);
      current.current.rotX = lerp(current.current.rotX, rotX - pointer.current.y * 8, 0.1);
      current.current.rotY = lerp(current.current.rotY, rotY + pointer.current.x * 11, 0.1);
      current.current.rotZ = lerp(current.current.rotZ, rotZ, 0.1);
      current.current.scale = lerp(current.current.scale, scale, 0.1);
      current.current.opacity = lerp(current.current.opacity, targetOpacity, 0.12);

      if (wrapperRef.current) {
        wrapperRef.current.style.opacity = String(current.current.opacity);
      }

      if (stageRef.current) {
        const c = current.current;
        stageRef.current.style.transform = `translate3d(${c.x}px, ${c.y}px, 0) perspective(1200px) rotateX(${c.rotX}deg) rotateY(${c.rotY}deg) rotateZ(${c.rotZ}deg) scale(${c.scale})`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="fixed inset-0 z-20 pointer-events-none hidden md:flex items-center justify-center"
    >
      <div
        ref={stageRef}
        style={{ filter: LIGHTING_FILTERS[lightingMood].filter }}
        className="relative w-[440px] lg:w-[500px] xl:w-[530px] h-[440px] lg:h-[500px] xl:h-[530px] will-change-transform transition-[filter] duration-500"
      >
        {/* Volumetric Rim Aura & 3D Halo Ring */}
        <div
          style={{
            background: `radial-gradient(circle, ${LIGHTING_FILTERS[lightingMood].glow} 0%, ${swatch.hex}44 42%, transparent 72%)`,
          }}
          className="absolute -inset-8 rounded-full blur-3xl opacity-50 transition-all duration-700"
        />
        <div className="absolute inset-6 rounded-full border border-[#E8D5B7]/15 pointer-events-none" />

        {/* Flat Compositing Container for Masked Images (prevents Chrome preserve-3d culling) */}
        <div className="relative w-full h-full">
          {STAGE_IMAGES.map((img, idx) => (
            <img
              key={img.src}
              src={img.src}
              alt={img.alt}
              className={`absolute inset-0 w-full h-full studio-blend-mask transition-opacity duration-500 ${
                img.isDarkBg ? 'object-contain mix-blend-lighten' : 'object-cover rounded-full'
              } ${activeImgIdx === idx ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
            />
          ))}
        </div>

        {/* Subtle Live Color Tint Ring */}
        <div
          className="absolute inset-0 rounded-full pointer-events-none mix-blend-color opacity-20 transition-colors duration-700 studio-blend-mask z-20"
          style={{ backgroundColor: swatch.hex }}
        />

        {/* Floating Spec Badges */}
        <div className="absolute top-10 right-8 z-30 glass-obsidian px-4 py-2 rounded-full border border-[#E8D5B7]/30 shadow-2xl">
          <div className="text-[10px] uppercase tracking-[0.2em] text-[#E8D5B7] font-semibold">
            {swatch.gsm} Pure Cotton
          </div>
        </div>

        <div className="absolute bottom-14 left-4 z-30 glass-obsidian px-4 py-2.5 rounded-2xl border border-[#E8D5B7]/25 shadow-2xl">
          <div className="text-[9px] uppercase tracking-[0.22em] text-[#9CA39B]">Active Shade</div>
          <div className="text-xs font-medium text-[#F5EFE6]">{swatch.name}</div>
        </div>
      </div>
    </div>
  );
};
