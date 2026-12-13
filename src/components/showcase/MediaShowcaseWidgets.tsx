import React, { useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Bookmark, ImageOff, Search, X } from 'lucide-react';
import type { BevelStyle, PreviewSize, PreviewVariant } from '../../utils/componentCatalog';
import { DraggableTactileButton } from './DraggablePrimitives';
import { LiquidDropletSurface } from './LiquidDropletSurface';

const MEDIA_SANCTUARY_IMG = '/src/assets/images/craft_media_biome_1797133349166.jpg';
const CRYSTAL_EMBLEM_IMG = '/src/assets/images/craft_btn_emblem_1797133349375.jpg';
const STUDIO_PREVIEW_IMG = '/src/assets/images/craft_card_preview_1797133350615.jpg';

/* -------------------------------------------------------------------------- */
/* 1. CraftSearchBar (Radial Liquid Droplet Focus + Unified Spring Listbox)   */
/* -------------------------------------------------------------------------- */
interface SearchBarPreviewProps {
  variant: PreviewVariant;
  size: PreviewSize;
  bevel: BevelStyle;
  disabled: boolean;
  previewDark: boolean;
  surfaceCardClass: string;
  mutedTextClass: string;
}

export function CraftSearchBarPreview({
  variant,
  size,
  bevel,
  disabled,
  previewDark,
  surfaceCardClass,
  mutedTextClass,
}: SearchBarPreviewProps) {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const listInnerRef = useRef<HTMLDivElement>(null);
  const [listHeight, setListHeight] = useState<number>(0);

  const suggestions = [
    'app/layout.tsx',
    'CraftButton · Primary',
    'CraftSwitch · Draggable',
    'CraftMediaCard · 4:3',
    'Theme Palette Tokens',
  ].filter((s) => !query.trim() || s.toLowerCase().includes(query.toLowerCase()));

  const showSuggestions = focused;

  useLayoutEffect(() => {
    const el = listInnerRef.current;
    if (!el) return;
    const syncHeight = () => {
      const parent = el.parentElement;
      const cs = parent ? window.getComputedStyle(parent) : null;
      const borderY = cs
        ? (parseFloat(cs.borderTopWidth) || 0) + (parseFloat(cs.borderBottomWidth) || 0)
        : 0;
      // Include parent border-box borders so top & bottom p-2 spacing remain symmetrical
      setListHeight(el.offsetHeight + borderY);
    };
    syncHeight();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(syncHeight);
    ro.observe(el);
    return () => ro.disconnect();
  }, [suggestions.length, showSuggestions, query]);

  const highlightBg =
    variant === 'emerald'
      ? 'bg-emerald-500/14 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
      : variant === 'amber'
      ? 'bg-amber-400/18 text-amber-800 dark:bg-amber-400/20 dark:text-amber-300'
      : variant === 'neutral'
      ? 'bg-slate-900/8 text-slate-900 dark:bg-white/12 dark:text-white'
      : 'bg-blue-600/12 text-blue-700 dark:bg-sky-400/18 dark:text-sky-300';

  const padCls =
    size === 'sm' ? 'py-1.5 px-3 text-xs' : size === 'lg' ? 'py-3 px-4 text-sm' : 'py-2.5 px-3.5 text-xs sm:text-sm';

  const bevelCls =
    bevel === 'tactile'
      ? previewDark
        ? 'shadow-[0_3px_0_#020617]'
        : 'shadow-[0_3px_0_#CBD5E1]'
      : bevel === 'crisp'
      ? 'shadow-[0_2px_0_rgba(148,163,184,0.25)]'
      : '';

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showSuggestions || suggestions.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) => (i + 1) % suggestions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => (i - 1 + suggestions.length) % suggestions.length);
    } else if (e.key === 'Enter' && suggestions[activeIdx]) {
      e.preventDefault();
      setQuery(suggestions[activeIdx]);
      setFocused(false);
    } else if (e.key === 'Escape') {
      setFocused(false);
    }
  };

  return (
    <div className="relative w-full max-w-md space-y-2">
      <LiquidDropletSurface
        active={focused}
        variant={variant}
        disabled={disabled}
        previewDark={previewDark}
        className={bevelCls}
      >
        {({ onFocusCapture, onBlurCapture, activeColor }) => (
          <div className={`flex items-center gap-2.5 ${padCls}`}>
            <motion.span
              animate={{ color: focused ? activeColor : undefined }}
              transition={{ duration: 0.2 }}
              className={`shrink-0 ${mutedTextClass}`}
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </motion.span>
            <input
              type="text"
              role="combobox"
              aria-expanded={showSuggestions}
              aria-controls="preview-search-suggestions"
              aria-label="Preview search input"
              disabled={disabled}
              value={query}
              onFocus={() => {
                onFocusCapture();
                setFocused(true);
                setActiveIdx(0);
              }}
              onBlur={() => {
                onBlurCapture();
                setTimeout(() => setFocused(false), 140);
              }}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIdx(0);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Search routes, tokens, or primitives..."
              className={`w-full min-w-0 bg-transparent focus:outline-none ${
                previewDark ? 'text-white placeholder:text-slate-500' : 'text-slate-900 placeholder:text-slate-400'
              }`}
            />

            <AnimatePresence mode="wait" initial={false}>
              {query ? (
                <motion.button
                  key="clear-btn"
                  type="button"
                  initial={{ opacity: 0, rotate: -45 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 45 }}
                  transition={{ type: 'spring', stiffness: 460, damping: 30 }}
                  aria-label="Clear search query"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => setQuery('')}
                  className="rounded p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </motion.button>
              ) : (
                <motion.kbd
                  key="kbd-hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.14 }}
                  className={`shrink-0 rounded border px-1.5 py-0.5 font-mono text-[10px] ${
                    previewDark ? 'border-slate-700 text-slate-400' : 'border-slate-200 text-slate-500'
                  }`}
                >
                  ⌘K
                </motion.kbd>
              )}
            </AnimatePresence>
          </div>
        )}
      </LiquidDropletSurface>

      <AnimatePresence>
        {showSuggestions && (
          <motion.div
            id="preview-search-suggestions"
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1, height: listHeight || 'auto' }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            className={`overflow-hidden rounded-xl border backdrop-blur-2xl backdrop-saturate-150 ${surfaceCardClass} ${
              previewDark ? 'bg-slate-900/96' : 'bg-white/96'
            }`}
          >
            <div ref={listInnerRef} className="p-2">
              {suggestions.length === 0 ? (
                <div className={`px-3 py-2.5 text-xs ${mutedTextClass}`}>No matching entries</div>
              ) : (
                <div className="flex flex-col gap-1">
                  {suggestions.map((item, idx) => {
                    const isHighlighted = idx === activeIdx;
                    return (
                      <button
                        key={item}
                        type="button"
                        role="option"
                        aria-selected={isHighlighted}
                        onMouseEnter={() => setActiveIdx(idx)}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => {
                          setQuery(item);
                          setFocused(false);
                        }}
                        className={`relative flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                          isHighlighted
                            ? ''
                            : previewDark
                            ? 'text-slate-200'
                            : 'text-slate-700'
                        }`}
                      >
                        {isHighlighted && (
                          <motion.span
                            layoutId="search-suggestion-highlight"
                            transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                            className={`pointer-events-none absolute inset-0 rounded-lg ${highlightBg}`}
                          />
                        )}
                        <span className="relative z-10">{item}</span>
                        <motion.span
                          aria-hidden="true"
                          animate={{ x: isHighlighted ? 2 : 0, opacity: isHighlighted ? 0.9 : 0.45 }}
                          transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                          className="relative z-10"
                        >
                          <ArrowRight className="h-3 w-3" />
                        </motion.span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. CraftImageButton (Button paired with crisp image thumbnail, draggable)  */
/* -------------------------------------------------------------------------- */
interface ImageButtonPreviewProps {
  variant: PreviewVariant;
  size: PreviewSize;
  bevel: BevelStyle;
  disabled: boolean;
  previewDark: boolean;
}

export function CraftImageButtonPreview({
  variant,
  size,
  bevel,
  disabled,
  previewDark,
}: ImageButtonPreviewProps) {
  const [pressCount, setPressCount] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  const depthMap: Record<PreviewVariant, string> = {
    primary: 'var(--craft-accent-depth)',
    emerald: 'var(--craft-emerald-depth)',
    amber: 'var(--craft-amber-depth)',
    neutral: '#94A3B8',
  };

  const surfaceCls: Record<PreviewVariant, string> = {
    primary: 'bg-(--craft-accent) text-white hover:bg-(--craft-accent-hover) border-black/15',
    emerald: 'bg-(--craft-emerald) text-white hover:brightness-95 border-black/15',
    amber: 'bg-(--craft-amber) text-slate-950 hover:brightness-95 border-amber-600/20',
    neutral: previewDark
      ? 'bg-slate-800/90 text-slate-100 border-white/15 hover:bg-slate-800'
      : 'bg-white/90 text-slate-900 border-slate-300 hover:bg-white',
  };

  const bevelCls =
    disabled || bevel === 'flat'
      ? ''
      : bevel === 'crisp'
      ? 'shadow-[0_2px_0_var(--btn-depth),0_4px_10px_-3px_rgba(15,23,42,0.2)] hover:-translate-y-[1px] active:translate-y-[2px] active:shadow-none transition-all duration-120'
      : 'craft-btn-tactile';

  const thumbSize = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';
  const padCls = size === 'sm' ? 'p-1.5 pr-3.5' : size === 'lg' ? 'p-2 pr-5' : 'p-1.5 pr-4';

  return (
    <div className="flex flex-col items-center gap-3">
      <DraggableTactileButton
        disabled={disabled}
        onClick={() => setPressCount((c) => c + 1)}
        style={{ '--btn-depth': depthMap[variant] } as React.CSSProperties}
        className={`inline-flex items-center gap-3 rounded-xl border text-left ${padCls} ${surfaceCls[variant]} ${bevelCls} ${
          disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
        }`}
      >
        <div
          className={`shrink-0 overflow-hidden rounded-lg border border-black/15 bg-slate-900 ${thumbSize}`}
        >
          {imgFailed ? (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-sky-500 to-blue-700 text-white">
              <ImageOff className="h-4 w-4" aria-hidden="true" />
            </div>
          ) : (
            <img
              src={CRYSTAL_EMBLEM_IMG}
              alt="Crystal voxel emblem"
              referrerPolicy="no-referrer"
              draggable={false}
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          )}
        </div>
        <div className="min-w-0">
          <div className={size === 'sm' ? 'text-xs font-bold' : size === 'lg' ? 'text-base font-bold' : 'text-sm font-bold'}>
            Launch Crystal World
          </div>
          <div
            className={`font-mono text-[11px] ${
              variant === 'amber'
                ? 'text-slate-900/75'
                : variant === 'neutral'
                ? previewDark
                  ? 'text-slate-400'
                  : 'text-slate-500'
                : 'text-white/80'
            }`}
          >
            Seed #4092 · Next.js Edge
          </div>
        </div>
      </DraggableTactileButton>

      <span className={`font-mono text-xs tabular-nums ${previewDark ? 'text-slate-400' : 'text-slate-500'}`}>
        Launched {pressCount} {pressCount === 1 ? 'time' : 'times'}
      </span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. CraftMediaCard (Image-dominant card with overlaid title & description)  */
/* -------------------------------------------------------------------------- */
interface MediaCardPreviewProps {
  variant: PreviewVariant;
  size: PreviewSize;
  bevel: BevelStyle;
  previewDark: boolean;
}

export function CraftMediaCardPreview({
  variant,
  size,
  bevel,
  previewDark,
}: MediaCardPreviewProps) {
  const [saved, setSaved] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const bevelCls =
    bevel === 'tactile'
      ? previewDark
        ? 'shadow-[0_4px_0_#020617,0_16px_32px_-12px_rgba(2,6,23,0.7)]'
        : 'shadow-[0_4px_0_rgba(148,163,184,0.38),0_16px_32px_-12px_rgba(15,23,42,0.2)]'
      : bevel === 'crisp'
      ? 'shadow-[0_2px_0_rgba(148,163,184,0.3)]'
      : '';

  const accentText =
    variant === 'emerald'
      ? 'text-emerald-300'
      : variant === 'amber'
      ? 'text-amber-300'
      : 'text-sky-300';

  const maxW = size === 'sm' ? 'max-w-[270px]' : size === 'lg' ? 'max-w-[380px]' : 'max-w-[330px]';

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative w-full ${maxW} aspect-[4/3] overflow-hidden rounded-2xl border border-white/25 bg-slate-900 ${bevelCls}`}
    >
      {imgFailed ? (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-sky-800 via-blue-900 to-slate-950 p-6 text-white">
          <ImageOff className="h-8 w-8 opacity-60" aria-hidden="true" />
        </div>
      ) : (
        <img
          src={MEDIA_SANCTUARY_IMG}
          alt="Sunlit floating voxel sanctuary island"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      )}

      {/* Measured contrast gradient scrim for >= 4.5:1 legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-950/40 to-transparent"
      />

      {/* Top right interactive bookmark action */}
      <button
        type="button"
        aria-label={saved ? 'Remove bookmark' : 'Bookmark Sky Sanctuary Kit'}
        onClick={() => setSaved((s) => !s)}
        className={`absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-lg border backdrop-blur-md transition-colors cursor-pointer ${
          saved
            ? 'border-amber-300/70 bg-amber-400 text-slate-950'
            : 'border-white/25 bg-slate-950/50 text-white hover:bg-slate-950/75'
        }`}
      >
        <Bookmark className="h-4 w-4" fill={saved ? 'currentColor' : 'none'} />
      </button>

      {/* Overlaid title & description */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5 text-white">
        <div className={`text-[11px] font-mono font-semibold ${accentText}`}>
          16 Blocks · App Router Ready
        </div>
        <h3 className="mt-1 text-base font-bold tracking-tight text-white">
          Sky Sanctuary Kit
        </h3>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-200/90">
          Modular floating terraces with luminous cyan channels and warm lantern lighting.
        </p>
      </div>
    </motion.article>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. CraftArticleCard (Content-first card paired with supporting thumbnail)  */
/* -------------------------------------------------------------------------- */
interface ArticleCardPreviewProps {
  variant: PreviewVariant;
  size: PreviewSize;
  bevel: BevelStyle;
  previewDark: boolean;
  surfaceCardClass: string;
  mutedTextClass: string;
}

export function CraftArticleCardPreview({
  variant,
  size,
  bevel,
  previewDark,
  surfaceCardClass,
  mutedTextClass,
}: ArticleCardPreviewProps) {
  const [openedCount, setOpenedCount] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  const bevelCls =
    bevel === 'tactile'
      ? previewDark
        ? 'shadow-[0_4px_0_#020617]'
        : 'shadow-[0_4px_0_rgba(148,163,184,0.34)]'
      : bevel === 'crisp'
      ? 'shadow-[0_2px_0_rgba(148,163,184,0.22)]'
      : '';

  const btnBg =
    variant === 'emerald'
      ? 'bg-emerald-600 text-white'
      : variant === 'amber'
      ? 'bg-amber-400 text-slate-950'
      : variant === 'neutral'
      ? 'bg-slate-800 text-white'
      : 'bg-(--craft-accent) text-white';

  const btnDepth =
    variant === 'emerald'
      ? '#15803D'
      : variant === 'amber'
      ? '#B45309'
      : variant === 'neutral'
      ? '#0F172A'
      : 'var(--craft-accent-depth)';

  const maxW = size === 'sm' ? 'max-w-sm' : size === 'lg' ? 'max-w-lg' : 'max-w-md';

  return (
    <article
      className={`w-full ${maxW} rounded-2xl border p-4 sm:p-5 ${surfaceCardClass} ${bevelCls}`}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        {/* Primary editorial copy & structured specs */}
        <div className="min-w-0 flex-1 space-y-2">
          <div className="text-[11px] font-semibold text-blue-600 dark:text-sky-400">
            Design Architecture · Server Safe
          </div>
          <h3 className="text-base font-bold tracking-tight">
            Frosted Oak Studio System
          </h3>
          <p className={`text-xs leading-relaxed ${mutedTextClass}`}>
            Tokenized spacing, crisp tabular specs, and clean Liquid Glass containers crafted for Next.js documentation and product cards.
          </p>
        </div>

        {/* Supporting inset thumbnail (not full-bleed dominant) */}
        <div
          className={`aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl border sm:w-32 ${
            previewDark ? 'border-white/15 bg-slate-800' : 'border-slate-200/80 bg-slate-100'
          }`}
        >
          {imgFailed ? (
            <div className="flex h-full w-full items-center justify-center text-slate-400">
              <ImageOff className="h-5 w-5" aria-hidden="true" />
            </div>
          ) : (
            <img
              src={STUDIO_PREVIEW_IMG}
              alt="Frosted oak studio architectural preview"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          )}
        </div>
      </div>

      <div
        className={`mt-4 flex items-center justify-between gap-3 border-t pt-3.5 ${
          previewDark ? 'border-white/10' : 'border-slate-200/70'
        }`}
      >
        <div className={`flex items-center gap-2 font-mono text-[11px] tabular-nums ${mutedTextClass}`}>
          <span>14 Primitives</span>
          <span aria-hidden="true">·</span>
          <span>0 kB Client JS</span>
        </div>

        <button
          type="button"
          onClick={() => setOpenedCount((c) => c + 1)}
          style={{ '--btn-depth': btnDepth } as React.CSSProperties}
          className={`craft-btn-tactile rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer ${btnBg}`}
        >
          {openedCount > 0 ? `Spec Opened (${openedCount})` : 'Explore Spec'}
        </button>
      </div>
    </article>
  );
}
