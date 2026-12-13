import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, Pause, Play, Sparkles, Volume2, VolumeX } from 'lucide-react';

interface Chapter {
  id: number;
  startSec: number;
  time: string;
  title: string;
  subtitle: string;
  image: string;
  zoomFrom: number;
  zoomTo: number;
  panX: number;
  panY: number;
}

const TOTAL_DURATION = 24; // 24-second seamless luxury brand film loop

const CHAPTERS: Chapter[] = [
  {
    id: 0,
    startSec: 0,
    time: '00:00',
    title: '01 · 100% Pure Cotton',
    subtitle: 'Sunlit rainforest calm & breathable 180 GSM organic cotton',
    image: '/images/hero-rainforest.jpg',
    zoomFrom: 1.0,
    zoomTo: 1.14,
    panX: -35,
    panY: -15,
  },
  {
    id: 1,
    startSec: 8,
    time: '00:08',
    title: '02 · Baaromas Craft',
    subtitle: 'Single-ply sateen & percale weaves in botanical earth dyes',
    image: '/images/macro-bedsheets.jpg',
    zoomFrom: 1.12,
    zoomTo: 1.0,
    panX: 30,
    panY: 12,
  },
  {
    id: 2,
    startSec: 16,
    time: '00:16',
    title: '03 · Golden Hour Rest',
    subtitle: 'Tailored for Indian weather and quiet evenings',
    image: '/images/bedroom-terracotta.jpg',
    zoomFrom: 1.02,
    zoomTo: 1.15,
    panX: -25,
    panY: 18,
  },
];

