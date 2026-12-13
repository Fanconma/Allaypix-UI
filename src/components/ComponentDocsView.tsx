import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Code2,
  Copy,
  Eye,
  Grid,
  Keyboard,
  Moon,
  ShieldCheck,
  SlidersHorizontal,
  Sun,
} from 'lucide-react';
import {
  COMPONENT_CATALOG,
  generateComponentTsx,
  type BevelStyle,
  type ComponentConfig,
  type PreviewSize,
  type PreviewVariant,
  type UIComponentItem,
} from '../utils/componentCatalog';
import { LiveComponentPreview } from './LiveComponentShowcase';
import { CraftSwitchControl } from './showcase/CraftSwitchControl';
import { ComponentMultiDemos } from './showcase/ComponentMultiDemos';

interface ComponentDocsViewProps {
  component: UIComponentItem;
  config: ComponentConfig;
  onUpdateConfig: (next: ComponentConfig) => void;
  onSelectComponent: (id: string) => void;
  isDark: boolean;
}

export function ComponentDocsView({
  component,
  config,
  onUpdateConfig,
  onSelectComponent,
  isDark,
}: ComponentDocsViewProps) {
  const [stageTab, setStageTab] = useState<'preview' | 'code'>('preview');
  const [canvasDarkOverride, setCanvasDarkOverride] = useState<boolean | null>(null);
  const [showChecker, setShowChecker] = useState(true);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedImport, setCopiedImport] = useState(false);

  const previewDark = canvasDarkOverride !== null ? canvasDarkOverride : isDark;
  const generatedCode = generateComponentTsx(component, config);
  const importStatement = `import { ${component.name} } from '${component.importPath}';`;

  const currentIndex = COMPONENT_CATALOG.findIndex((c) => c.id === component.id);
  const prevComponent = currentIndex > 0 ? COMPONENT_CATALOG[currentIndex - 1] : null;
  const nextComponent =
    currentIndex >= 0 && currentIndex < COMPONENT_CATALOG.length - 1
      ? COMPONENT_CATALOG[currentIndex + 1]
      : null;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(generatedCode);
    } catch {
      // Visual confirmation still runs
    }
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  const handleCopyImport = async () => {
    try {
      await navigator.clipboard.writeText(importStatement);
    } catch {
      // Visual confirmation still runs
    }
    setCopiedImport(true);
    setTimeout(() => setCopiedImport(false), 1600);
  };

  return (
    <div className="space-y-8">
      {/* Doc Header & Breadcrumb */}
      <div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>Components</span>
          <span aria-hidden="true">/</span>
          <span>{component.categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{component.runtime}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{component.installCount} installs</span>
        </div>

        <h1 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {component.name}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {component.summary}
        </p>

        {/* Copyable Package Import Line */}
        <div className="mt-4 inline-flex max-w-full items-center gap-2.5 rounded-lg border border-slate-200/80 bg-white/80 px-3 py-1.5 font-mono text-xs text-slate-700 backdrop-blur-md dark:border-white/12 dark:bg-slate-900/75 dark:text-slate-200">
          <span className="truncate">{importStatement}</span>
          <button
            type="button"
            onClick={handleCopyImport}
            aria-label="Copy import statement"
            className="shrink-0 rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-blue-600 cursor-pointer dark:hover:bg-slate-800 dark:hover:text-sky-400"
          >
            {copiedImport ? (
              <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Primary Interactive Playground */}
      <section aria-labelledby="doc-playground-heading" className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 id="doc-playground-heading" className="text-base font-bold text-slate-900 dark:text-white">
            Interactive Playground
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Customize live props & bevel tokens
          </span>
        </div>

        <div className="allay-glass relative grid grid-cols-1 rounded-2xl border border-white/75 xl:grid-cols-12 dark:border-white/12">
          {/* Left 8 cols: Live Preview / Code Stage */}
          <div className="flex flex-col border-b border-slate-200/70 xl:col-span-8 xl:border-r xl:border-b-0 dark:border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-tl-2xl rounded-tr-2xl xl:rounded-tr-none border-b border-slate-200/70 bg-white/55 px-4 py-2.5 backdrop-blur-md dark:border-white/10 dark:bg-slate-950/50">
              <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-0.5 dark:bg-slate-800">
                <button
                  type="button"
                  onClick={() => setStageTab('preview')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                    stageTab === 'preview'
                      ? 'bg-white text-slate-900 shadow-2xs dark:bg-slate-950 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Preview</span>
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
                  <span>Next.js TSX</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                {stageTab === 'preview' && (
                  <>
                    <button
                      type="button"
                      onClick={() => setShowChecker((v) => !v)}
                      aria-pressed={showChecker}
                      aria-label="Toggle pixel grid canvas"
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium cursor-pointer ${
                        showChecker
                          ? 'border-blue-300 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950/60 dark:text-sky-300'
                          : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                      }`}
                    >
                      <Grid className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="hidden sm:inline">Pixel Grid</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setCanvasDarkOverride(!previewDark)}
                      aria-label={previewDark ? 'Switch stage to light canvas' : 'Switch stage to dark canvas'}
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                    >
                      {previewDark ? (
                        <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                      ) : (
                        <Moon className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                      )}
                      <span className="hidden sm:inline">{previewDark ? 'Light Canvas' : 'Dark Canvas'}</span>
                    </button>
                  </>
                )}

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
            </div>

            <AnimatePresence mode="wait">
              {stageTab === 'preview' ? (
                <motion.div
                  key={`stage-preview-${component.id}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  data-testid="docs-preview-stage"
                  className={`flex min-h-[340px] flex-1 items-center justify-center xl:rounded-bl-2xl p-6 sm:p-10 transition-colors ${
                    showChecker
                      ? previewDark
                        ? 'craft-checkerboard-dark'
                        : 'craft-checkerboard'
                      : previewDark
                      ? 'bg-slate-950'
                      : 'bg-slate-50'
                  }`}
                >
                  <LiveComponentPreview
                    componentId={component.id}
                    config={config}
                    previewDark={previewDark}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key={`stage-code-${component.id}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.14 }}
                  className="flex-1 xl:rounded-bl-2xl bg-[#0F172A] p-5 text-slate-100 overflow-x-auto min-h-[340px]"
                >
                  <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-6 text-slate-100">
                    <code>{generatedCode}</code>
                  </pre>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right 4 cols: Interactive Props Controls */}
          <div className="flex flex-col justify-between rounded-b-2xl xl:rounded-bl-none xl:rounded-r-2xl bg-white/55 p-5 backdrop-blur-md xl:col-span-4 dark:bg-slate-900/55">
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <SlidersHorizontal className="h-4 w-4 text-(--craft-accent)" aria-hidden="true" />
                <span>Customize Props</span>
              </div>

              {component.supportsVariant && (
                <div>
                  <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Variant
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {(['primary', 'emerald', 'amber', 'neutral'] as PreviewVariant[]).map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => onUpdateConfig({ ...config, variant: v })}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold capitalize cursor-pointer transition-colors ${
                          config.variant === v
                            ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-sky-400 dark:bg-blue-950/60 dark:text-sky-300'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {component.supportsSize && (
                <div>
                  <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Size
                  </span>
                  <div className="mt-2 flex items-center gap-1 rounded-lg border border-slate-200/80 bg-slate-100/80 p-1 dark:border-white/10 dark:bg-slate-950/60">
                    {(['sm', 'md', 'lg'] as PreviewSize[]).map((s) => {
                      const active = config.size === s;
                      return (
                        <button
                          key={s}
                          type="button"
                          onClick={() => onUpdateConfig({ ...config, size: s })}
                          className={`relative flex-1 rounded-md py-1.5 text-xs font-semibold uppercase cursor-pointer transition-colors ${
                            active
                              ? 'text-slate-900 dark:text-white'
                              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="docs-size-pill"
                              transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                              className="absolute inset-0 rounded-md bg-white shadow-2xs dark:bg-slate-800"
                            />
                          )}
                          <span className="relative z-10">{s}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {component.supportsBevel && (
                <div>
                  <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Voxel Bevel Feel
                  </span>
                  <div className="mt-2 flex items-center gap-1 rounded-lg border border-slate-200/80 bg-slate-100/80 p-1 dark:border-white/10 dark:bg-slate-950/60">
                    {(['tactile', 'crisp', 'flat'] as BevelStyle[]).map((b) => {
                      const active = config.bevel === b;
                      return (
                        <button
                          key={b}
                          type="button"
                          onClick={() => onUpdateConfig({ ...config, bevel: b })}
                          className={`relative flex-1 rounded-md py-1.5 text-xs font-semibold capitalize cursor-pointer transition-colors ${
                            active
                              ? 'text-slate-900 dark:text-white'
                              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="docs-bevel-pill"
                              transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                              className="absolute inset-0 rounded-md bg-white shadow-2xs dark:bg-slate-800"
                            />
                          )}
                          <span className="relative z-10">{b}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {component.supportsDisabled && (
                <div className="flex items-center justify-between border-t border-slate-200/70 pt-4 dark:border-white/10">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Disabled state
                  </span>
                  <CraftSwitchControl
                    checked={config.disabled}
                    onCheckedChange={(next) => onUpdateConfig({ ...config, disabled: next })}
                    ariaLabel="Toggle disabled state"
                    variant="primary"
                    size="sm"
                    bevel="tactile"
                    previewDark={isDark}
                  />
                </div>
              )}
            </div>

            <div className="mt-6 border-t border-slate-200/70 pt-4 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400 space-y-1.5">
              <div className="flex items-center justify-between">
                <span>Maintainer</span>
                <span className="font-semibold text-slate-700 dark:text-slate-200">{component.author}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>ARIA Role</span>
                <span className="font-mono text-slate-700 dark:text-slate-200">{component.a11y.role}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Multiple Interactive Examples & Variants */}
      <section aria-labelledby="doc-examples-heading" className="space-y-3">
        <div className="flex items-baseline justify-between">
          <h2 id="doc-examples-heading" className="text-base font-bold text-slate-900 dark:text-white">
            Examples & Variations
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Multiple live states & composition patterns
          </span>
        </div>
        <ComponentMultiDemos componentId={component.id} config={config} isDark={isDark} />
      </section>

      {/* Accessibility & Keyboard Spec */}
      <section aria-labelledby="doc-a11y-heading" className="space-y-3">
        <h2 id="doc-a11y-heading" className="text-base font-bold text-slate-900 dark:text-white">
          Accessibility & Keyboard Support
        </h2>
        <div className="allay-glass rounded-xl border border-white/75 p-5 dark:border-white/12">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
                <Keyboard className="h-4 w-4 text-(--craft-accent)" aria-hidden="true" />
                <span>Keyboard Interaction</span>
              </div>
              <ul className="mt-2.5 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                {component.a11y.keyboard.map((shortcut) => (
                  <li key={shortcut} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                    <span>{shortcut}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
                <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                <span>WAI-ARIA & Screen Reader Notes</span>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {component.a11y.notes}
              </p>
              <div className="mt-2.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                Role: {component.a11y.role}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Props API Table */}
      <section aria-labelledby="doc-props-heading" className="space-y-3">
        <h2 id="doc-props-heading" className="text-base font-bold text-slate-900 dark:text-white">
          Props API
        </h2>
        <div className="allay-glass overflow-x-auto rounded-xl border border-white/75 p-4 dark:border-white/12">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 text-slate-500 dark:border-white/10 dark:text-slate-400">
              <tr>
                <th scope="col" className="pb-2.5 pr-4 font-semibold">Prop</th>
                <th scope="col" className="pb-2.5 pr-4 font-semibold">Type</th>
                <th scope="col" className="pb-2.5 pr-4 font-semibold">Default</th>
                <th scope="col" className="pb-2.5 font-semibold">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/8">
              {component.propsDoc.map((row) => (
                <tr key={row.prop}>
                  <td className="py-3 pr-4 font-mono font-semibold text-blue-700 dark:text-sky-400">
                    {row.prop}
                  </td>
                  <td className="py-3 pr-4 font-mono text-slate-700 dark:text-slate-300">
                    {row.type}
                  </td>
                  <td className="py-3 pr-4 font-mono text-slate-500 dark:text-slate-400">
                    {row.defaultValue}
                  </td>
                  <td className="py-3 text-slate-600 dark:text-slate-300">{row.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Previous / Next Pagination */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-5 dark:border-white/10">
        {prevComponent ? (
          <button
            type="button"
            onClick={() => onSelectComponent(prevComponent.id)}
            className="allay-glass inline-flex items-center gap-2 rounded-xl border border-white/75 px-4 py-2.5 text-left text-xs font-semibold text-slate-700 hover:border-blue-400 cursor-pointer dark:border-white/12 dark:text-slate-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              <span className="block text-[10px] font-normal text-slate-400">Previous</span>
              <span>{prevComponent.name}</span>
            </span>
          </button>
        ) : (
          <div />
        )}

        {nextComponent && (
          <button
            type="button"
            onClick={() => onSelectComponent(nextComponent.id)}
            className="allay-glass inline-flex items-center gap-2 rounded-xl border border-white/75 px-4 py-2.5 text-right text-xs font-semibold text-slate-700 hover:border-blue-400 cursor-pointer dark:border-white/12 dark:text-slate-200"
          >
            <span>
              <span className="block text-[10px] font-normal text-slate-400">Next</span>
              <span>{nextComponent.name}</span>
            </span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
