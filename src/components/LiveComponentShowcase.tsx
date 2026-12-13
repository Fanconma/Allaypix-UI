import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpDown,
  Box,
  Check,
  ChevronLeft,
  ChevronRight,
  FileCode2,
  Layers,
  Search,
  Sparkles,
  Terminal,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react';
import type { BevelStyle, ComponentConfig, PreviewSize, PreviewVariant } from '../utils/componentCatalog';
import { CraftSelectMenu } from './CraftSelectMenu';
import { DraggableSegmentedBar, DraggableTactileButton } from './showcase/DraggablePrimitives';
import { DropletInputPreview } from './showcase/DropletInputPreview';
import {
  AvatarStackPreview,
  CommandPalettePreview,
  FluidMeterPreview,
  SmoothTabsPreview,
} from './showcase/FluidMotionWidgets';
import {
  CraftArticleCardPreview,
  CraftImageButtonPreview,
  CraftMediaCardPreview,
  CraftSearchBarPreview,
} from './showcase/MediaShowcaseWidgets';
import { CraftSwitchControl } from './showcase/CraftSwitchControl';
import {
  CraftBadgePreview,
  CraftPopoverPreview,
  CraftToastStackPreview,
} from './showcase/OverlaysAndBadgesWidgets';

interface LivePreviewProps {
  componentId: string;
  config: ComponentConfig;
  previewDark: boolean;
}

function getVariantButtonStyles(variant: PreviewVariant, bevel: BevelStyle, disabled: boolean) {
  const depthMap: Record<PreviewVariant, string> = {
    primary: 'var(--craft-accent-depth)',
    emerald: 'var(--craft-emerald-depth)',
    amber: 'var(--craft-amber-depth)',
    neutral: '#94A3B8',
  };

  const bgMap: Record<PreviewVariant, string> = {
    primary: 'bg-(--craft-accent) text-white hover:bg-(--craft-accent-hover) border border-black/10',
    emerald: 'bg-(--craft-emerald) text-white hover:brightness-95 border border-black/10',
    amber: 'bg-(--craft-amber) text-slate-950 hover:brightness-95 border border-amber-600/20',
    neutral: 'bg-white/90 text-slate-800 border border-slate-300 backdrop-blur-md hover:bg-white dark:bg-slate-800/90 dark:text-slate-100 dark:border-slate-700',
  };

  const bevelClass =
    disabled || bevel === 'flat'
      ? ''
      : bevel === 'crisp'
      ? 'shadow-[0_2px_0_var(--btn-depth),0_4px_10px_-3px_rgba(15,23,42,0.2)] hover:-translate-y-[1px] active:translate-y-[2px] active:shadow-[inset_0_1.5px_3px_rgba(0,0,0,0.16)] transition-all duration-120'
      : 'craft-btn-tactile';

  return {
    className: `${bgMap[variant]} ${bevelClass} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`,
    style: { '--btn-depth': depthMap[variant] } as React.CSSProperties,
  };
}

function getSizeClasses(size: PreviewSize) {
  switch (size) {
    case 'sm':
      return 'px-3.5 py-1.5 text-xs';
    case 'lg':
      return 'px-6 py-3 text-base';
    case 'md':
    default:
      return 'px-4.5 py-2 text-sm';
  }
}

