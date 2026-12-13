import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { computeSwitchDragResult, type BevelStyle, type PreviewSize, type PreviewVariant } from '../../utils/componentCatalog';

interface CraftSwitchControlProps {
  checked: boolean;
  onCheckedChange: (next: boolean) => void;
  ariaLabel: string;
  variant?: PreviewVariant;
  size?: PreviewSize;
  bevel?: BevelStyle;
  disabled?: boolean;
  previewDark?: boolean;
}

const SIZE_GEOMETRY: Record<
  PreviewSize,
  { trackW: number; trackH: number; thumbSize: number; pad: number; trackCls: string; thumbCls: string }
> = {
  sm: {
    trackW: 48,
    trackH: 26,
    thumbSize: 18,
    pad: 4,
    trackCls: 'w-12 h-[26px]',
    thumbCls: 'h-[18px] w-[18px]',
  },
  md: {
    trackW: 56,
    trackH: 30,
    thumbSize: 22,
    pad: 4,
    trackCls: 'w-14 h-[30px]',
    thumbCls: 'h-[22px] w-[22px]',
  },
  lg: {
    trackW: 64,
    trackH: 34,
    thumbSize: 26,
    pad: 4,
    trackCls: 'w-16 h-[34px]',
    thumbCls: 'h-[26px] w-[26px]',
  },
};

export function CraftSwitchControl({
  checked,
  onCheckedChange,
  ariaLabel,
  variant = 'emerald',
  size = 'md',
  bevel = 'tactile',
  disabled = false,
  previewDark = false,
}: CraftSwitchControlProps) {
  const geo = SIZE_GEOMETRY[size];
  const maxTravel = geo.trackW - geo.pad * 2 - geo.thumbSize;

  const [dragX, setDragX] = useState<number | null>(null);
  const [pulseActive, setPulseActive] = useState(false);
  const pulseTimerRef = useRef<number | null>(null);
  const pointerRef = useRef<{
    pointerId: number | null;
    startX: number;
    moved: boolean;
    initialChecked: boolean;
  }>({
    pointerId: null,
    startX: 0,
    moved: false,
    initialChecked: checked,
  });
  const suppressNextClickRef = useRef(false);

  useEffect(() => {
    return () => {
      if (pulseTimerRef.current !== null) {
        window.clearTimeout(pulseTimerRef.current);
      }
    };
  }, []);

  const triggerThumbSwell = () => {
    if (pulseTimerRef.current !== null) {
      window.clearTimeout(pulseTimerRef.current);
    }
    setPulseActive(true);
    pulseTimerRef.current = window.setTimeout(() => {
      setPulseActive(false);
      pulseTimerRef.current = null;
    }, 150);
  };

  const isDragging = dragX !== null;
  const currentX = isDragging ? dragX : checked ? maxTravel : 0;
  const fillOpacity = Math.max(0, Math.min(1, currentX / Math.max(1, maxTravel)));

  const activeGradient =
    variant === 'amber'
      ? 'bg-gradient-to-b from-amber-400 to-amber-500 border-amber-600/40'
      : variant === 'neutral'
      ? 'bg-gradient-to-b from-slate-700 to-slate-800 border-slate-700'
      : variant === 'primary'
      ? 'bg-gradient-to-b from-blue-500 to-blue-600 border-blue-800/40'
      : 'bg-gradient-to-b from-emerald-500 to-emerald-600 border-emerald-700/40';

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (disabled || e.button !== 0) return;
    pointerRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      moved: false,
      initialChecked: checked,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const state = pointerRef.current;
    if (state.pointerId !== e.pointerId) return;
    const dx = e.clientX - state.startX;
    if (!state.moved && Math.abs(dx) > 4) {
      state.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (state.moved) {
      const baseOffset = state.initialChecked ? maxTravel : 0;
      const clamped = Math.max(0, Math.min(maxTravel, baseOffset + dx));
      setDragX(clamped);
    }
  };

  const finishDrag = (e: React.PointerEvent<HTMLButtonElement>) => {
    const state = pointerRef.current;
    if (state.pointerId !== e.pointerId) return;
    if (state.moved) {
      suppressNextClickRef.current = true;
      const dx = e.clientX - state.startX;
      const resolved = computeSwitchDragResult(dx, maxTravel, state.initialChecked);
      if (resolved !== checked) {
        onCheckedChange(resolved);
      }
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }
    setDragX(null);
    pointerRef.current.pointerId = null;
  };

  const handleClick = () => {
    if (suppressNextClickRef.current) {
      suppressNextClickRef.current = false;
      return;
    }
    if (!disabled) {
      triggerThumbSwell();
      onCheckedChange(!checked);
    }
  };

  const thumbExpanded = isDragging || pulseActive;

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      onClick={handleClick}
      className={`relative inline-flex shrink-0 items-center rounded-lg border p-[3px] select-none touch-none transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:focus-visible:outline-sky-400 ${
        geo.trackCls
      } ${
        previewDark
          ? 'border-slate-700 bg-slate-950/90'
          : 'border-slate-300/90 bg-slate-200/90 dark:border-slate-700 dark:bg-slate-950/90'
      } ${
        bevel !== 'flat'
          ? 'shadow-[inset_0_2px_4px_rgba(15,23,42,0.22)]'
          : ''
      } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-grab active:cursor-grabbing'}`}
    >
      {/* Smooth continuous color crossfade track fill synced with drag & state */}
      <motion.span
        aria-hidden="true"
        animate={{ opacity: fillOpacity }}
        transition={isDragging ? { duration: 0 } : { duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className={`pointer-events-none absolute inset-0 rounded-[7px] ${activeGradient}`}
      />

      {/* Clean sculpted voxel thumb — scales up while dragging, swells & settles cleanly on toggle */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          x: currentX,
          scale: thumbExpanded ? 1.18 : 1,
        }}
        transition={{
          x: isDragging
            ? { duration: 0 }
            : { type: 'spring', stiffness: 460, damping: 30, mass: 0.72 },
          scale: { type: 'spring', stiffness: 520, damping: 24 },
        }}
        className={`relative z-10 block rounded-[5px] border border-white/95 bg-gradient-to-b from-white to-slate-100 ${
          geo.thumbCls
        } ${
          thumbExpanded
            ? 'shadow-[0_4px_12px_rgba(15,23,42,0.28)]'
            : bevel === 'tactile'
            ? 'shadow-[0_2px_0_rgba(15,23,42,0.22),0_3px_8px_rgba(15,23,42,0.16)]'
            : bevel === 'crisp'
            ? 'shadow-[0_1px_0_rgba(15,23,42,0.2)]'
            : 'shadow-xs'
        }`}
      />
    </button>
  );
}