export const LuxuryVideoSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const loadedImagesRef = useRef<HTMLImageElement[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [activeChapter, setActiveChapter] = useState(0);

  const isPlayingRef = useRef(true);
  const timeRef = useRef(0);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // Preload all 3 HD chapter images for silky 60fps canvas cinema rendering
  useEffect(() => {
    const imgs = CHAPTERS.map((ch) => {
      const img = new Image();
      img.src = ch.image;
      return img;
    });
    loadedImagesRef.current = imgs;
  }, []);

  // 60fps Cinema Film Engine (Ken Burns pan/zoom + crossfades + floating golden sunbeams + dust motes)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 1280;
    canvas.height = 720;

    // Pre-generate golden dust particles
    const motes = Array.from({ length: 36 }, (_, i) => ({
      x: (i * 173) % 1280,
      y: (i * 97) % 720,
      r: 1 + (i % 3) * 0.8,
      vx: 0.2 + (i % 5) * 0.08,
      vy: -0.15 - (i % 4) * 0.06,
      alpha: 0.25 + (i % 4) * 0.15,
    }));

    let lastTs = performance.now();
    let animId = 0;

    const drawChapterFrame = (ch: Chapter | undefined, localProgress: number, alpha: number) => {
      if (!ch) return;
      const img = loadedImagesRef.current[ch.id];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      ctx.save();
      ctx.globalAlpha = alpha;

      const zoom = ch.zoomFrom + (ch.zoomTo - ch.zoomFrom) * localProgress;
      const offsetX = ch.panX * localProgress;
      const offsetY = ch.panY * localProgress;

      const drawW = canvas.width * zoom;
      const drawH = canvas.height * zoom;
      const dx = (canvas.width - drawW) / 2 + offsetX;
      const dy = (canvas.height - drawH) / 2 + offsetY;

      ctx.drawImage(img, dx, dy, drawW, drawH);
      ctx.restore();
    };

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      if (isPlayingRef.current) {
        const safeDt = Number.isFinite(dt) && dt > 0 ? dt : 0.016;
        timeRef.current = (timeRef.current + safeDt) % TOTAL_DURATION;
        const sec = timeRef.current;
        const quantized = Math.floor(sec * 4) / 4;
        setCurrentTime((prev) => (prev === quantized ? prev : quantized));
        const chapIdx = Math.max(0, Math.min(2, Math.floor(sec / 8)));
        setActiveChapter((prev) => (prev === chapIdx ? prev : chapIdx));
      }

      const t = timeRef.current;
      const chapIdx = Math.min(2, Math.floor(t / 8));
      const nextIdx = (chapIdx + 1) % 3;
      const localT = t - chapIdx * 8; // 0..8s
      const localProgress = localT / 8;

      ctx.fillStyle = '#0A0F0C';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Smooth 1.2s crossfade between chapters
      const fadeDuration = 1.2;
      if (localT > 8 - fadeDuration) {
        const fadeOut = (8 - localT) / fadeDuration;
        drawChapterFrame(CHAPTERS[chapIdx], localProgress, fadeOut);
        drawChapterFrame(CHAPTERS[nextIdx], 0, 1 - fadeOut);
      } else {
        drawChapterFrame(CHAPTERS[chapIdx], localProgress, 1);
      }

      // Animated diagonal golden-hour sunbeam sweep
      const beamX = 300 + Math.sin(t * 0.45) * 260;
      const beamGrad = ctx.createLinearGradient(beamX, 0, beamX + 420, canvas.height);
      beamGrad.addColorStop(0, 'rgba(255, 236, 200, 0)');
      beamGrad.addColorStop(0.5, 'rgba(255, 232, 185, 0.14)');
      beamGrad.addColorStop(1, 'rgba(255, 236, 200, 0)');
      ctx.fillStyle = beamGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Floating golden dust motes
      for (const m of motes) {
        if (isPlayingRef.current) {
          m.x = (m.x + m.vx) % canvas.width;
          m.y = (m.y + m.vy + canvas.height) % canvas.height;
        }
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232, 213, 183, ${m.alpha})`;
        ctx.fill();
      }

      // Subtle cinema vignette
      const vig = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        canvas.height * 0.35,
        canvas.width / 2,
        canvas.height / 2,
        canvas.width * 0.72
      );
      vig.addColorStop(0, 'rgba(0,0,0,0)');
      vig.addColorStop(1, 'rgba(8,12,9,0.58)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  // Gentle Web Audio ambient chord when unmuted
  const toggleMute = () => {
    if (isMuted) {
      try {
        if (!audioCtxRef.current) {
          const ctx = new AudioContext();
          const gain = ctx.createGain();
          gain.gain.value = 0.04;
          gain.connect(ctx.destination);

          [174.61, 220.0, 261.63].forEach((freq) => {
            const osc = ctx.createOscillator();
            osc.type = 'sine';
            osc.frequency.value = freq;
            osc.connect(gain);
            osc.start();
          });

          audioCtxRef.current = ctx;
          gainNodeRef.current = gain;
        } else {
          audioCtxRef.current.resume();
          if (gainNodeRef.current) gainNodeRef.current.gain.value = 0.04;
        }
      } catch {
        // AudioContext fallback
      }
      setIsMuted(false);
    } else {
      if (gainNodeRef.current) gainNodeRef.current.gain.value = 0;
      setIsMuted(true);
    }
  };

  const jumpToChapter = (idx: number) => {
    timeRef.current = CHAPTERS[idx].startSec;
    setCurrentTime(CHAPTERS[idx].startSec);
    setActiveChapter(idx);
    setIsPlaying(true);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const newSec = ratio * TOTAL_DURATION;
    timeRef.current = newSec;
    setCurrentTime(newSec);
    setActiveChapter(Math.min(2, Math.floor(newSec / 8)));
  };

  const toggleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const formatTime = (sec: number) => `00:${String(Math.floor(sec)).padStart(2, '0')}`;
  const currentChap = CHAPTERS[activeChapter] || CHAPTERS[0];

  return (
    <section id="film" className="relative z-30 py-24 px-6 md:px-14 max-w-7xl mx-auto">
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#E8D5B7] font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Sensory Brand Film
          </span>
          <h2 className="font-serif-editorial text-4xl md:text-6xl font-light text-[#F5EFE6] leading-[1.05]">
            Feel the <span className="italic text-[#E8D5B7]">Motion</span> of Pure Cotton
          </h2>
        </div>
        <p className="text-sm md:text-base text-[#9CA39B] max-w-md leading-relaxed">
          Crafted for calm mornings. Watch how our GSM-rated 100% cotton weave catches golden-hour light and breathes naturally.
        </p>
      </div>

      {/* Cinema Widescreen Player */}
      <div
        ref={containerRef}
        className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/15 bg-[#0A0F0C] aspect-[16/9] max-h-[640px] w-full group"
      >
        {/* Live 60fps Cinema Canvas */}
        <canvas
          ref={canvasRef}
          onClick={() => setIsPlaying((p) => !p)}
          className="w-full h-full object-cover cursor-pointer"
        />

        {/* Top Minimalist Film Badge */}
        <div className="absolute top-5 left-5 right-5 flex items-center justify-between pointer-events-none">
          <div className="glass-obsidian px-4 py-2 rounded-full flex items-center gap-2.5 text-[11px] tracking-[0.22em] uppercase text-[#F5EFE6]">
            <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-[#E8D5B7] animate-pulse' : 'bg-white/40'}`} />
            Dune &amp; Lotus — Autumn Film
          </div>
          <div className="glass-obsidian px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-[0.18em] text-[#E8D5B7]">
            {currentChap.title}
          </div>
        </div>

        {/* Center Play/Pause Overlay (only visible when paused or hovering) */}
        <button
          onClick={() => setIsPlaying((p) => !p)}
          className={`absolute inset-0 m-auto w-20 h-20 rounded-full glass-obsidian flex items-center justify-center text-[#F5EFE6] hover:scale-110 transition-all duration-300 cursor-pointer border border-[#E8D5B7]/35 ${
            isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'
          }`}
          aria-label={isPlaying ? 'Pause film' : 'Play film'}
        >
          {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1" />}
        </button>

        {/* Sleek Cinema Bottom Control Bar */}
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#0A0F0C]/95 via-[#0A0F0C]/70 to-transparent pt-12 pb-5 px-5 md:px-7 space-y-3.5">
          {/* Active Chapter Subtitle */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <p className="text-xs md:text-sm text-[#F5EFE6]/90 font-light">
              {currentChap.subtitle}
            </p>
            <div className="flex items-center gap-2">
              {CHAPTERS.map((chap) => (
                <button
                  key={chap.id}
                  onClick={() => jumpToChapter(chap.id)}
                  className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.16em] transition cursor-pointer border ${
                    activeChapter === chap.id
                      ? 'bg-[#E8D5B7] text-[#0A0F0C] border-[#E8D5B7] font-semibold'
                      : 'bg-white/10 text-white/80 border-white/15 hover:bg-white/20'
                  }`}
                >
                  {chap.time}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Timeline Scrubber Bar */}
          <div
            onClick={handleSeek}
            className="w-full h-1.5 bg-white/20 rounded-full cursor-pointer overflow-hidden group/bar"
          >
            <div
              className="h-full bg-[#E8D5B7] rounded-full transition-[width] duration-75"
              style={{ width: `${(currentTime / TOTAL_DURATION) * 100}%` }}
            />
          </div>

          {/* Bottom Controls Row */}
          <div className="flex items-center justify-between text-xs text-[#F5EFE6]">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 hover:text-[#E8D5B7] transition cursor-pointer"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>
              <span className="text-[#9CA39B] font-mono text-[11px]">
                {formatTime(currentTime)} / {formatTime(TOTAL_DURATION)}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={toggleMute}
                className="p-2 rounded-full hover:bg-white/10 transition cursor-pointer"
                aria-label="Toggle ambient sound"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#E8D5B7]" />}
              </button>
              <button
                onClick={toggleFullscreen}
                className="p-2 rounded-full hover:bg-white/10 transition cursor-pointer"
                aria-label="Toggle fullscreen"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