export function LiveComponentPreview({ componentId, config, previewDark }: LivePreviewProps) {
  const [clickCount, setClickCount] = useState(0);
  const [activeGroup, setActiveGroup] = useState('preview');
  const [inputValue, setInputValue] = useState('next-craft-app');
  const [switchChecked, setSwitchChecked] = useState(true);
  const [selectValue, setSelectValue] = useState('iad1');
  const [activeTab, setActiveTab] = useState('overview');
  const [activeSlot, setActiveSlot] = useState(0);
  const [commandQuery, setCommandQuery] = useState('');
  const [executedCommand, setExecutedCommand] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogStatus, setDialogStatus] = useState('');
  const dialogTriggerRef = useRef<HTMLButtonElement>(null);
  const [meterValue, setMeterValue] = useState(72);
  const [sortAsc, setSortAsc] = useState(true);
  const [openAccordion, setOpenAccordion] = useState<string>('rsc');

  // State for practical components
  const [checkedIds, setCheckedIds] = useState<string[]>(['rsc', 'edge']);
  const [queuedFiles, setQueuedFiles] = useState<Array<{ id: string; name: string; size: string }>>([
    { id: '1', name: 'globals.css', size: '4.2 kB' },
    { id: '2', name: 'craft-theme.json', size: '1.8 kB' },
  ]);
  const [currentPage, setCurrentPage] = useState(2);
  const [tooltipVisible, setTooltipVisible] = useState(true);
  const [skeletonMode, setSkeletonMode] = useState<'card' | 'table'>('card');
  const [activeMemberId, setActiveMemberId] = useState('1');

  useEffect(() => {
    if (!dialogOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDialogOpen(false);
        dialogTriggerRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [dialogOpen]);

  const btnStyle = getVariantButtonStyles(config.variant, config.bevel, config.disabled);
  const sizeCls = getSizeClasses(config.size);

  const surfaceCardClass = previewDark
    ? 'border-white/12 bg-slate-900/72 text-slate-100 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_3px_0_#020617,0_14px_28px_-10px_rgba(2,6,23,0.6)]'
    : 'border-white/75 bg-white/78 text-slate-900 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_3px_0_rgba(148,163,184,0.3),0_14px_28px_-12px_rgba(15,23,42,0.14)]';

  const mutedTextClass = previewDark ? 'text-slate-400' : 'text-slate-500';

  switch (componentId) {
    case 'craft-button':
      return (
        <div className="flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <DraggableTactileButton
              disabled={config.disabled}
              onClick={() => setClickCount((c) => c + 1)}
              style={btnStyle.style}
              className={`relative inline-flex items-center justify-center rounded-lg font-semibold whitespace-nowrap ${sizeCls} ${btnStyle.className}`}
            >
              <span>Deploy Next.js App</span>
            </DraggableTactileButton>
            <button
              type="button"
              disabled={config.disabled}
              onClick={() => setClickCount(0)}
              style={{ '--btn-depth': previewDark ? '#1E293B' : '#CBD5E1' } as React.CSSProperties}
              className={`inline-flex items-center justify-center rounded-lg border font-semibold whitespace-nowrap backdrop-blur-md ${sizeCls} ${
                previewDark
                  ? 'border-white/15 bg-slate-800/80 text-slate-200 hover:bg-slate-800'
                  : 'border-slate-300/90 bg-white/85 text-slate-700 hover:bg-white'
              } ${
                config.disabled
                  ? 'opacity-50 cursor-not-allowed'
                  : config.bevel === 'flat'
                  ? 'cursor-pointer'
                  : 'craft-btn-tactile cursor-pointer'
              }`}
            >
              <span>Reset</span>
            </button>
          </div>
          <motion.p
            key={clickCount}
            initial={{ scale: 0.94, opacity: 0.6 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.16 }}
            className={`text-xs font-mono tabular-nums ${mutedTextClass}`}
          >
            Triggered {clickCount} {clickCount === 1 ? 'time' : 'times'}
          </motion.p>
        </div>
      );

    case 'voxel-icon-button': {
      const actions = [
        { id: 'preview', label: 'Preview' },
        { id: 'inspect', label: 'Inspect' },
        { id: 'export', label: 'Export' },
      ];
      const pillBg =
        config.variant === 'emerald'
          ? 'bg-emerald-600 shadow-[0_2px_0_#15803D]'
          : config.variant === 'amber'
          ? 'bg-amber-400 shadow-[0_2px_0_#B45309]'
          : config.variant === 'neutral'
          ? 'bg-slate-800 shadow-[0_2px_0_#020617]'
          : 'bg-(--craft-accent) shadow-[0_2px_0_var(--craft-accent-depth)]';

      return (
        <div className="flex flex-col items-center gap-3">
          <DraggableSegmentedBar
            ariaLabel="Action modes"
            items={actions}
            activeId={activeGroup}
            onChange={setActiveGroup}
            disabled={config.disabled}
            pillClassName={pillBg}
            containerClassName={`w-72 rounded-xl border backdrop-blur-xl ${
              config.bevel === 'tactile'
                ? previewDark
                  ? 'shadow-[0_3px_0_#020617]'
                  : 'shadow-[0_3px_0_#CBD5E1]'
                : config.bevel === 'crisp'
                ? 'shadow-[0_2px_0_#E2E8F0]'
                : ''
            } ${previewDark ? 'border-white/12 bg-slate-900/75' : 'border-white/80 bg-white/75'}`}
            buttonClassName={(_, isHighlighted) =>
              `${sizeCls} ${
                isHighlighted
                  ? config.variant === 'amber'
                    ? 'text-slate-950'
                    : 'text-white'
                  : previewDark
                  ? 'text-slate-300 hover:text-white'
                  : 'text-slate-700 hover:text-slate-900'
              }`
            }
          />
          <span className={`font-mono text-xs ${mutedTextClass}`}>
            Active mode: {activeGroup} · Click or drag bar
          </span>
        </div>
      );
    }

    case 'craft-input':
      return (
        <DropletInputPreview
          value={inputValue}
          onChange={setInputValue}
          variant={config.variant}
          size={config.size}
          disabled={config.disabled}
          previewDark={previewDark}
          surfaceCardClass={surfaceCardClass}
          mutedTextClass={mutedTextClass}
        />
      );

    case 'craft-switch':
      return (
        <div className="flex flex-col items-center gap-3 w-full max-w-sm">
          <div className={`relative flex items-center justify-between gap-6 rounded-xl border px-5 py-4 w-full ${surfaceCardClass}`}>
            <div>
              <div className="text-sm font-bold">Edge ISR Caching</div>
              <div className={`text-xs ${mutedTextClass}`}>
                {switchChecked ? 'Active · 35 regions' : 'Standby · Dynamic SSR'}
              </div>
            </div>
            <CraftSwitchControl
              checked={switchChecked}
              onCheckedChange={setSwitchChecked}
              ariaLabel="Enable Edge ISR Caching"
              variant={config.variant}
              size={config.size}
              bevel={config.bevel}
              disabled={config.disabled}
              previewDark={previewDark}
            />
          </div>
          <span className={`font-mono text-xs ${mutedTextClass}`}>
            State: {switchChecked ? 'Enabled' : 'Disabled'} · Click or drag switch
          </span>
        </div>
      );

    case 'craft-select':
      return (
        <div className={`w-full max-w-xs rounded-xl border p-4 space-y-2 ${surfaceCardClass}`}>
          <label
            htmlFor="preview-region-select"
            className={`block text-xs font-bold ${previewDark ? 'text-slate-200' : 'text-slate-800'}`}
          >
            Deployment Region
          </label>
          <CraftSelectMenu
            id="preview-region-select"
            ariaLabel="Deployment Region"
            value={selectValue}
            onChange={setSelectValue}
            disabled={config.disabled}
            size={config.size}
            bevel={config.bevel}
            forceDark={previewDark}
            options={[
              { value: 'iad1', label: 'Washington, D.C.', hint: 'iad1' },
              { value: 'hnd1', label: 'Tokyo, Japan', hint: 'hnd1' },
              { value: 'fra1', label: 'Frankfurt, Germany', hint: 'fra1' },
              { value: 'sin1', label: 'Singapore', hint: 'sin1' },
            ]}
          />
          <p className={`font-mono text-[11px] ${mutedTextClass}`}>Selected edge node: {selectValue}</p>
        </div>
      );

    case 'craft-tabs':
      return (
        <SmoothTabsPreview
          activeTab={activeTab}
          onChangeTab={setActiveTab}
          variant={config.variant}
          previewDark={previewDark}
          surfaceCardClass={surfaceCardClass}
          mutedTextClass={mutedTextClass}
        />
      );

    case 'voxel-hotbar': {
      const slots = [
        { label: 'Blocks', icon: Box, count: 64 },
        { label: 'Layers', icon: Layers, count: 16 },
        { label: 'Tokens', icon: Sparkles, count: 12 },
        { label: 'Console', icon: Terminal, count: 4 },
        { label: 'Search', icon: Search, count: 1 },
      ];
      return (
        <div className="flex flex-col items-center gap-3">
          <div
            className={`inline-flex items-center gap-1.5 rounded-xl border p-1.5 backdrop-blur-xl ${
              config.bevel === 'tactile'
                ? previewDark
                  ? 'shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_4px_0_#020617,0_12px_24px_-8px_rgba(2,6,23,0.6)]'
                  : 'shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_4px_0_#CBD5E1,0_12px_24px_-8px_rgba(15,23,42,0.14)]'
                : ''
            } ${previewDark ? 'border-white/12 bg-slate-900/80' : 'border-white/80 bg-white/80'}`}
          >
            {slots.map((slot, idx) => {
              const Icon = slot.icon;
              const isSelected = activeSlot === idx;
              return (
                <button
                  key={slot.label}
                  type="button"
                  onClick={() => setActiveSlot(idx)}
                  aria-label={`Slot ${idx + 1}: ${slot.label}`}
                  className={`relative flex flex-col items-center justify-center rounded-lg border transition-all cursor-pointer ${
                    config.size === 'sm' ? 'h-12 w-12' : config.size === 'lg' ? 'h-15 w-15' : 'h-13 w-13'
                  } ${
                    isSelected
                      ? config.variant === 'emerald'
                        ? 'bg-emerald-50/90 text-emerald-700 border-transparent dark:bg-emerald-950/90 dark:text-emerald-300'
                        : config.variant === 'amber'
                        ? 'bg-amber-50/90 text-amber-800 border-transparent dark:bg-amber-950/90 dark:text-amber-300'
                        : 'bg-blue-50/90 text-blue-700 border-transparent dark:bg-blue-950/90 dark:text-sky-300'
                      : previewDark
                      ? 'border-white/10 bg-slate-800/75 text-slate-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] hover:border-slate-500'
                      : 'border-slate-200/90 bg-slate-50/85 text-slate-600 shadow-[inset_0_2px_4px_rgba(15,23,42,0.05)] hover:border-slate-300'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="hotbar-active-frame"
                      transition={{ type: 'spring', stiffness: 480, damping: 30 }}
                      className={`pointer-events-none absolute inset-0 rounded-lg border-2 shadow-[0_2px_0_rgba(37,99,235,0.28)] ${
                        config.variant === 'emerald'
                          ? 'border-emerald-500'
                          : config.variant === 'amber'
                          ? 'border-amber-500'
                          : 'border-blue-600'
                      }`}
                    />
                  )}
                  <span className="absolute top-1 left-1.5 font-mono text-[9px] opacity-60 tabular-nums">
                    {idx + 1}
                  </span>
                  <motion.div animate={isSelected ? { scale: 1.12, y: -1 } : { scale: 1, y: 0 }}>
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </motion.div>
                  <span className="absolute right-1.5 bottom-0.5 font-mono text-[9px] font-bold opacity-75 tabular-nums">
                    {slot.count}
                  </span>
                </button>
              );
            })}
          </div>
          <p className={`text-xs ${mutedTextClass}`}>
            Equipped slot {activeSlot + 1}: <span className="font-semibold">{slots[activeSlot].label}</span>
          </p>
        </div>
      );
    }

    case 'craft-command':
      return (
        <CommandPalettePreview
          query={commandQuery}
          onQueryChange={setCommandQuery}
          executedCommand={executedCommand}
          onExecute={setExecutedCommand}
          variant={config.variant}
          previewDark={previewDark}
          surfaceCardClass={surfaceCardClass}
          mutedTextClass={mutedTextClass}
        />
      );

    case 'craft-popover':
      return (
        <CraftPopoverPreview
          variant={config.variant}
          bevel={config.bevel}
          previewDark={previewDark}
          surfaceCardClass={surfaceCardClass}
          mutedTextClass={mutedTextClass}
        />
      );

    case 'craft-badge':
      return (
        <CraftBadgePreview
          variant={config.variant}
          size={config.size}
          bevel={config.bevel}
          previewDark={previewDark}
          surfaceCardClass={surfaceCardClass}
          mutedTextClass={mutedTextClass}
        />
      );

    case 'craft-dialog':
      return (
        <div className="flex flex-col items-center gap-3">
          <button
            ref={dialogTriggerRef}
            type="button"
            onClick={() => {
              setDialogStatus('');
              setDialogOpen(true);
            }}
            style={btnStyle.style}
            className={`rounded-lg font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${sizeCls} ${btnStyle.className}`}
          >
            Open Release Dialog
          </button>
          {dialogStatus && (
            <p className={`text-xs font-medium ${mutedTextClass}`}>{dialogStatus}</p>
          )}
          <AnimatePresence>
            {dialogOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                role="dialog"
                aria-modal="true"
                aria-labelledby="preview-dialog-title"
                className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 4 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                  className={`relative w-full max-w-md rounded-xl border p-6 shadow-2xl ${surfaceCardClass}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 id="preview-dialog-title" className="text-base font-bold">
                        Publish Next.js Release
                      </h3>
                      <p className={`mt-1 text-sm ${mutedTextClass}`}>
                        Promote build #412 to production edge nodes across all regions?
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label="Close dialog"
                      onClick={() => setDialogOpen(false)}
                      className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-6 flex items-center justify-end gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setDialogStatus('Release cancelled');
                        setDialogOpen(false);
                      }}
                      className={`rounded-lg border px-4 py-2 text-xs font-semibold cursor-pointer ${
                        previewDark ? 'border-slate-700 text-slate-200 hover:bg-slate-800' : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDialogStatus('Release #412 published to production');
                        setDialogOpen(false);
                      }}
                      style={btnStyle.style}
                      className={`rounded-lg px-4 py-2 text-xs font-semibold ${btnStyle.className}`}
                    >
                      Confirm Publish
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      );

    case 'craft-toast':
      return (
        <CraftToastStackPreview
          variant={config.variant}
          previewDark={previewDark}
          surfaceCardClass={surfaceCardClass}
          mutedTextClass={mutedTextClass}
        />
      );

    case 'craft-progress':
      return (
        <FluidMeterPreview
          value={meterValue}
          onChangeValue={setMeterValue}
          variant={config.variant}
          size={config.size}
          previewDark={previewDark}
          surfaceCardClass={surfaceCardClass}
        />
      );

    case 'craft-table': {
      const rows = [
        { route: '/app/page.tsx', type: 'RSC', sizeKb: 12.4, status: 'Cached' },
        { route: '/app/dashboard/page.tsx', type: 'Dynamic', sizeKb: 18.9, status: 'Active' },
        { route: '/api/tokens/route.ts', type: 'Edge', sizeKb: 4.1, status: 'Cached' },
      ].sort((a, b) => (sortAsc ? a.sizeKb - b.sizeKb : b.sizeKb - a.sizeKb));

      return (
        <div className={`w-full max-w-lg overflow-hidden rounded-xl border ${surfaceCardClass}`}>
          <table className="w-full text-left text-xs">
            <thead className={previewDark ? 'bg-slate-800/60 text-slate-300' : 'bg-slate-50/80 text-slate-600'}>
              <tr>
                <th scope="col" className="px-4 py-2.5 font-semibold">Route</th>
                <th scope="col" className="px-3 py-2.5 font-semibold">Mode</th>
                <th
                  scope="col"
                  aria-sort={sortAsc ? 'ascending' : 'descending'}
                  className="px-3 py-2.5 font-semibold text-right"
                >
                  <button
                    type="button"
                    onClick={() => setSortAsc((s) => !s)}
                    className="inline-flex items-center gap-1 font-semibold hover:text-blue-600 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded"
                  >
                    <span>Size</span>
                    <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                  </button>
                </th>
                <th scope="col" className="px-4 py-2.5 font-semibold text-right">State</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800">
              {rows.map((row) => (
                <tr key={row.route} className={previewDark ? 'hover:bg-white/5' : 'hover:bg-blue-50/40'}>
                  <td className="px-4 py-2.5 font-mono font-medium">{row.route}</td>
                  <td className={`px-3 py-2.5 ${mutedTextClass}`}>{row.type}</td>
                  <td className="px-3 py-2.5 text-right font-mono tabular-nums">{row.sizeKb.toFixed(1)} kB</td>
                  <td className="px-4 py-2.5 text-right font-semibold text-emerald-600 dark:text-emerald-400">
                    <span>{row.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    case 'craft-stat-strip':
      return (
        <motion.div
          whileHover={{ y: -2 }}
          className={`relative w-full max-w-xs rounded-xl border p-5 ${surfaceCardClass}`}
        >
          <div className={`text-xs font-medium ${mutedTextClass}`}>Monthly Edge Requests</div>
          <div className="mt-2 flex items-baseline justify-between gap-2">
            <span className="text-2xl font-extrabold tracking-tight tabular-nums">248,920</span>
            <span className="font-mono text-xs font-bold text-emerald-600 tabular-nums dark:text-emerald-400">
              +14.2%
            </span>
          </div>
          <div className={`mt-3 border-t pt-2.5 text-xs ${previewDark ? 'border-white/10' : 'border-slate-200/70'} ${mutedTextClass}`}>
            Server Component · Zero client JS
          </div>
        </motion.div>
      );

    case 'voxel-card':
      return (
        <motion.div
          whileHover={{ y: -2 }}
          className={`relative w-full max-w-sm overflow-hidden rounded-xl border ${surfaceCardClass}`}
        >
          <div className={`relative overflow-hidden border-b px-5 py-3.5 ${previewDark ? 'border-white/10 bg-slate-800/45' : 'border-slate-200/70 bg-slate-50/75'}`}>
            <div className="craft-pixel-grid pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="relative z-10 text-sm font-bold">App Router Layout Card</div>
            <div className={`relative z-10 text-xs ${mutedTextClass}`}>Zero-client overhead container</div>
          </div>
          <div className="p-5">
            <p className={`text-sm leading-relaxed ${mutedTextClass}`}>
              Liquid Glass translucency paired with a pixel-grid header strip and tactile 3px voxel bottom lip.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-sky-400">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>React 19 Server Safe</span>
            </div>
          </div>
        </motion.div>
      );

    case 'craft-checkbox-group': {
      const options = [
        { id: 'rsc', label: 'React Server Components', desc: 'Zero client JS for static views' },
        { id: 'edge', label: 'Edge Middleware', desc: 'Sub-20ms geo routing' },
        { id: 'ppr', label: 'Partial Prerendering', desc: 'Streaming Suspense shells' },
      ];
      const allChecked = checkedIds.length === options.length;
      const someChecked = checkedIds.length > 0 && !allChecked;
      const toggleId = (id: string) => {
        if (config.disabled) return;
        setCheckedIds((prev) =>
          prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
      };
      const activeBoxBg =
        config.variant === 'emerald'
          ? 'border-emerald-600 bg-emerald-600'
          : config.variant === 'amber'
          ? 'border-amber-500 bg-amber-400 text-slate-950'
          : config.variant === 'neutral'
          ? 'border-slate-800 bg-slate-800'
          : 'border-(--craft-accent) bg-(--craft-accent)';

      return (
        <div role="group" aria-label="Next.js Capabilities" className={`w-full max-w-sm rounded-xl border p-4 ${surfaceCardClass}`}>
          <div className={`mb-2.5 flex items-center justify-between border-b pb-2.5 ${previewDark ? 'border-slate-800' : 'border-slate-100'}`}>
            <span className="text-xs font-bold">Next.js Capabilities</span>
            <button
              type="button"
              role="checkbox"
              aria-checked={allChecked ? true : someChecked ? 'mixed' : false}
              disabled={config.disabled}
              onClick={() => setCheckedIds(allChecked ? [] : options.map((o) => o.id))}
              className="inline-flex items-center gap-1.5 rounded px-1.5 py-0.5 text-xs font-semibold text-blue-600 hover:underline cursor-pointer dark:text-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <span>{allChecked ? 'Clear all' : 'Select all'}</span>
            </button>
          </div>
          <div className="space-y-1.5">
            {options.map((opt) => {
              const checked = checkedIds.includes(opt.id);
              return (
                <motion.button
                  key={opt.id}
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  disabled={config.disabled}
                  onClick={() => toggleId(opt.id)}
                  className={`flex w-full items-start gap-3 rounded-lg p-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                    previewDark ? 'hover:bg-slate-800/70' : 'hover:bg-slate-50'
                  } ${config.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  <motion.span
                    animate={{ scale: checked ? [1, 1.1, 1] : 1 }}
                    transition={{ type: 'spring', stiffness: 520, damping: 26 }}
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] border transition-colors duration-150 ${
                      checked
                        ? `${activeBoxBg} ${config.variant === 'amber' ? 'text-slate-950' : 'text-white'} shadow-[0_1px_0_rgba(15,23,42,0.2)]`
                        : previewDark
                        ? 'border-slate-600 bg-slate-950/90 shadow-[0_2px_0_#020617]'
                        : 'border-slate-300 bg-white shadow-[0_2px_0_#CBD5E1]'
                    }`}
                  >
                    <AnimatePresence initial={false}>
                      {checked && (
                        <motion.svg
                          key="check-svg"
                          viewBox="0 0 14 14"
                          fill="none"
                          className="h-3.5 w-3.5"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0, scale: 0.7 }}
                          transition={{ duration: 0.14 }}
                          aria-hidden="true"
                        >
                          <motion.path
                            d="M2.5 7.3L5.6 10.3L11.5 4"
                            stroke="currentColor"
                            strokeWidth="2.1"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                          />
                        </motion.svg>
                      )}
                    </AnimatePresence>
                  </motion.span>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold">{opt.label}</div>
                    <div className={`text-[11px] ${mutedTextClass}`}>{opt.desc}</div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      );
    }

    case 'craft-dropzone': {
      const addSampleFile = () => {
        if (config.disabled || queuedFiles.length >= 4) return;
        const samples = ['tailwind.config.ts', 'middleware.ts', 'layout.tsx', 'tokens.json'];
        const nextName = samples[queuedFiles.length % samples.length];
        setQueuedFiles((prev) => [
          ...prev,
          { id: String(Date.now()), name: nextName, size: `${(1.4 + prev.length * 0.9).toFixed(1)} kB` },
        ]);
      };

      return (
        <div className="w-full max-w-md space-y-3">
          <button
            type="button"
            disabled={config.disabled}
            onClick={addSampleFile}
            className={`relative flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed p-5 text-center backdrop-blur-xl transition-all ${
              previewDark
                ? 'border-slate-700 bg-slate-900/75 hover:border-sky-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]'
                : 'border-slate-300/90 bg-white/75 hover:border-blue-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_3px_0_rgba(148,163,184,0.2)]'
            } ${config.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-200/80 bg-blue-50/90 shadow-[0_2px_0_rgba(37,99,235,0.18)] dark:border-blue-800 dark:bg-blue-950/80">
              <UploadCloud className="h-5 w-5 text-(--craft-accent)" aria-hidden="true" />
            </div>
            <div className={`mt-2.5 text-xs font-bold ${previewDark ? 'text-slate-100' : 'text-slate-900'}`}>
              Click to queue sample Next.js asset
            </div>
            <div className={`mt-0.5 text-[11px] ${mutedTextClass}`}>
              Supports .tsx, .css, .json · Max 4 files
            </div>
          </button>

          <div className="space-y-1.5">
            <AnimatePresence>
              {queuedFiles.map((file) => (
                <motion.div
                  key={file.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.16 }}
                  className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs ${surfaceCardClass}`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <FileCode2 className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                    <span className="font-mono font-medium truncate">{file.name}</span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className={`font-mono tabular-nums ${mutedTextClass}`}>{file.size}</span>
                    <button
                      type="button"
                      aria-label={`Remove ${file.name}`}
                      onClick={() => setQueuedFiles((prev) => prev.filter((f) => f.id !== file.id))}
                      className="rounded p-1 text-slate-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      );
    }

    case 'craft-pagination': {
      const pages = [1, 2, 3, 4, 5];
      const pillCls =
        config.variant === 'emerald'
          ? 'bg-emerald-600 shadow-[0_2px_0_#15803D]'
          : config.variant === 'amber'
          ? 'bg-amber-400 shadow-[0_2px_0_#B45309]'
          : config.variant === 'neutral'
          ? 'bg-slate-800 shadow-[0_2px_0_#020617]'
          : 'bg-(--craft-accent) shadow-[0_2px_0_var(--craft-accent-depth)]';

      return (
        <div className="flex flex-col items-center gap-3">
          <nav
            aria-label="Preview pagination"
            className={`inline-flex items-center gap-1 rounded-xl border p-1.5 ${surfaceCardClass} ${
              config.bevel === 'tactile' ? 'shadow-[0_3px_0_#CBD5E1] dark:shadow-[0_3px_0_#1E293B]' : ''
            }`}
          >
            <button
              type="button"
              aria-label="Previous page"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-medium disabled:opacity-40 cursor-pointer ${
                previewDark ? 'hover:bg-slate-800' : 'hover:bg-slate-100'
              }`}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <DraggableSegmentedBar
              ariaLabel="Page numbers"
              items={pages.map((p) => ({ id: String(p), label: String(p) }))}
              activeId={String(currentPage)}
              onChange={(val) => setCurrentPage(Number(val))}
              pillClassName={pillCls}
              containerClassName="w-44"
              buttonClassName={(_, isHighlighted) =>
                `h-8 font-mono text-xs font-bold tabular-nums ${
                  isHighlighted
                    ? config.variant === 'amber'
                      ? 'text-slate-950'
                      : 'text-white'
                    : previewDark
                    ? 'text-slate-300 hover:text-white'
                    : 'text-slate-700 hover:text-slate-900'
                }`
              }
            />

            <button
              type="button"
              aria-label="Next page"
              disabled={currentPage === pages.length}
              onClick={() => setCurrentPage((p) => Math.min(pages.length, p + 1))}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-medium disabled:opacity-40 cursor-pointer ${
                previewDark ? 'hover:bg-slate-800' : 'hover:bg-slate-100'
              }`}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </nav>
          <p className={`font-mono text-xs tabular-nums ${mutedTextClass}`}>
            Route query: ?page={currentPage} · Drag numbers or click
          </p>
        </div>
      );
    }

    case 'craft-tooltip':
      return (
        <div className="relative flex flex-col items-center pt-11">
          <AnimatePresence>
            {tooltipVisible && (
              <motion.div
                id="craft-tooltip-bubble"
                initial={{ opacity: 0, y: 4, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 480, damping: 28 }}
                role="tooltip"
                className="absolute top-0 rounded-lg border border-white/15 bg-slate-900/90 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_3px_0_#020617] whitespace-nowrap"
              >
                <span>Deploys app/ to Edge</span>
                <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-r border-b border-white/15 bg-slate-900" />
              </motion.div>
            )}
          </AnimatePresence>
          <button
            type="button"
            aria-describedby={tooltipVisible ? 'craft-tooltip-bubble' : undefined}
            onMouseEnter={() => setTooltipVisible(true)}
            onMouseLeave={() => setTooltipVisible(false)}
            onFocus={() => setTooltipVisible(true)}
            onBlur={() => setTooltipVisible(false)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setTooltipVisible(false);
            }}
            onClick={() => setTooltipVisible((v) => !v)}
            style={btnStyle.style}
            className={`rounded-lg font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${sizeCls} ${btnStyle.className}`}
          >
            Hover, Focus or Click
          </button>
        </div>
      );

    case 'craft-skeleton':
      return (
        <div className="w-full max-w-sm space-y-3">
          <div className="flex justify-end gap-1">
            {(['card', 'table'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setSkeletonMode(mode)}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold capitalize cursor-pointer ${
                  skeletonMode === mode
                    ? 'bg-(--craft-accent) text-white'
                    : previewDark
                    ? 'bg-slate-800 text-slate-300'
                    : 'bg-white text-slate-600 border border-slate-200'
                }`}
              >
                {mode} loading.tsx
              </button>
            ))}
          </div>

          {skeletonMode === 'card' ? (
            <div className={`rounded-xl border p-4 ${surfaceCardClass}`}>
              <div className="flex items-center gap-3">
                <div className="craft-shimmer-bar h-10 w-10 rounded-lg bg-slate-200 dark:bg-slate-800" />
                <div className="flex-1 space-y-2">
                  <div className="craft-shimmer-bar h-3.5 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="craft-shimmer-bar h-2.5 w-1/2 rounded bg-slate-100 dark:bg-slate-800/70" />
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <div className="craft-shimmer-bar h-3 w-full rounded bg-slate-100 dark:bg-slate-800/70" />
                <div className="craft-shimmer-bar h-3 w-4/5 rounded bg-slate-100 dark:bg-slate-800/70" />
              </div>
            </div>
          ) : (
            <div className={`space-y-2.5 rounded-xl border p-4 ${surfaceCardClass}`}>
              {[1, 2, 3].map((row) => (
                <div key={row} className="flex items-center justify-between gap-3">
                  <div className="craft-shimmer-bar h-3 w-1/2 rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="craft-shimmer-bar h-3 w-16 rounded bg-slate-100 dark:bg-slate-800/70" />
                </div>
              ))}
            </div>
          )}
        </div>
      );

    case 'craft-avatar-stack':
      return (
        <AvatarStackPreview
          activeMemberId={activeMemberId}
          onSelectMember={setActiveMemberId}
          previewDark={previewDark}
          mutedTextClass={mutedTextClass}
        />
      );

    case 'craft-search':
      return (
        <CraftSearchBarPreview
          variant={config.variant}
          size={config.size}
          bevel={config.bevel}
          disabled={config.disabled}
          previewDark={previewDark}
          surfaceCardClass={surfaceCardClass}
          mutedTextClass={mutedTextClass}
        />
      );

    case 'craft-image-button':
      return (
        <CraftImageButtonPreview
          variant={config.variant}
          size={config.size}
          bevel={config.bevel}
          disabled={config.disabled}
          previewDark={previewDark}
        />
      );

    case 'craft-media-card':
      return (
        <CraftMediaCardPreview
          variant={config.variant}
          size={config.size}
          bevel={config.bevel}
          previewDark={previewDark}
        />
      );

    case 'craft-article-card':
      return (
        <CraftArticleCardPreview
          variant={config.variant}
          size={config.size}
          bevel={config.bevel}
          previewDark={previewDark}
          surfaceCardClass={surfaceCardClass}
          mutedTextClass={mutedTextClass}
        />
      );

    case 'craft-accordion':
    default: {
      const items = [
        {
          id: 'rsc',
          title: 'Works with React Server Components?',
          content: 'Static cards, typography, and meters render directly on the server with zero client bundle weight.',
        },
        {
          id: 'tw',
          title: 'Compatible with Tailwind CSS v4?',
          content: 'All tokens map directly to CSS custom properties inside your app/globals.css theme layer.',
        },
      ];
      return (
        <div className={`w-full max-w-md divide-y rounded-xl border ${surfaceCardClass} ${previewDark ? 'divide-slate-800' : 'divide-slate-200'}`}>
          {items.map((item) => {
            const isOpen = openAccordion === item.id;
            const triggerId = `accordion-trigger-${item.id}`;
            const panelId = `accordion-panel-${item.id}`;
            return (
              <div key={item.id}>
                <button
                  id={triggerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenAccordion(isOpen ? '' : item.id)}
                  className="flex w-full items-center justify-between px-4 py-3.5 text-left text-sm font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-600"
                >
                  <span className="font-semibold">{item.title}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 90 : 0 }}
                    transition={{ type: 'spring', stiffness: 450, damping: 28 }}
                    className={`flex h-6 w-6 items-center justify-center rounded-[5px] border ${
                      previewDark
                        ? 'border-white/10 bg-slate-800/90 text-slate-300'
                        : 'border-slate-200/90 bg-slate-100/85 text-slate-500 shadow-[0_1px_0_#CBD5E1]'
                    }`}
                  >
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className={`px-4 pb-4 text-xs leading-relaxed ${mutedTextClass}`}>
                        {item.content}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      );
    }
  }
}
