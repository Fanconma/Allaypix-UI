import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import type { PreviewVariant } from '../../utils/componentCatalog';

export const DROPLET_PALETTE: Record<
  PreviewVariant,
  { border: string; tint: string; meniscus: string; glow: string }
> = {
  primary: {
    border: '#2563EB',
    tint: 'rgba(37, 99, 235, 0.12)',
    meniscus: 'rgba(59, 130, 246, 0.42)',
    glow: 'rgba(37, 99, 235, 0.2)',
  },
  emerald: {
    border: '#16A34A',
    tint: 'rgba(22, 163, 74, 0.13)',
    meniscus: 'rgba(34, 197, 94, 0.42)',
    glow: 'rgba(22, 163, 74, 0.2)',
  },
  amber: {
    border: '#D97706',
    tint: 'rgba(245, 158, 11, 0.14)',
    meniscus: 'rgba(251, 191, 36, 0.46)',
    glow: 'rgba(245, 158, 11, 0.22)',
  },
  neutral: {
    border: '#475569',
    tint: 'rgba(71, 85, 105, 0.12)',
    meniscus: 'rgba(100, 116, 139, 0.38)',
    glow: 'rgba(71, 85, 105, 0.18)',
  },
};

export const ERROR_DROPLET_PALETTE = {
  border: '#DC2626',
  tint: 'rgba(220, 38, 38, 0.13)',
  meniscus: 'rgba(239, 68, 68, 0.44)',
  glow: 'rgba(220, 38, 38, 0.2)',
};

interface DropletGeometry {
  x: number;
  y: number;
  radius: number;
  rippleId: number;
}

interface LiquidDropletSurfaceProps {
  active: boolean;
  variant: PreviewVariant;
  error?: boolean;
  disabled?: boolean;
  previewDark?: boolean;
  className?: string;
  children: (handlers: {
    onFocusCapture: () => void;
    onBlurCapture: () => void;
    activeColor: string;
  }) => React.ReactNode;
}

/**
 * Radial liquid-droplet focus surface: captures the user's exact pointer (x, y)
 * click coordinate (or center for keyboard focus) and expands a hardware-accelerated
 * radial circle clipPath + surface-tension ripple wave outward in all directions.
 */
export function LiquidDropletSurface({
  active,
  variant,
  error = false,
  disabled = false,
  previewDark = false,
  className = '',
  children,
}: LiquidDropletSurfaceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerInitiatedRef = useRef(false);
  const [geo, setGeo] = useState<DropletGeometry>({
    x: 170,
    y: 22,
    radius: 260,
    rippleId: 0,
  });

  const palette = error ? ERROR_DROPLET_PALETTE : DROPLET_PALETTE[variant];

  const triggerDropletAt = (clientX?: number, clientY?: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const width = Math.max(120, rect.width);
    const height = Math.max(32, rect.height);
    const x =
      clientX !== undefined
        ? Math.max(4, Math.min(width - 4, clientX - rect.left))
        : width / 2;
    const y =
      clientY !== undefined
        ? Math.max(4, Math.min(height - 4, clientY - rect.top))
        : height / 2;
    const radius = Math.ceil(
      Math.hypot(Math.max(x, width - x), Math.max(y, height - y)) + 10
    );
    setGeo((prev) => ({
      x: Math.round(x),
      y: Math.round(y),
      radius,
      rippleId: prev.rippleId + 1,
    }));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    pointerInitiatedRef.current = true;
    triggerDropletAt(e.clientX, e.clientY);
  };

  const handleFocusCapture = () => {
    if (!pointerInitiatedRef.current) {
      triggerDropletAt();
    }
    pointerInitiatedRef.current = false;
  };

  const handleBlurCapture = () => {
    pointerInitiatedRef.current = false;
  };

  const clipOrigin = `${geo.x}px ${geo.y}px`;

  return (
    <motion.div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      animate={{
        boxShadow: active ? `0 0 0 3px ${palette.glow}` : '0 0 0 0px rgba(0,0,0,0)',
      }}
      transition={{ duration: 0.34, delay: active ? 0.1 : 0, ease: [0.16, 1, 0.3, 1] }}
      className={`relative overflow-hidden rounded-xl ring-1 ring-inset ${
        previewDark
          ? 'ring-white/15 bg-slate-950/80'
          : 'ring-slate-300/90 bg-white/92'
      } ${disabled ? 'opacity-50' : ''} ${className}`}
    >
      {/* 1. Radial liquid tint filling outward from click point (x, y) */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          clipPath: active
            ? `circle(${geo.radius}px at ${clipOrigin})`
            : `circle(0px at ${clipOrigin})`,
          opacity: active ? 1 : 0,
        }}
        transition={{ duration: 0.56, ease: [0.16, 1, 0.3, 1] }}
        style={{ backgroundColor: palette.tint }}
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
      />

      {/* 2. Surface-tension droplet wave crest radiating outward from exact click (x, y) */}
      {geo.rippleId > 0 && active && (
        <motion.span
          key={geo.rippleId}
          aria-hidden="true"
          initial={{ scale: 0, opacity: 0.95 }}
          animate={{ scale: 1, opacity: 0 }}
          transition={{ duration: 0.68, ease: [0.16, 1, 0.3, 1] }}
          style={{
            left: geo.x - geo.radius,
            top: geo.y - geo.radius,
            width: geo.radius * 2,
            height: geo.radius * 2,
            background: `radial-gradient(circle, transparent 42%, ${palette.meniscus} 76%, ${palette.border}66 90%, transparent 100%)`,
          }}
          className="pointer-events-none absolute rounded-full"
        />
      )}

      {/* 3. Progressive radial variant border wetting outward from (x, y) */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          clipPath: active
            ? `circle(${geo.radius}px at ${clipOrigin})`
            : `circle(0px at ${clipOrigin})`,
          opacity: active ? 1 : 0,
        }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{ borderColor: palette.border }}
        className="pointer-events-none absolute inset-0 rounded-[inherit] border-2"
      />

      <div className="relative z-10">
        {children({
          onFocusCapture: handleFocusCapture,
          onBlurCapture: handleBlurCapture,
          activeColor: palette.border,
        })}
      </div>
    </motion.div>
  );
}
