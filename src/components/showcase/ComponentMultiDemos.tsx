import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Info, Layers, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import type { ComponentConfig } from '../../utils/componentCatalog';
import { CraftSwitchControl } from './CraftSwitchControl';
import { CraftBadgePreview, CraftPopoverPreview, CraftToastStackPreview } from './OverlaysAndBadgesWidgets';

interface ComponentMultiDemosProps {
  componentId: string;
  config: ComponentConfig;
  isDark?: boolean;
}

export function ComponentMultiDemos({ componentId, config, isDark = false }: ComponentMultiDemosProps) {
  const [sw1, setSw1] = useState(true);
  const [sw2, setSw2] = useState(false);
  const [sw3, setSw3] = useState(true);
  const [quickFilter, setQuickFilter] = useState('');

  const cardSurface =
    'allay-glass rounded-xl border border-white/75 p-5 dark:border-white/12';

  switch (componentId) {
    case 'craft-button':
      return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className={cardSurface}>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">All Semantic Variants</h4>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Primary, emerald, amber, and neutral buttons with uniform tactile bevel depth.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                style={{ '--btn-depth': 'var(--craft-accent-depth)' } as React.CSSProperties}
                className="craft-btn-tactile rounded-lg bg-(--craft-accent) px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Primary
              </button>
              <button
                type="button"
                style={{ '--btn-depth': 'var(--craft-emerald-depth)' } as React.CSSProperties}
                className="craft-btn-tactile rounded-lg bg-(--craft-emerald) px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Emerald
              </button>
              <button
                type="button"
                style={{ '--btn-depth': 'var(--craft-amber-depth)' } as React.CSSProperties}
                className="craft-btn-tactile rounded-lg bg-(--craft-amber) px-4 py-2 text-xs font-semibold text-slate-950 cursor-pointer"
              >
                Amber
              </button>
              <button
                type="button"
                style={{ '--btn-depth': '#94A3B8' } as React.CSSProperties}
                className="craft-btn-tactile rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                Neutral
              </button>
            </div>
          </div>

          <div className={cardSurface}>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">Size Scale & Disabled</h4>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Compact, default, large, and flat-disabled button geometry.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                style={{ '--btn-depth': 'var(--craft-accent-depth)' } as React.CSSProperties}
                className="craft-btn-tactile rounded-lg bg-(--craft-accent) px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
              >
                Small
              </button>
              <button
                type="button"
                style={{ '--btn-depth': 'var(--craft-accent-depth)' } as React.CSSProperties}
                className="craft-btn-tactile rounded-lg bg-(--craft-accent) px-4.5 py-2 text-sm font-semibold text-white cursor-pointer"
              >
                Medium
              </button>
              <button
                type="button"
                style={{ '--btn-depth': 'var(--craft-accent-depth)' } as React.CSSProperties}
                className="craft-btn-tactile rounded-lg bg-(--craft-accent) px-5 py-2.5 text-base font-semibold text-white cursor-pointer"
              >
                Large
              </button>
              <button
                type="button"
                disabled
                className="rounded-lg bg-(--craft-accent) px-4 py-2 text-xs font-semibold text-white opacity-50 cursor-not-allowed"
              >
                Disabled
              </button>
            </div>
          </div>
        </div>
      );

    case 'craft-switch':
      return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className={cardSurface}>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">Settings List Group</h4>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Click or drag any switch horizontally—track color interpolates smoothly.
            </p>
            <div className="mt-4 divide-y divide-slate-200/70 dark:divide-white/10">
              <div className="flex items-center justify-between py-2.5">
                <div>
                  <div className="text-xs font-semibold text-slate-800 dark:text-slate-100">Edge Caching</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">Serve static pages globally</div>
                </div>
                <CraftSwitchControl checked={sw1} onCheckedChange={setSw1} ariaLabel="Toggle Edge Caching" variant="emerald" size="md" />
              </div>
              <div className="flex items-center justify-between py-2.5">
                <div>
                  <div className="text-xs font-semibold text-slate-800 dark:text-slate-100">Strict CSP Headers</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">Enforce nonce scripts</div>
                </div>
                <CraftSwitchControl checked={sw2} onCheckedChange={setSw2} ariaLabel="Toggle Strict CSP" variant="primary" size="md" />
              </div>
              <div className="flex items-center justify-between pt-2.5">
                <div>
                  <div className="text-xs font-semibold text-slate-800 dark:text-slate-100">Preview Comments</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">Team review annotations</div>
                </div>
                <CraftSwitchControl checked={sw3} onCheckedChange={setSw3} ariaLabel="Toggle Preview Comments" variant="amber" size="md" />
              </div>
            </div>
          </div>

          <div className={cardSurface}>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">Size & Disabled Matrix</h4>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Clean thumb proportions across sm, md, lg, and non-interactive states.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-5">
              <div className="flex flex-col items-center gap-1.5">
                <CraftSwitchControl checked={sw1} onCheckedChange={setSw1} ariaLabel="Small switch demo" variant={config.variant} size="sm" />
                <span className="font-mono text-[11px] text-slate-500">sm</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <CraftSwitchControl checked={sw1} onCheckedChange={setSw1} ariaLabel="Medium switch demo" variant={config.variant} size="md" />
                <span className="font-mono text-[11px] text-slate-500">md</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <CraftSwitchControl checked={sw1} onCheckedChange={setSw1} ariaLabel="Large switch demo" variant={config.variant} size="lg" />
                <span className="font-mono text-[11px] text-slate-500">lg</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <CraftSwitchControl checked={true} onCheckedChange={() => {}} ariaLabel="Disabled switch demo" disabled variant={config.variant} size="md" />
                <span className="font-mono text-[11px] text-slate-500">disabled</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'craft-search':
      return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className={cardSurface}>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">Inline Filter Bar</h4>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Instant client-side filtering with smooth spring state transitions.
            </p>
            <div className="mt-3 space-y-2.5">
              <div className="flex items-center gap-2 rounded-lg border border-slate-200/90 bg-white/85 px-3 py-2 dark:border-white/15 dark:bg-slate-950/75">
                <input
                  type="text"
                  value={quickFilter}
                  onChange={(e) => setQuickFilter(e.target.value)}
                  placeholder="Filter routes (e.g. api, page)..."
                  aria-label="Filter sample routes"
                  className="w-full bg-transparent text-xs focus:outline-none"
                />
                {quickFilter && (
                  <button
                    type="button"
                    onClick={() => setQuickFilter('')}
                    className="text-[11px] font-semibold text-blue-600 hover:underline dark:text-sky-400 cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
              <div className="space-y-1 text-xs font-mono">
                {['/app/page.tsx', '/app/api/tokens/route.ts', '/app/docs/layout.tsx']
                  .filter((r) => !quickFilter || r.toLowerCase().includes(quickFilter.toLowerCase()))
                  .map((route) => (
                    <motion.div
                      key={route}
                      layout
                      className="flex items-center justify-between rounded-md bg-slate-100/80 px-2.5 py-1.5 text-slate-700 dark:bg-slate-800/70 dark:text-slate-200"
                    >
                      <span>{route}</span>
                      <ArrowRight className="h-3 w-3 opacity-50" aria-hidden="true" />
                    </motion.div>
                  ))}
              </div>
            </div>
          </div>

          <div className={cardSurface}>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">Keyboard Navigation Tips</h4>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Built-in combobox ergonomics ready for App Router docs and command bars.
            </p>
            <ul className="mt-3 space-y-2 text-xs text-slate-600 dark:text-slate-300">
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                <span>ArrowDown / ArrowUp glides highlight across matching rows</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                <span>Clear action morphs smoothly without layout shift</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                <span>Escape dismisses suggestion panel cleanly</span>
              </li>
            </ul>
          </div>
        </div>
      );

    case 'craft-badge':
      return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <CraftBadgePreview
            variant="emerald"
            size="md"
            bevel={config.bevel}
            previewDark={isDark}
            surfaceCardClass={cardSurface}
            mutedTextClass="text-slate-500 dark:text-slate-400"
          />
          <CraftBadgePreview
            variant="amber"
            size="sm"
            bevel="crisp"
            previewDark={isDark}
            surfaceCardClass={cardSurface}
            mutedTextClass="text-slate-500 dark:text-slate-400"
          />
        </div>
      );

    case 'craft-popover':
      return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className={cardSurface}>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">Filter Settings Popover</h4>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Anchored floating Liquid Glass dialog with accessible Escape & outside dismissal.
            </p>
            <CraftPopoverPreview
              variant="primary"
              bevel="tactile"
              previewDark={isDark}
              surfaceCardClass="border-slate-200/90 bg-white/95 text-slate-900 shadow-lg dark:border-white/15 dark:bg-slate-900/95 dark:text-slate-100"
              mutedTextClass="text-slate-500 dark:text-slate-400"
            />
          </div>
          <div className={cardSurface}>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">Composition Pattern</h4>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Pair CraftPopover with CraftSwitch or CraftCheckboxGroup for compact toolbar drawers.
            </p>
            <div className="mt-4 flex items-center gap-3 rounded-lg border border-slate-200/80 bg-slate-50/80 p-3 text-xs text-slate-600 dark:border-white/10 dark:bg-slate-950/60 dark:text-slate-300">
              <SlidersHorizontal className="h-4 w-4 text-blue-600 shrink-0" aria-hidden="true" />
              <span>Triggers update aria-expanded and return focus to trigger button on Escape.</span>
            </div>
          </div>
        </div>
      );

    case 'craft-toast':
      return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className={cardSurface}>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">Live Notification Queue</h4>
            <p className="mt-1 mb-3 text-xs text-slate-500 dark:text-slate-400">
              Stack up to three semantic alerts inside an aria-live polite region.
            </p>
            <CraftToastStackPreview
              variant={config.variant}
              previewDark={isDark}
              surfaceCardClass={cardSurface}
              mutedTextClass="text-slate-500 dark:text-slate-400"
            />
          </div>
          <div className={cardSurface}>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">Accessibility & Motion</h4>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Engineered for non-blocking Next.js Server Action feedback.
            </p>
            <ul className="mt-4 space-y-2 text-xs text-slate-600 dark:text-slate-300">
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                <span>Polite aria-live region avoids interrupting active input</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                <span>Spring layout transitions prevent sudden list snaps</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                <span>High-contrast status icons pair shape with hue</span>
              </li>
            </ul>
          </div>
        </div>
      );

    default:
      return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className={cardSurface}>
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
              <Layers className="h-4 w-4 text-(--craft-accent)" aria-hidden="true" />
              <span>Responsive Token Adaptation</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Automatically adapts to your active theme variables (--craft-accent, --craft-bevel, --craft-radius) and switches seamlessly between Light and Dark Liquid Glass surfaces.
            </p>
          </div>
          <div className={cardSurface}>
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
              <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              <span>Production Checklist</span>
            </div>
            <div className="mt-2 flex items-start gap-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
              <span>Supports prefers-reduced-motion, tabular numeric alignment, and full keyboard focus visibility out of the box.</span>
            </div>
          </div>
        </div>
      );
  }
}
