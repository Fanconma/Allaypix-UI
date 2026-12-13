import React, { useState } from 'react';
import type { PreviewSize, PreviewVariant } from '../../utils/componentCatalog';
import { LiquidDropletSurface } from './LiquidDropletSurface';

interface DropletInputPreviewProps {
  value: string;
  onChange: (next: string) => void;
  variant: PreviewVariant;
  size: PreviewSize;
  disabled: boolean;
  previewDark: boolean;
  surfaceCardClass: string;
  mutedTextClass: string;
}

export function DropletInputPreview({
  value,
  onChange,
  variant,
  size,
  disabled,
  previewDark,
  surfaceCardClass,
  mutedTextClass,
}: DropletInputPreviewProps) {
  const [focused, setFocused] = useState(false);

  const hasError = value.trim().length > 0 && value.trim().length < 3;
  const active = focused || hasError;

  return (
    <div className={`w-full max-w-sm rounded-xl border p-4 space-y-2 ${surfaceCardClass}`}>
      <div className="flex items-center justify-between">
        <label
          htmlFor="preview-slug-input"
          className={`block text-xs font-bold ${previewDark ? 'text-slate-200' : 'text-slate-800'}`}
        >
          Project slug
        </label>
        <span className={`font-mono text-[10px] ${mutedTextClass}`}>app/[slug]</span>
      </div>

      <LiquidDropletSurface
        active={active}
        variant={variant}
        error={hasError}
        disabled={disabled}
        previewDark={previewDark}
        className="rounded-lg"
      >
        {({ onFocusCapture, onBlurCapture }) => (
          <input
            id="preview-slug-input"
            type="text"
            disabled={disabled}
            value={value}
            onFocus={() => {
              onFocusCapture();
              setFocused(true);
            }}
            onBlur={() => {
              onBlurCapture();
              setFocused(false);
            }}
            onChange={(e) => onChange(e.target.value)}
            placeholder="my-nextjs-app"
            className={`w-full bg-transparent px-3.5 font-mono focus:outline-none ${
              size === 'sm' ? 'py-1.5 text-xs' : size === 'lg' ? 'py-3 text-sm' : 'py-2 text-xs sm:text-sm'
            } ${
              previewDark ? 'text-white placeholder:text-slate-500' : 'text-slate-900 placeholder:text-slate-400'
            } ${disabled ? 'cursor-not-allowed' : ''}`}
          />
        )}
      </LiquidDropletSurface>

      {hasError ? (
        <p className="text-xs font-medium text-red-600">Slug must be at least 3 characters.</p>
      ) : (
        <p className={`font-mono text-[11px] ${mutedTextClass}`}>
          Route: app/{value || 'project'}/page.tsx
        </p>
      )}
    </div>
  );
}
