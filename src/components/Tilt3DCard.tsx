import React, { useRef, useState } from 'react';

interface Tilt3DCardProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

/**
 * Interactive 3D perspective card that tilts toward the cursor
 * with a soft golden specular light glare.
 */
export const Tilt3DCard: React.FC<Tilt3DCardProps> = ({ children, onClick, className = '' }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width;
    const ny = (e.clientY - r.top) / r.height;
    setTilt({
      rx: (0.5 - ny) * 14,
      ry: (nx - 0.5) * 14,
      gx: nx * 100,
      gy: ny * 100,
      active: true,
    });
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${
          tilt.active ? 1.02 : 1
        })`,
        transition: tilt.active ? 'transform 80ms ease-out' : 'transform 450ms ease-out',
      }}
      className={`relative will-change-transform ${className}`}
    >
      {children}
      {/* Golden specular spotlight glare */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 rounded-3xl"
        style={{
          opacity: tilt.active ? 0.32 : 0,
          background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(232, 213, 183, 0.55) 0%, transparent 55%)`,
        }}
      />
    </div>
  );
};
