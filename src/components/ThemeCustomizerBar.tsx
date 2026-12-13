import React, { useState } from 'react';
import { Check, Copy, Palette } from 'lucide-react';
import {
  THEME_PRESETS,
  darkenHexColor,
  generateThemeCss,
  type ThemePreset,
} from '../utils/componentCatalog';

interface ThemeCustomizerBarProps {
  activePreset: ThemePreset;
  onApplyPreset: (preset: ThemePreset) => void;
}

export function ThemeCustomizerBar({
  activePreset,
  onApplyPreset,
}: ThemeCustomizerBarProps) {
  const [selectedId, setSelectedId] = useState(activePreset.id);
  const [customHex, setCustomHex] = useState(activePreset.accent);
  const [copiedCss, setCopiedCss] = useState(false);

  const handlePresetClick = (preset: ThemePreset) => {
    setSelectedId(preset.id);
    setCustomHex(preset.accent);
    onApplyPreset(preset);
  };

  const handleApplyCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const validHex = /^#[0-9A-Fa-f]{6}$/.test(customHex.trim())
      ? customHex.trim()
      : activePreset.accent;
    const base = THEME_PRESETS.find((p) => p.id === selectedId) || activePreset;
    onApplyPreset({
      ...base,
      accent: validHex,
      accentHover: darkenHexColor(validHex, 0.85),
      accentDepth: darkenHexColor(validHex, 0.58),
    });
  };

  const handleCopyGlobalsCss = async () => {
    const css = generateThemeCss(activePreset);
    try {
      await navigator.clipboard.writeText(css);
    } catch {
      // Visual confirmation still triggers
    }
    setCopiedCss(true);
    setTimeout(() => setCopiedCss(false), 1800);
  };

  return (
    <section id="theme-builder" className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <div className="allay-glass relative rounded-xl border border-white/75 p-4 sm:p-5 dark:border-white/12">
        <div className="flex flex-col gap-3.5 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 whitespace-nowrap dark:text-white mr-1">
              <Palette className="h-4 w-4 text-(--craft-accent)" aria-hidden="true" />
              <span>Theme Palette</span>
            </span>

            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Theme presets">
              {THEME_PRESETS.map((preset) => {
                const isSelected = activePreset.id === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handlePresetClick(preset)}
                    aria-pressed={isSelected}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer transition-all ${
                      isSelected
                        ? 'border-slate-900 bg-slate-900 text-white shadow-[0_2px_0_#020617] dark:border-white dark:bg-white dark:text-slate-900'
                        : 'border-slate-200/90 bg-white/80 text-slate-700 shadow-[0_2px_0_rgba(148,163,184,0.22)] hover:bg-white active:translate-y-[1px] dark:border-white/12 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-[2px] shrink-0"
                      style={{ backgroundColor: preset.accent }}
                      aria-hidden="true"
                    />
                    <span>{preset.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <form onSubmit={handleApplyCustom} className="flex flex-wrap items-center gap-2 shrink-0">
            <label htmlFor="custom-accent-hex" className="text-xs font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap">
              Accent
            </label>
            <input
              id="custom-accent-hex"
              type="text"
              value={customHex}
              onChange={(e) => setCustomHex(e.target.value)}
              placeholder="#2563EB"
              maxLength={7}
              className="w-24 rounded-lg border border-slate-200/90 bg-white/85 px-2.5 py-1.5 font-mono text-xs text-slate-900 shadow-[inset_0_1px_2px_rgba(15,23,42,0.06)] focus:border-blue-600 focus:bg-white focus:outline-none dark:border-white/15 dark:bg-slate-950/80 dark:text-slate-100"
            />
            <button
              type="submit"
              className="craft-btn-tactile rounded-lg bg-amber-400 px-3.5 py-1.5 text-xs font-bold text-slate-950 hover:bg-amber-300 whitespace-nowrap cursor-pointer"
              style={{ '--btn-depth': '#B45309' } as React.CSSProperties}
            >
              Apply Theme
            </button>
            <button
              type="button"
              onClick={handleCopyGlobalsCss}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white/85 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-[0_2px_0_rgba(148,163,184,0.22)] hover:bg-white active:translate-y-[1px] whitespace-nowrap cursor-pointer dark:border-white/15 dark:bg-slate-800/80 dark:text-slate-200"
            >
              {copiedCss ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  <span>Copied CSS</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy CSS</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
