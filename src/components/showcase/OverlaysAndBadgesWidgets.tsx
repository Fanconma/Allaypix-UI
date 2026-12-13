import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertTriangle, Bell, Check, Info, SlidersHorizontal, X } from 'lucide-react';
import type { BevelStyle, PreviewSize, PreviewVariant } from '../../utils/componentCatalog';

/* -------------------------------------------------------------------------- */
/* 1. CraftBadge (Semantic, Outline, Solid, Counter, and Removable Badges)    */
/* -------------------------------------------------------------------------- */
interface CraftBadgePreviewProps {
  variant: PreviewVariant;
  size: PreviewSize;
  bevel: BevelStyle;
  previewDark: boolean;
  surfaceCardClass: string;
  mutedTextClass: string;
}

export function CraftBadgePreview({
  variant,
  size,
  bevel,
  previewDark,
  surfaceCardClass,
  mutedTextClass,
}: CraftBadgePreviewProps) {
  const [tags, setTags] = useState(['App Router', 'Tailwind v4', 'Server Safe', 'WCAG AA']);

  const padCls =
    size === 'sm' ? 'px-2 py-0.5 text-[11px]' : size === 'lg' ? 'px-3 py-1 text-xs' : 'px-2.5 py-0.5 text-xs';

  const bevelCls =
    bevel === 'tactile'
      ? 'shadow-[0_2px_0_rgba(15,23,42,0.14)]'
      : bevel === 'crisp'
      ? 'shadow-[0_1px_0_rgba(15,23,42,0.1)]'
      : '';

  const subtleStyles: Record<PreviewVariant, string> = {
    primary: previewDark
      ? 'border-blue-500/35 bg-blue-500/15 text-sky-300'
      : 'border-blue-200 bg-blue-50/90 text-blue-700',
    emerald: previewDark
      ? 'border-emerald-500/35 bg-emerald-500/15 text-emerald-300'
      : 'border-emerald-200 bg-emerald-50/90 text-emerald-700',
    amber: previewDark
      ? 'border-amber-500/35 bg-amber-500/15 text-amber-300'
      : 'border-amber-200 bg-amber-50/95 text-amber-800',
    neutral: previewDark
      ? 'border-white/15 bg-slate-800/80 text-slate-200'
      : 'border-slate-200 bg-white/85 text-slate-700',
  };

  const solidStyles: Record<PreviewVariant, string> = {
    primary: 'border-blue-700/30 bg-(--craft-accent) text-white',
    emerald: 'border-emerald-700/30 bg-(--craft-emerald) text-white',
    amber: 'border-amber-600/30 bg-(--craft-amber) text-slate-950',
    neutral: 'border-slate-800 bg-slate-800 text-white dark:border-slate-600',
  };

  return (
    <div className={`w-full max-w-md space-y-4 rounded-xl border p-5 ${surfaceCardClass}`}>
      <div className="space-y-2">
        <div className={`text-[11px] font-semibold ${mutedTextClass}`}>Semantic & Counter Variants</div>
        <div className="flex flex-wrap items-center gap-2">
          <span className={`inline-flex items-center rounded-md border font-semibold ${padCls} ${subtleStyles[variant]} ${bevelCls}`}>
            {variant === 'amber' ? 'Edge Pending' : variant === 'emerald' ? 'Production Ready' : variant === 'neutral' ? 'Archived' : 'RSC Verified'}
          </span>
          <span className={`inline-flex items-center rounded-md border font-semibold ${padCls} ${solidStyles[variant]} ${bevelCls}`}>
            Build #412
          </span>
          <span
            className={`inline-flex items-center rounded-md border font-mono font-bold tabular-nums ${padCls} ${
              previewDark ? 'border-white/20 text-slate-200' : 'border-slate-300 text-slate-800'
            } ${bevelCls}`}
          >
            99+ nodes
          </span>
        </div>
      </div>

      <div className={`border-t pt-3.5 ${previewDark ? 'border-white/10' : 'border-slate-200/70'}`}>
        <div className="mb-2 flex items-center justify-between">
          <span className={`text-[11px] font-semibold ${mutedTextClass}`}>Interactive Removable Badges</span>
          {tags.length < 4 && (
            <button
              type="button"
              onClick={() => setTags(['App Router', 'Tailwind v4', 'Server Safe', 'WCAG AA'])}
              className="text-[11px] font-semibold text-blue-600 hover:underline dark:text-sky-400 cursor-pointer"
            >
              Restore tags
            </button>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2 min-h-[28px]">
          <AnimatePresence mode="popLayout">
            {tags.map((tag) => (
              <motion.span
                key={tag}
                layout
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.84 }}
                transition={{ type: 'spring', stiffness: 460, damping: 30 }}
                className={`inline-flex items-center gap-1.5 rounded-md border font-medium ${padCls} ${subtleStyles[variant]} ${bevelCls}`}
              >
                <span>{tag}</span>
                <button
                  type="button"
                  aria-label={`Remove ${tag}`}
                  onClick={() => setTags((prev) => prev.filter((t) => t !== tag))}
                  className="rounded p-0.5 opacity-70 hover:opacity-100 hover:bg-black/10 dark:hover:bg-white/15 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              </motion.span>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. CraftPopover (Accessible Anchored Liquid Glass Floating Panel)          */
/* -------------------------------------------------------------------------- */
interface CraftPopoverPreviewProps {
  variant: PreviewVariant;
  bevel: BevelStyle;
  previewDark: boolean;
  surfaceCardClass: string;
  mutedTextClass: string;
}

export function CraftPopoverPreview({
  variant,
  bevel,
  previewDark,
  surfaceCardClass,
  mutedTextClass,
}: CraftPopoverPreviewProps) {
  const [open, setOpen] = useState(false);
  const [cacheEdges, setCacheEdges] = useState(true);
  const [regionFilter, setRegionFilter] = useState<'all' | 'us' | 'eu'>('all');
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const applyBg =
    variant === 'emerald'
      ? 'bg-(--craft-emerald) text-white'
      : variant === 'amber'
      ? 'bg-(--craft-amber) text-slate-950'
      : variant === 'neutral'
      ? 'bg-slate-800 text-white'
      : 'bg-(--craft-accent) text-white';

  const applyDepth =
    variant === 'emerald'
      ? 'var(--craft-emerald-depth)'
      : variant === 'amber'
      ? 'var(--craft-amber-depth)'
      : variant === 'neutral'
      ? '#0F172A'
      : 'var(--craft-accent-depth)';

  return (
    <div ref={containerRef} className="relative flex flex-col items-center py-6">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold backdrop-blur-xl transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
          previewDark
            ? 'border-white/15 bg-slate-800/85 text-slate-100 hover:bg-slate-800'
            : 'border-slate-300/90 bg-white/90 text-slate-800 hover:bg-white'
        } ${
          bevel === 'tactile'
            ? previewDark
              ? 'shadow-[0_3px_0_#020617] active:translate-y-[2px] active:shadow-none'
              : 'shadow-[0_3px_0_#CBD5E1] active:translate-y-[2px] active:shadow-none'
            : bevel === 'crisp'
            ? 'shadow-[0_2px_0_#CBD5E1]'
            : ''
        }`}
      >
        <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Edge Filters ({regionFilter.toUpperCase()})</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Edge node filter preferences"
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 460, damping: 30 }}
            className={`absolute top-full z-40 mt-2.5 w-72 rounded-xl border p-4 ${surfaceCardClass} ${
              previewDark ? 'bg-slate-900/96' : 'bg-white/96'
            }`}
          >
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-200/70 dark:border-white/10">
              <span className="text-xs font-bold">Edge Routing Options</span>
              <button
                type="button"
                aria-label="Close popover"
                onClick={() => setOpen(false)}
                className="rounded p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-3 space-y-3">
              <div>
                <div className={`text-[11px] font-semibold ${mutedTextClass}`}>Region Scope</div>
                <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                  {(['all', 'us', 'eu'] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRegionFilter(r)}
                      className={`rounded-md border py-1 text-xs font-semibold uppercase cursor-pointer transition-colors ${
                        regionFilter === r
                          ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-sky-400 dark:bg-blue-950/60 dark:text-sky-300'
                          : previewDark
                          ? 'border-white/10 text-slate-300 hover:bg-white/5'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-center justify-between gap-2 text-xs cursor-pointer">
                <span className="font-medium">Include stale-while-revalidate</span>
                <input
                  type="checkbox"
                  checked={cacheEdges}
                  onChange={(e) => setCacheEdges(e.target.checked)}
                  className="h-4 w-4 rounded accent-blue-600"
                />
              </label>

              <button
                type="button"
                onClick={() => setOpen(false)}
                style={{ '--btn-depth': applyDepth } as React.CSSProperties}
                className={`craft-btn-tactile w-full rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${applyBg}`}
              >
                Apply Filter
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <p className={`mt-3 font-mono text-[11px] ${mutedTextClass}`}>
        SWR: {cacheEdges ? 'Enabled' : 'Disabled'} · Scope: {regionFilter.toUpperCase()}
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. CraftToastStack (Multi-Toast Stackable Notification System)             */
/* -------------------------------------------------------------------------- */
interface ToastEntry {
  id: number;
  tone: 'emerald' | 'primary' | 'amber';
  title: string;
  description: string;
}

interface CraftToastStackPreviewProps {
  variant: PreviewVariant;
  previewDark: boolean;
  surfaceCardClass: string;
  mutedTextClass: string;
}

export function CraftToastStackPreview({
  variant,
  previewDark,
  surfaceCardClass,
  mutedTextClass,
}: CraftToastStackPreviewProps) {
  const [toasts, setToasts] = useState<ToastEntry[]>([
    {
      id: 1,
      tone: variant === 'amber' ? 'amber' : variant === 'primary' ? 'primary' : 'emerald',
      title: 'Build Succeeded',
      description: 'Compiled app/page.tsx in 380ms with zero warnings.',
    },
  ]);

  const pushToast = (tone: 'emerald' | 'primary' | 'amber') => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    const entry: ToastEntry =
      tone === 'amber'
        ? { id, tone, title: 'Edge Cache Warming', description: 'Replicating static routes across 18 regions.' }
        : tone === 'primary'
        ? { id, tone, title: 'Theme Tokens Synced', description: 'Exported globals.css variables cleanly.' }
        : { id, tone, title: 'Release Promoted', description: 'Deployment #412 is now serving live traffic.' };
    setToasts((prev) => [entry, ...prev].slice(0, 3));
  };

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => pushToast('emerald')}
          style={{ '--btn-depth': 'var(--craft-emerald-depth)' } as React.CSSProperties}
          className="craft-btn-tactile rounded-lg bg-(--craft-emerald) px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
        >
          Trigger Success
        </button>
        <button
          type="button"
          onClick={() => pushToast('primary')}
          style={{ '--btn-depth': 'var(--craft-accent-depth)' } as React.CSSProperties}
          className="craft-btn-tactile rounded-lg bg-(--craft-accent) px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
        >
          Trigger Info
        </button>
        <button
          type="button"
          onClick={() => pushToast('amber')}
          style={{ '--btn-depth': 'var(--craft-amber-depth)' } as React.CSSProperties}
          className="craft-btn-tactile rounded-lg bg-(--craft-amber) px-3 py-1.5 text-xs font-semibold text-slate-950 cursor-pointer"
        >
          Trigger Warning
        </button>
      </div>

      <div aria-live="polite" className="w-full space-y-2.5 min-h-[82px]">
        <AnimatePresence initial={false}>
          {toasts.map((toast) => {
            const iconBox =
              toast.tone === 'amber'
                ? 'border-amber-300 bg-amber-100 text-amber-800 dark:border-amber-500/40 dark:bg-amber-950/80 dark:text-amber-300'
                : toast.tone === 'primary'
                ? 'border-blue-300 bg-blue-100 text-blue-700 dark:border-blue-500/40 dark:bg-blue-950/80 dark:text-sky-300'
                : 'border-emerald-300 bg-emerald-100 text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-950/80 dark:text-emerald-300';

            const Icon = toast.tone === 'amber' ? AlertTriangle : toast.tone === 'primary' ? Info : Check;

            return (
              <motion.div
                key={toast.id}
                layout
                initial={{ opacity: 0, y: -12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 24, scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                role="status"
                className={`relative flex w-full items-start gap-3.5 overflow-hidden rounded-xl border p-3.5 ${surfaceCardClass}`}
              >
                <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${iconBox}`}>
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold">{toast.title}</div>
                  <p className={`mt-0.5 text-xs ${mutedTextClass}`}>{toast.description}</p>
                </div>
                <button
                  type="button"
                  aria-label={`Dismiss ${toast.title}`}
                  onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
                  className="rounded-md p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {toasts.length === 0 && (
          <div className={`flex items-center justify-center gap-2 rounded-xl border border-dashed py-6 text-xs ${mutedTextClass} ${previewDark ? 'border-slate-700' : 'border-slate-300'}`}>
            <Bell className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Use the trigger buttons above to push a toast</span>
          </div>
        )}
      </div>
    </div>
  );
}
