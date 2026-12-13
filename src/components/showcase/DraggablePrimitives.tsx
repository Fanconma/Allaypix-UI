import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { computeSnappedSegmentIndex } from '../../utils/componentCatalog';

interface DraggableTactileButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  ariaLabel?: string;
}

/**
 * Tactile bevel button that preserves native CSS :active 4px press-down
 * on clicks while also allowing the user to grab and drag the button smoothly
 * with a spring return on release.
 */
export function DraggableTactileButton({
  children,
  onClick,
  disabled = false,
  className = '',
  style,
  ariaLabel,
}: DraggableTactileButtonProps) {
  const dragStateRef = useRef<{
    pointerId: number | null;
    startX: number;
    startY: number;
    moved: boolean;
  }>({ pointerId: null, startX: 0, startY: 0, moved: false });

  const [dragOffset, setDragOffset] = useState<{ x: number; y: number } | null>(null);
  const suppressNextClickRef = useRef(false);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (disabled || e.button !== 0) return;
    dragStateRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const state = dragStateRef.current;
    if (state.pointerId !== e.pointerId) return;
    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;
    if (!state.moved && Math.hypot(dx, dy) > 6) {
      state.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (state.moved) {
      setDragOffset({
        x: Math.max(-96, Math.min(96, dx)),
        y: Math.max(-44, Math.min(44, dy)),
      });
    }
  };

  const finishDrag = (e: React.PointerEvent<HTMLButtonElement>) => {
    const state = dragStateRef.current;
    if (state.pointerId !== e.pointerId) return;
    if (state.moved) {
      suppressNextClickRef.current = true;
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      setDragOffset(null);
    }
    dragStateRef.current.pointerId = null;
  };

  const handleClick = () => {
    if (suppressNextClickRef.current) {
      suppressNextClickRef.current = false;
      return;
    }
    if (!disabled) onClick?.();
  };

  return (
    <button
      type="button"
      disabled={disabled}
      aria-label={ariaLabel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      onClick={handleClick}
      style={{
        ...style,
        ...(dragOffset
          ? {
              transform: `translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0)`,
              transition: 'none',
              cursor: 'grabbing',
              zIndex: 20,
            }
          : {}),
      }}
      className={`select-none touch-none ${className}`}
    >
      {children}
    </button>
  );
}

export interface SegmentItem {
  id: string;
  label: string;
}

interface DraggableSegmentedBarProps {
  items: SegmentItem[];
  activeId: string;
  onChange: (id: string) => void;
  disabled?: boolean;
  pillClassName: string;
  containerClassName?: string;
  buttonClassName?: (item: SegmentItem, isHighlighted: boolean) => string;
  role?: 'tablist' | 'group';
  ariaLabel?: string;
  itemRole?: 'tab' | undefined;
}

/**
 * Equal-width segmented control that supports both direct clicks and
 * smooth horizontal pointer dragging of the selection indicator pill,
 * snapping cleanly to the nearest segment on release.
 */
export function DraggableSegmentedBar({
  items,
  activeId,
  onChange,
  disabled = false,
  pillClassName,
  containerClassName = '',
  buttonClassName,
  role = 'group',
  ariaLabel,
  itemRole,
}: DraggableSegmentedBarProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [draggingIndex, setDraggingIndex] = useState<number | null>(null);
  const [dragTranslateX, setDragTranslateX] = useState<number>(0);
  const dragMetaRef = useRef<{
    pointerId: number | null;
    startX: number;
    moved: boolean;
    trackRectLeft: number;
    trackWidth: number;
    pillOffsetWithinTrack: number;
  }>({
    pointerId: null,
    startX: 0,
    moved: false,
    trackRectLeft: 0,
    trackWidth: 0,
    pillOffsetWithinTrack: 0,
  });
  const suppressClickRef = useRef(false);

  const activeIndex = Math.max(
    0,
    items.findIndex((i) => i.id === activeId)
  );
  const highlightedIndex = draggingIndex !== null ? draggingIndex : activeIndex;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || e.button !== 0 || !trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const innerWidth = Math.max(1, rect.width - 8);
    const segmentWidth = innerWidth / Math.max(1, items.length);
    const currentLeft = activeIndex * segmentWidth;

    dragMetaRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      moved: false,
      trackRectLeft: rect.left + 4,
      trackWidth: innerWidth,
      pillOffsetWithinTrack: Math.max(0, Math.min(innerWidth - segmentWidth, currentLeft)),
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const meta = dragMetaRef.current;
    if (meta.pointerId !== e.pointerId) return;
    const delta = e.clientX - meta.startX;
    if (!meta.moved && Math.abs(delta) > 5) {
      meta.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (meta.moved) {
      const segW = meta.trackWidth / Math.max(1, items.length);
      const pointerInside = e.clientX - meta.trackRectLeft;
      const clampedLeft = Math.max(0, Math.min(meta.trackWidth - segW, pointerInside - segW / 2));
      setDragTranslateX(clampedLeft);
      const snapped = computeSnappedSegmentIndex(pointerInside, meta.trackWidth, items.length);
      setDraggingIndex(snapped);
    }
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const meta = dragMetaRef.current;
    if (meta.pointerId !== e.pointerId) return;
    if (meta.moved) {
      suppressClickRef.current = true;
      const pointerInside = e.clientX - meta.trackRectLeft;
      const snapped = computeSnappedSegmentIndex(pointerInside, meta.trackWidth, items.length);
      if (items[snapped]) {
        onChange(items[snapped].id);
      }
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }
    setDraggingIndex(null);
    dragMetaRef.current.pointerId = null;
  };

  return (
    <div
      ref={trackRef}
      role={role}
      aria-label={ariaLabel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
      className={`relative grid select-none touch-none p-1 ${containerClassName}`}
    >
      {/* Floating / Snapping Active Pill */}
      <motion.div
        aria-hidden="true"
        animate={
          draggingIndex !== null
            ? { x: dragTranslateX }
            : { x: `${activeIndex * 100}%` }
        }
        transition={
          draggingIndex !== null
            ? { duration: 0 }
            : { type: 'spring', stiffness: 460, damping: 32 }
        }
        style={{
          width: `calc((100% - 8px) / ${items.length})`,
          left: '4px',
          top: '4px',
          bottom: '4px',
        }}
        className={`pointer-events-none absolute rounded-lg ${pillClassName}`}
      />

      {items.map((item, idx) => {
        const isHighlighted = idx === highlightedIndex;
        return (
          <button
            key={item.id}
            type="button"
            role={itemRole}
            aria-selected={itemRole === 'tab' ? activeId === item.id : undefined}
            aria-current={itemRole !== 'tab' && activeId === item.id ? 'true' : undefined}
            disabled={disabled}
            onClick={() => {
              if (suppressClickRef.current) {
                suppressClickRef.current = false;
                return;
              }
              if (!disabled) onChange(item.id);
            }}
            className={`relative z-10 flex items-center justify-center rounded-lg font-semibold whitespace-nowrap transition-colors ${
              disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-grab active:cursor-grabbing'
            } ${buttonClassName ? buttonClassName(item, isHighlighted) : ''}`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
