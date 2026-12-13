import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Command } from 'lucide-react';
import type { BevelStyle, PreviewSize, PreviewVariant } from '../../utils/componentCatalog';
import { DraggableSegmentedBar } from './DraggablePrimitives';

/* -------------------------------------------------------------------------- */
/* 1. CraftTabs with smooth ResizeObserver-measured height & drag-to-snap bar */
/* -------------------------------------------------------------------------- */
interface SmoothTabsPreviewProps {
  activeTab: string;
  onChangeTab: (tab: string) => void;
  variant: PreviewVariant;
  previewDark: boolean;
  surfaceCardClass: string;
  mutedTextClass: string;
}

export function SmoothTabsPreview({
  activeTab,
  onChangeTab,
  variant,
  previewDark,
  surfaceCardClass,
  mutedTextClass,
}: SmoothTabsPreviewProps) {
  const tabs = [
    {
      id: 'overview',
      label: 'Overview',
      title: 'Server-first defaults',
      body: 'Zero-config App Router primitives ready for streaming React 19 layouts.',
    },
    {
      id: 'routes',
      label: 'App Routes',
      title: 'Nested layouts & URL state',
      body: 'Syncs active panels directly to Next.js searchParams while preserving browser history, instant back-navigation, and progressive loading boundaries across nested segments.',
    },
    {
      id: 'analytics',
      label: 'Analytics',
      title: 'Real-time Web Vitals & Edge Telemetry',
      body: 'Tracks LCP, INP, and edge cache hit ratios in real time with tabular monospace readouts. Designed for high-density developer dashboards with zero layout shift during tab switches or dynamic data hydration.',
    },
  ];

  const current = tabs.find((t) => t.id === activeTab) || tabs[0];
  const innerRef = useRef<HTMLDivElement>(null);
  const [measuredHeight, setMeasuredHeight] = useState<number>(64);

  useLayoutEffect(() => {
    const el = innerRef.current;
    if (!el) return;
    setMeasuredHeight(el.getBoundingClientRect().height);
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setMeasuredHeight(entry.contentRect.height);
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [current.id]);

  const pillColor =
    variant === 'emerald'
      ? 'bg-emerald-600 shadow-[0_2px_0_#15803D]'
      : variant === 'amber'
      ? 'bg-amber-400 shadow-[0_2px_0_#B45309]'
      : variant === 'primary'
      ? 'bg-(--craft-accent) shadow-[0_2px_0_var(--craft-accent-depth)]'
      : previewDark
      ? 'bg-slate-800 shadow-[0_2px_0_#020617]'
      : 'bg-white shadow-[0_2px_0_#CBD5E1]';

  return (
    <div className={`w-full max-w-md rounded-xl border p-4 ${surfaceCardClass}`}>
      <DraggableSegmentedBar
        role="tablist"
        itemRole="tab"
        ariaLabel="Workspace sections"
        items={tabs.map((t) => ({ id: t.id, label: t.label }))}
        activeId={activeTab}
        onChange={onChangeTab}
        pillClassName={pillColor}
        containerClassName={`rounded-lg border backdrop-blur-md ${
          previewDark ? 'border-white/10 bg-slate-950/70' : 'border-slate-200/80 bg-slate-100/80'
        }`}
        buttonClassName={(_, isHighlighted) =>
          `px-3 py-1.5 text-xs ${
            isHighlighted
              ? variant === 'emerald' || variant === 'primary'
                ? 'text-white'
                : variant === 'amber'
                ? 'text-slate-950'
                : previewDark
                ? 'text-white'
                : 'text-slate-900'
              : previewDark
              ? 'text-slate-400 hover:text-white'
              : 'text-slate-600 hover:text-slate-900'
          }`
        }
      />

      {/* Smooth height container preventing abrupt jumps when text length varies */}
      <motion.div
        initial={false}
        animate={{ height: measuredHeight }}
        transition={{ type: 'spring', stiffness: 320, damping: 32 }}
        className="mt-3 overflow-hidden"
      >
        <div ref={innerRef} className="pt-0.5 pb-1">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-1"
            >
              <div className={`text-xs font-bold ${previewDark ? 'text-slate-200' : 'text-slate-800'}`}>
                {current.title}
              </div>
              <p className={`text-xs leading-relaxed ${mutedTextClass}`}>{current.body}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. CraftCommandPalette with gliding highlight & spring filtering rows      */
/* -------------------------------------------------------------------------- */
interface CommandPalettePreviewProps {
  query: string;
  onQueryChange: (q: string) => void;
  executedCommand: string | null;
  onExecute: (title: string) => void;
  variant: PreviewVariant;
  previewDark: boolean;
  surfaceCardClass: string;
  mutedTextClass: string;
}

export function CommandPalettePreview({
  query,
  onQueryChange,
  executedCommand,
  onExecute,
  variant,
  previewDark,
  surfaceCardClass,
  mutedTextClass,
}: CommandPalettePreviewProps) {
  const allCommands = [
    { id: 'route', title: 'Create App Route', shortcut: 'G R' },
    { id: 'theme', title: 'Switch Color Theme', shortcut: '⌘ D' },
    { id: 'tokens', title: 'Export CSS Variables', shortcut: '⌘ T' },
  ];
  const commands = allCommands.filter((c) =>
    c.title.toLowerCase().includes(query.toLowerCase())
  );
  const [hoveredId, setHoveredId] = useState<string>(allCommands[0].id);

  const highlightBg =
    variant === 'emerald'
      ? 'bg-emerald-500/12 dark:bg-emerald-500/18'
      : variant === 'amber'
      ? 'bg-amber-400/16 dark:bg-amber-400/20'
      : 'bg-blue-600/10 dark:bg-sky-400/16';

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (commands.length === 0) return;
    const idx = Math.max(
      0,
      commands.findIndex((c) => c.id === hoveredId)
    );
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHoveredId(commands[(idx + 1) % commands.length].id);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHoveredId(commands[(idx - 1 + commands.length) % commands.length].id);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      onExecute(commands[idx].title);
    }
  };

  return (
    <div className={`w-full max-w-md overflow-hidden rounded-xl border shadow-sm ${surfaceCardClass}`}>
      <div
        className={`flex items-center gap-2.5 border-b px-3.5 py-2.5 ${
          previewDark ? 'border-white/10' : 'border-slate-200/80'
        }`}
      >
        <Command className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
        <input
          type="text"
          aria-label="Filter commands"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a Next.js command..."
          className="w-full bg-transparent text-sm focus:outline-none"
        />
      </div>

      <div className="p-2 flex flex-col gap-1">
        {commands.length === 0 ? (
          <div className={`px-4 py-5 text-center text-xs ${mutedTextClass}`}>
            No matching commands
          </div>
        ) : (
          commands.map((cmd) => {
            const isHighlighted = hoveredId === cmd.id;
            return (
              <button
                key={cmd.id}
                type="button"
                onMouseEnter={() => setHoveredId(cmd.id)}
                onFocus={() => setHoveredId(cmd.id)}
                onClick={() => onExecute(cmd.title)}
                className="relative flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm cursor-pointer"
              >
                {isHighlighted && (
                  <motion.span
                    layoutId="cmd-active-row"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    className={`pointer-events-none absolute inset-0 rounded-lg ${highlightBg}`}
                  />
                )}
                <span className="relative z-10 font-medium">{cmd.title}</span>
                <kbd
                  className={`relative z-10 rounded border px-1.5 py-0.5 font-mono text-[11px] ${
                    previewDark
                      ? 'border-slate-700 bg-slate-900/70 text-slate-300'
                      : 'border-slate-200 bg-white/80 text-slate-600'
                  }`}
                >
                  {cmd.shortcut}
                </kbd>
              </button>
            );
          })
        )}
      </div>

      <AnimatePresence initial={false}>
        {executedCommand && (
          <motion.div
            key={executedCommand}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            className="overflow-hidden"
          >
            <div
              className={`border-t px-4 py-2 text-xs font-medium text-emerald-600 dark:text-emerald-400 ${
                previewDark
                  ? 'border-white/10 bg-slate-950/60'
                  : 'border-slate-200/70 bg-emerald-50/70'
              }`}
            >
              Ran: {executedCommand}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. CraftMeter with liquid continuous fill, rolling number & drag scrub     */
/* -------------------------------------------------------------------------- */
interface FluidMeterPreviewProps {
  value: number;
  onChangeValue: (val: number) => void;
  variant: PreviewVariant;
  size: PreviewSize;
  previewDark: boolean;
  surfaceCardClass: string;
}

export function FluidMeterPreview({
  value,
  onChangeValue,
  variant,
  size,
  previewDark,
  surfaceCardClass,
}: FluidMeterPreviewProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const trackRef = useRef<HTMLDivElement>(null);
  const scrubbingRef = useRef(false);

  useEffect(() => {
    let frameId = 0;
    const start = displayValue;
    const delta = value - start;
    if (delta === 0) return;
    const duration = 260;
    const t0 = performance.now();

    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setDisplayValue(Math.round(start + delta * eased));
      if (elapsed < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const fillBg =
    variant === 'emerald'
      ? 'bg-gradient-to-r from-emerald-500 to-emerald-400'
      : variant === 'amber'
      ? 'bg-gradient-to-r from-amber-500 to-amber-300'
      : variant === 'neutral'
      ? 'bg-gradient-to-r from-slate-700 to-slate-600'
      : 'bg-gradient-to-r from-blue-600 to-sky-400';

  const updateFromPointer = (clientX: number) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const pct = Math.round(((clientX - rect.left) / Math.max(1, rect.width)) * 100);
    onChangeValue(Math.max(5, Math.min(100, pct)));
  };

  return (
    <div className={`w-full max-w-md rounded-xl border p-5 ${surfaceCardClass}`}>
      <div className="flex items-center justify-between text-xs font-bold">
        <span>Static Asset Optimization</span>
        <span className="font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
          Lv. {Math.round(displayValue / 5)} · {displayValue}%
        </span>
      </div>

      {/* Interactive liquid-glide XP bar with subtle voxel notches */}
      <div
        ref={trackRef}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
        onPointerDown={(e) => {
          scrubbingRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromPointer(e.clientX);
        }}
        onPointerMove={(e) => {
          if (scrubbingRef.current) updateFromPointer(e.clientX);
        }}
        onPointerUp={(e) => {
          scrubbingRef.current = false;
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            e.currentTarget.releasePointerCapture(e.pointerId);
          }
        }}
        onPointerCancel={() => {
          scrubbingRef.current = false;
        }}
        className={`relative mt-3 overflow-hidden rounded-lg border p-1 cursor-ew-resize select-none touch-none ${
          previewDark ? 'border-white/10 bg-slate-950/75' : 'border-slate-200/80 bg-slate-100/85'
        }`}
      >
        <div
          className={`relative w-full overflow-hidden rounded-[5px] ${
            size === 'sm' ? 'h-2.5' : size === 'lg' ? 'h-4.5' : 'h-3.5'
          } ${previewDark ? 'bg-slate-800/90' : 'bg-slate-200/90'}`}
        >
          <motion.div
            initial={false}
            animate={{ width: `${value}%` }}
            transition={{ type: 'spring', stiffness: 200, damping: 26, mass: 0.85 }}
            className={`relative h-full rounded-[5px] ${fillBg}`}
          >
            <div className="craft-shimmer-bar absolute inset-0 opacity-60" />
          </motion.div>

          {/* Subtle 10-segment voxel dividers overlaid seamlessly */}
          <div className="pointer-events-none absolute inset-0 grid grid-cols-10">
            {Array.from({ length: 10 }).map((_, idx) => (
              <span
                key={idx}
                className={
                  idx < 9
                    ? previewDark
                      ? 'border-r border-slate-950/55'
                      : 'border-r border-white/65'
                    : ''
                }
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onChangeValue(Math.max(10, value - 10))}
          className={`rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer shadow-[0_2px_0_rgba(148,163,184,0.3)] active:translate-y-[2px] active:shadow-none ${
            previewDark
              ? 'border-slate-700 bg-slate-800/80 hover:bg-slate-800'
              : 'border-slate-200 bg-white/90 hover:bg-white'
          }`}
        >
          -10%
        </button>
        <span className="font-mono text-[11px] text-slate-400">Drag bar to scrub</span>
        <button
          type="button"
          onClick={() => onChangeValue(Math.min(100, value + 10))}
          className={`rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer shadow-[0_2px_0_rgba(148,163,184,0.3)] active:translate-y-[2px] active:shadow-none ${
            previewDark
              ? 'border-slate-700 bg-slate-800/80 hover:bg-slate-800'
              : 'border-slate-200 bg-white/90 hover:bg-white'
          }`}
        >
          +10%
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. CraftAvatarStack with deterministic zIndex layering & smooth fan-out    */
/* -------------------------------------------------------------------------- */
interface AvatarStackPreviewProps {
  activeMemberId: string;
  onSelectMember: (id: string) => void;
  previewDark: boolean;
  mutedTextClass: string;
}

export function AvatarStackPreview({
  activeMemberId,
  onSelectMember,
  previewDark,
  mutedTextClass,
}: AvatarStackPreviewProps) {
  const members = [
    { id: '1', name: 'Alex Chen', role: 'Lead Architect', initials: 'AC', color: 'bg-blue-600 text-white' },
    { id: '2', name: 'Maya Lin', role: 'Design Systems', initials: 'ML', color: 'bg-emerald-600 text-white' },
    { id: '3', name: 'Sam Park', role: 'Edge Runtime', initials: 'SP', color: 'bg-amber-400 text-slate-950' },
    { id: '4', name: 'Kira Sato', role: 'RSC Tooling', initials: 'KS', color: 'bg-rose-600 text-white' },
  ];

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const activeMember = members.find((m) => m.id === activeMemberId) || members[0];

  return (
    <div className="flex flex-col items-center gap-3.5">
      <div className="flex items-center -space-x-2.5 py-1">
        {members.map((member, idx) => {
          const isSelected = activeMemberId === member.id;
          const isHovered = hoveredIdx === idx;

          // Deterministic stacking: hovered always top (40), selected next (30), others descend cleanly left-to-right
          const zIndex = isHovered ? 40 : isSelected ? 30 : 20 - idx;

          // Smooth fan-out offset when hovering adjacent avatars
          let shiftX = 0;
          if (hoveredIdx !== null && hoveredIdx !== idx) {
            shiftX = idx < hoveredIdx ? -5 : 5;
          }

          return (
            <motion.button
              key={member.id}
              type="button"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              onFocus={() => setHoveredIdx(idx)}
              onBlur={() => setHoveredIdx(null)}
              onClick={() => onSelectMember(member.id)}
              aria-label={`Inspect ${member.name}`}
              style={{ zIndex }}
              animate={{
                y: isHovered ? -7 : isSelected ? -3 : 0,
                x: shiftX,
                scale: isHovered ? 1.08 : isSelected ? 1.03 : 1,
              }}
              transition={{ type: 'spring', stiffness: 440, damping: 26 }}
              className={`relative flex h-11 w-11 items-center justify-center rounded-lg border-2 font-mono text-xs font-bold shadow-[0_3px_0_rgba(15,23,42,0.2)] cursor-pointer ${
                member.color
              } ${
                isSelected
                  ? 'border-slate-950 ring-2 ring-blue-500/40 dark:border-white'
                  : previewDark
                  ? 'border-slate-900'
                  : 'border-white'
              }`}
            >
              {member.initials}
            </motion.button>
          );
        })}

        <motion.span
          style={{ zIndex: 5 }}
          animate={{ x: hoveredIdx !== null ? 6 : 0 }}
          transition={{ type: 'spring', stiffness: 440, damping: 26 }}
          className={`relative flex h-11 w-11 items-center justify-center rounded-lg border-2 font-mono text-xs font-bold shadow-[0_3px_0_rgba(15,23,42,0.12)] ${
            previewDark
              ? 'border-slate-900 bg-slate-800 text-slate-200'
              : 'border-white bg-slate-200 text-slate-700'
          }`}
        >
          +5
        </motion.span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeMember.id}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className={`text-xs ${mutedTextClass}`}
        >
          <span className={`font-semibold ${previewDark ? 'text-white' : 'text-slate-900'}`}>
            {activeMember.name}
          </span>
          <span aria-hidden="true"> · </span>
          <span>{activeMember.role}</span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
