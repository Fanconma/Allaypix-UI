import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Copy, Layers } from 'lucide-react';
import {
  CATEGORY_TILES,
  COMBINED_SHOWCASES,
  COMPONENT_CATALOG,
  type ComponentCategory,
  type ThemePreset,
} from '../utils/componentCatalog';
import { CategoryVoxelGraphic, HeroVoxelCluster } from './VoxelIcons';
import { ThemeCustomizerBar } from './ThemeCustomizerBar';

interface DocsOverviewPageProps {
  focusTokens?: boolean;
  activePreset: ThemePreset;
  onApplyPreset: (preset: ThemePreset) => void;
  onSelectCategoryFirst: (category: Exclude<ComponentCategory, 'all'>) => void;
  onSelectComponent: (componentId: string) => void;
  onSelectShowcase: (showcaseId: string) => void;
}

export function DocsOverviewPage({
  focusTokens = false,
  activePreset,
  onApplyPreset,
  onSelectCategoryFirst,
  onSelectComponent,
  onSelectShowcase,
}: DocsOverviewPageProps) {
  const [copiedCli, setCopiedCli] = useState(false);
  const cliCommand = 'npx allaypix-ui@latest init --nextjs';

  const handleCopyCli = async () => {
    try {
      await navigator.clipboard.writeText(cliCommand);
    } catch {
      // Visual confirmation still triggers
    }
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 1800);
  };

  if (focusTokens) {
    return (
      <div className="space-y-6">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>Documentation</span>
            <span aria-hidden="true">·</span>
            <span>Tailwind CSS v4</span>
          </div>
          <h1 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Theme Tokens & Voxel Bevel Scale
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Customize semantic accent colors, 3D bottom ledge depth, and Liquid Glass surfaces. Export your exact CSS variables directly into Next.js <code className="font-mono text-xs">app/globals.css</code>.
          </p>
        </div>

        <ThemeCustomizerBar activePreset={activePreset} onApplyPreset={onApplyPreset} />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Golden Amber Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="craft-notch-frame relative overflow-hidden rounded-2xl border border-amber-300/90 bg-gradient-to-r from-[#FDE68A] via-[#FCD34D] to-[#FBBF24] px-6 py-6 sm:px-8 dark:border-amber-500/40 dark:from-amber-950 dark:via-amber-900/90 dark:to-yellow-900/80"
      >
        <div className="craft-pixel-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <div className="text-xs font-bold text-amber-950/75 dark:text-amber-200/80">
              AllayPix-UI · Next.js App Router + Tailwind CSS v4
            </div>
            <h1 className="mt-1.5 text-[clamp(1.5rem,2.5vw,2.1rem)] font-extrabold leading-tight tracking-tight text-slate-900 dark:text-amber-50">
              Clean Next.js UI primitives with subtle voxel craft
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-800/90 dark:text-amber-100/85">
              {COMPONENT_CATALOG.length} accessible components and {COMBINED_SHOWCASES.length} full multi-component showcases crafted with Liquid Glass translucency and spring physics.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <div className="flex max-w-full items-center gap-2 overflow-x-auto rounded-lg border border-white/75 bg-white/85 px-3 py-2 font-mono text-xs text-slate-800 backdrop-blur-xl shadow-[0_2px_0_rgba(217,119,6,0.28)] dark:border-amber-400/25 dark:bg-slate-950/80 dark:text-amber-100">
                <span className="whitespace-nowrap">{cliCommand}</span>
                <button
                  type="button"
                  onClick={handleCopyCli}
                  aria-label="Copy install CLI command"
                  className="ml-1 inline-flex shrink-0 items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-sans font-semibold text-blue-700 hover:bg-blue-50 cursor-pointer dark:text-sky-400 dark:hover:bg-slate-800"
                >
                  {copiedCli ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <button
                type="button"
                onClick={() => onSelectComponent('craft-button')}
                style={{ '--btn-depth': 'var(--craft-accent-depth)' } as React.CSSProperties}
                className="craft-btn-tactile inline-flex items-center gap-1.5 rounded-lg bg-(--craft-accent) px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                <span>Browse Components</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="hidden sm:flex items-center justify-end">
            <HeroVoxelCluster />
          </div>
        </div>
      </motion.div>

      {/* Category Jump Grid */}
      <section aria-labelledby="overview-categories-heading" className="space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <h2 id="overview-categories-heading" className="text-lg font-bold text-slate-900 dark:text-white">
            组件分类 · Component Categories
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Select a category to inspect live demos
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {CATEGORY_TILES.map((tile) => (
            <motion.button
              key={tile.id}
              type="button"
              whileHover={{ y: -3 }}
              whileTap={{ y: 1 }}
              onClick={() => onSelectCategoryFirst(tile.id)}
              className={`group flex flex-col justify-between rounded-xl border bg-gradient-to-br p-4 text-left backdrop-blur-md transition-all cursor-pointer border-white/75 hover:border-blue-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_3px_0_rgba(148,163,184,0.24)] dark:border-white/12 dark:hover:border-sky-400 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_3px_0_#020617] ${tile.gradientClass}`}
            >
              <div className="flex items-center justify-between gap-3">
                <CategoryVoxelGraphic category={tile.id} />
                <ArrowRight
                  className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-600 dark:group-hover:text-sky-400"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-3">
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {tile.title}
                </div>
                <div className="text-xs text-slate-600 tabular-nums dark:text-slate-300">
                  {tile.count} components · {tile.subtitle}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Combined Showcases Quick Links */}
      <section aria-labelledby="overview-showcases-heading" className="space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <h2 id="overview-showcases-heading" className="text-lg font-bold text-slate-900 dark:text-white">
            结合展示 · Combined Showcases
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            End-to-end Next.js compositions
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {COMBINED_SHOWCASES.map((sc) => (
            <motion.button
              key={sc.id}
              type="button"
              whileHover={{ y: -2 }}
              onClick={() => onSelectShowcase(sc.id)}
              className="allay-glass group flex flex-col justify-between rounded-xl border border-white/75 p-4 text-left transition-all hover:border-blue-400 cursor-pointer dark:border-white/12 dark:hover:border-sky-400"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                    <span>{sc.category}</span>
                  </span>
                  <span>{sc.componentsUsed.length} primitives</span>
                </div>
                <h3 className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                  {sc.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {sc.subtitle}
                </p>
              </div>
              <div className="mt-3 flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-sky-400">
                <span>Open live composition</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Theme Builder Strip */}
      <ThemeCustomizerBar activePreset={activePreset} onApplyPreset={onApplyPreset} />
    </div>
  );
}
