import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpDown,
  Box,
  Check,
  Code2,
  Copy,
  Eye,
  Layers,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { COMPONENT_CATALOG, type CombinedShowcaseItem } from '../../utils/componentCatalog';
import { CraftSwitchControl } from './CraftSwitchControl';
import { DraggableTactileButton } from './DraggablePrimitives';
import { DropletInputPreview } from './DropletInputPreview';
import {
  AvatarStackPreview,
  FluidMeterPreview,
  SmoothTabsPreview,
} from './FluidMotionWidgets';
import {
  CraftArticleCardPreview,
  CraftImageButtonPreview,
  CraftMediaCardPreview,
  CraftSearchBarPreview,
} from './MediaShowcaseWidgets';
import { CraftPopoverPreview, CraftToastStackPreview } from './OverlaysAndBadgesWidgets';

interface CombinedShowcaseViewProps {
  showcase: CombinedShowcaseItem;
  isDark: boolean;
  onInspectComponent: (componentId: string) => void;
}

export function CombinedShowcaseView({
  showcase,
  isDark,
  onInspectComponent,
}: CombinedShowcaseViewProps) {
  const [stageTab, setStageTab] = useState<'demo' | 'code'>('demo');
  const [copiedCode, setCopiedCode] = useState(false);

  // State for Deploy Console demo
  const [consoleTab, setConsoleTab] = useState('overview');
  const [consoleMeter, setConsoleMeter] = useState(84);
  const [sortAsc, setSortAsc] = useState(true);
  const [promotedCount, setPromotedCount] = useState(0);

  // State for Auth Access Card demo
  const [workspaceSlug, setWorkspaceSlug] = useState('allay-studio');
  const [passkeyEnabled, setPasskeyEnabled] = useState(true);
  const [scopes, setScopes] = useState<string[]>(['rsc', 'edge']);
  const [authSubmitted, setAuthSubmitted] = useState(false);

  // State for Workspace Command Dock demo
  const [dockSlot, setDockSlot] = useState(0);

  // State for Editorial Media Kit demo
  const [activeMember, setActiveMember] = useState('1');

  const surfaceCardClass = isDark
    ? 'border-white/12 bg-slate-900/72 text-slate-100 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_3px_0_#020617]'
    : 'border-white/80 bg-white/80 text-slate-900 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_3px_0_rgba(148,163,184,0.28)]';

  const mutedTextClass = isDark ? 'text-slate-400' : 'text-slate-500';

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(showcase.code);
    } catch {
      // Visual confirmation still runs
    }
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  const resolveComponentId = (name: string): string | null => {
    const found = COMPONENT_CATALOG.find(
      (c) => c.name.toLowerCase() === name.toLowerCase()
    );
    return found ? found.id : null;
  };

  const renderShowcaseDemo = () => {
    switch (showcase.id) {
      case 'deploy-console': {
        const rows = [
          { route: '/app/page.tsx', mode: 'RSC', sizeKb: 12.4, status: 'Cached' },
          { route: '/app/docs/page.tsx', mode: 'Dynamic', sizeKb: 16.2, status: 'Edge' },
          { route: '/api/tokens/route.ts', mode: 'Edge', sizeKb: 4.1, status: 'Cached' },
        ].sort((a, b) => (sortAsc ? a.sizeKb - b.sizeKb : b.sizeKb - a.sizeKb));

        return (
          <div className="space-y-5 w-full">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Production Build #412
                </h3>
                <span className="inline-flex items-center rounded-md border border-emerald-200 bg-emerald-50/90 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:border-emerald-500/35 dark:bg-emerald-500/15 dark:text-emerald-300">
                  Healthy
                </span>
                <span className="inline-flex items-center rounded-md border border-blue-200 bg-blue-50/90 px-2 py-0.5 font-mono text-[11px] font-semibold text-blue-700 dark:border-blue-500/35 dark:bg-blue-500/15 dark:text-sky-300">
                  35 Regions
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <DraggableTactileButton
                  onClick={() => setPromotedCount((c) => c + 1)}
                  style={{ '--btn-depth': 'var(--craft-accent-depth)' } as React.CSSProperties}
                  className="craft-btn-tactile rounded-lg bg-(--craft-accent) px-3.5 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  {promotedCount > 0 ? `Promoted (${promotedCount})` : 'Promote Edge'}
                </DraggableTactileButton>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <SmoothTabsPreview
                activeTab={consoleTab}
                onChangeTab={setConsoleTab}
                variant="primary"
                previewDark={isDark}
                surfaceCardClass={surfaceCardClass}
                mutedTextClass={mutedTextClass}
              />
              <FluidMeterPreview
                value={consoleMeter}
                onChangeValue={setConsoleMeter}
                variant="emerald"
                size="md"
                previewDark={isDark}
                surfaceCardClass={surfaceCardClass}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 items-start">
              <div className={`lg:col-span-8 overflow-hidden rounded-xl border ${surfaceCardClass}`}>
                <table className="w-full text-left text-xs">
                  <thead className={isDark ? 'bg-slate-800/60 text-slate-300' : 'bg-slate-50/85 text-slate-600'}>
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
                          className="inline-flex items-center gap-1 font-semibold hover:text-blue-600 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 rounded"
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
                      <tr key={row.route}>
                        <td className="px-4 py-2.5 font-mono font-medium">{row.route}</td>
                        <td className={`px-3 py-2.5 ${mutedTextClass}`}>{row.mode}</td>
                        <td className="px-3 py-2.5 text-right font-mono tabular-nums">
                          {row.sizeKb.toFixed(1)} kB
                        </td>
                        <td className="px-4 py-2.5 text-right font-semibold text-emerald-600 dark:text-emerald-400">
                          {row.status}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className={`lg:col-span-4 rounded-xl border px-4 py-2 ${surfaceCardClass}`}>
                <CraftPopoverPreview
                  variant="primary"
                  bevel="tactile"
                  previewDark={isDark}
                  surfaceCardClass={surfaceCardClass}
                  mutedTextClass={mutedTextClass}
                />
              </div>
            </div>
          </div>
        );
      }

      case 'auth-access-card': {
        const capOptions = [
          { id: 'rsc', label: 'Server Components' },
          { id: 'edge', label: 'Edge Middleware Auth' },
          { id: 'audit', label: 'Team Audit Trail' },
        ];
        const toggleScope = (id: string) => {
          setScopes((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
          );
        };

        return (
          <div className="mx-auto w-full max-w-md space-y-4">
            <div className={`rounded-2xl border p-5 space-y-4 ${surfaceCardClass}`}>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold">Workspace Access Policy</h3>
                  <p className={`text-xs ${mutedTextClass}`}>
                    Configure SSO & runtime permissions
                  </p>
                </div>
                <span className="inline-flex items-center rounded-md border border-blue-200 bg-blue-50/90 px-2 py-0.5 text-[11px] font-semibold text-blue-700 dark:border-blue-500/35 dark:bg-blue-500/15 dark:text-sky-300">
                  Team Pro
                </span>
              </div>

              <DropletInputPreview
                value={workspaceSlug}
                onChange={setWorkspaceSlug}
                variant="primary"
                size="md"
                disabled={false}
                previewDark={isDark}
                surfaceCardClass={surfaceCardClass}
                mutedTextClass={mutedTextClass}
              />

              <div className={`flex items-center justify-between rounded-xl border px-4 py-3 ${isDark ? 'border-white/10 bg-slate-950/50' : 'border-slate-200/80 bg-slate-50/80'}`}>
                <div>
                  <div className="text-xs font-bold">Enforce Hardware Passkey</div>
                  <div className={`text-[11px] ${mutedTextClass}`}>
                    {passkeyEnabled ? 'WebAuthn required' : 'Password fallback allowed'}
                  </div>
                </div>
                <CraftSwitchControl
                  checked={passkeyEnabled}
                  onCheckedChange={setPasskeyEnabled}
                  ariaLabel="Enforce Hardware Passkey"
                  variant="emerald"
                  size="md"
                  bevel="tactile"
                  previewDark={isDark}
                />
              </div>

              <div role="group" aria-label="Workspace scopes" className="space-y-1.5">
                {capOptions.map((opt) => {
                  const active = scopes.includes(opt.id);
                  return (
                    <motion.button
                      key={opt.id}
                      type="button"
                      role="checkbox"
                      aria-checked={active}
                      onClick={() => toggleScope(opt.id)}
                      className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 ${
                        isDark ? 'hover:bg-white/5' : 'hover:bg-slate-100/70'
                      }`}
                    >
                      <span
                        className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-[4px] border transition-colors ${
                          active
                            ? 'border-(--craft-accent) bg-(--craft-accent) text-white'
                            : isDark
                            ? 'border-slate-600 bg-slate-950'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {active && (
                          <motion.svg viewBox="0 0 14 14" fill="none" className="h-3 w-3" aria-hidden="true">
                            <motion.path
                              d="M2.5 7.3L5.6 10.3L11.5 4"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              initial={{ pathLength: 0 }}
                              animate={{ pathLength: 1 }}
                              transition={{ duration: 0.2 }}
                            />
                          </motion.svg>
                        )}
                      </span>
                      <span>{opt.label}</span>
                    </motion.button>
                  );
                })}
              </div>

              <DraggableTactileButton
                onClick={() => setAuthSubmitted(true)}
                style={{ '--btn-depth': 'var(--craft-accent-depth)' } as React.CSSProperties}
                className="craft-btn-tactile w-full rounded-lg bg-(--craft-accent) px-4 py-2.5 text-xs font-semibold text-white cursor-pointer"
              >
                {authSubmitted ? 'Policy Saved to Edge Config' : 'Continue to Workspace'}
              </DraggableTactileButton>
            </div>
          </div>
        );
      }

      case 'workspace-command-dock': {
        const slots = [
          { label: 'Blocks', icon: Box },
          { label: 'Layers', icon: Layers },
          { label: 'Tokens', icon: Sparkles },
          { label: 'Console', icon: Terminal },
        ];
        return (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 w-full items-start">
            <div className="space-y-4">
              <CraftSearchBarPreview
                variant="primary"
                size="md"
                bevel="tactile"
                disabled={false}
                previewDark={isDark}
                surfaceCardClass={surfaceCardClass}
                mutedTextClass={mutedTextClass}
              />

              <div className={`inline-flex items-center gap-1.5 rounded-xl border p-1.5 ${surfaceCardClass}`}>
                {slots.map((slot, idx) => {
                  const Icon = slot.icon;
                  const active = dockSlot === idx;
                  return (
                    <button
                      key={slot.label}
                      type="button"
                      onClick={() => setDockSlot(idx)}
                      aria-label={`Select ${slot.label}`}
                      className={`relative flex h-11 w-12 flex-col items-center justify-center rounded-lg border text-xs cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 ${
                        active
                          ? 'border-blue-600 bg-blue-50/90 text-blue-700 dark:border-sky-400 dark:bg-blue-950/70 dark:text-sky-300'
                          : isDark
                          ? 'border-white/10 bg-slate-800/70 text-slate-300'
                          : 'border-slate-200 bg-slate-50 text-slate-600'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4">
              <CraftToastStackPreview
                variant="emerald"
                previewDark={isDark}
                surfaceCardClass={surfaceCardClass}
                mutedTextClass={mutedTextClass}
              />
            </div>
          </div>
        );
      }

      case 'editorial-media-kit':
      default:
        return (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 w-full items-start">
            <div className="flex flex-col items-center gap-4">
              <CraftMediaCardPreview
                variant="primary"
                size="md"
                bevel="tactile"
                previewDark={isDark}
              />
              <CraftImageButtonPreview
                variant="primary"
                size="md"
                bevel="tactile"
                disabled={false}
                previewDark={isDark}
              />
            </div>

            <div className="flex flex-col items-center gap-5">
              <CraftArticleCardPreview
                variant="emerald"
                size="md"
                bevel="tactile"
                previewDark={isDark}
                surfaceCardClass={surfaceCardClass}
                mutedTextClass={mutedTextClass}
              />
              <div className={`w-full rounded-xl border p-4 flex flex-col items-center ${surfaceCardClass}`}>
                <div className={`mb-2 text-xs font-semibold ${mutedTextClass}`}>
                  Design Contributors
                </div>
                <AvatarStackPreview
                  activeMemberId={activeMember}
                  onSelectMember={setActiveMember}
                  previewDark={isDark}
                  mutedTextClass={mutedTextClass}
                />
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Metadata */}
      <div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>Combined Showcase</span>
          <span aria-hidden="true">·</span>
          <span>{showcase.category}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono">{showcase.routeHint}</span>
        </div>

        <h1 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {showcase.title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {showcase.summary}
        </p>

        {/* Cross-links to individual primitive docs */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Primitives used:
          </span>
          {showcase.componentsUsed.map((name) => {
            const targetId = resolveComponentId(name);
            return targetId ? (
              <button
                key={name}
                type="button"
                onClick={() => onInspectComponent(targetId)}
                className="inline-flex items-center gap-1 rounded-md border border-slate-200/90 bg-white/80 px-2.5 py-1 font-mono text-[11px] font-semibold text-blue-700 hover:border-blue-400 hover:bg-blue-50/70 cursor-pointer dark:border-white/15 dark:bg-slate-900/70 dark:text-sky-300 dark:hover:border-sky-400"
              >
                <span>{name}</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </button>
            ) : (
              <span
                key={name}
                className="rounded-md border border-slate-200/80 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:border-white/10 dark:text-slate-300"
              >
                {name}
              </span>
            );
          })}
        </div>
      </div>

      {/* Main Live Stage + TSX Switcher */}
      <div className="allay-glass rounded-2xl border border-white/75 dark:border-white/12">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-t-2xl border-b border-slate-200/70 bg-white/55 px-4 py-2.5 backdrop-blur-md dark:border-white/10 dark:bg-slate-950/50">
          <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-0.5 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setStageTab('demo')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                stageTab === 'demo'
                  ? 'bg-white text-slate-900 shadow-2xs dark:bg-slate-950 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Interactive Demo</span>
            </button>
            <button
              type="button"
              onClick={() => setStageTab('code')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                stageTab === 'code'
                  ? 'bg-white text-slate-900 shadow-2xs dark:bg-slate-950 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Page TSX</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopyCode}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {copiedCode ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy TSX</span>
              </>
            )}
          </button>
        </div>

        <AnimatePresence mode="wait">
          {stageTab === 'demo' ? (
            <motion.div
              key={`demo-${showcase.id}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className={`rounded-b-2xl p-6 sm:p-8 ${
                isDark ? 'craft-checkerboard-dark' : 'craft-checkerboard'
              }`}
            >
              {renderShowcaseDemo()}
            </motion.div>
          ) : (
            <motion.div
              key={`code-${showcase.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14 }}
              className="rounded-b-2xl bg-[#0F172A] p-5 text-slate-100 overflow-x-auto"
            >
              <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-6 text-slate-100">
                <code>{showcase.code}</code>
              </pre>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
