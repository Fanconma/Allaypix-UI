import React, { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronDown } from 'lucide-react';

export interface SelectMenuOption {
  value: string;
  label: string;
  hint?: string;
}

interface CraftSelectMenuProps {
  id?: string;
  ariaLabel?: string;
  value: string;
  options: SelectMenuOption[];
  onChange: (value: string) => void;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  bevel?: 'tactile' | 'crisp' | 'flat';
  forceDark?: boolean;
  className?: string;
}

export function CraftSelectMenu({
  id,
  ariaLabel,
  value,
  options,
  onChange,
  disabled = false,
  size = 'md',
  bevel = 'tactile',
  forceDark = false,
  className = '',
}: CraftSelectMenuProps) {
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listboxId = useId();

  const selectedIndex = Math.max(
    0,
    options.findIndex((opt) => opt.value === value)
  );
  const selectedOption = options[selectedIndex] || options[0];

  useEffect(() => {
    if (!open) return;
    setHighlightedIndex(selectedIndex);
    const handleOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open, selectedIndex]);

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled || options.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setHighlightedIndex(selectedIndex);
      } else {
        setHighlightedIndex((i) => (i + 1) % options.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setHighlightedIndex(selectedIndex);
      } else {
        setHighlightedIndex((i) => (i - 1 + options.length) % options.length);
      }
    } else if (e.key === 'Home' && open) {
      e.preventDefault();
      setHighlightedIndex(0);
    } else if (e.key === 'End' && open) {
      e.preventDefault();
      setHighlightedIndex(options.length - 1);
    } else if (e.key === 'Enter' && open) {
      e.preventDefault();
      const target = options[highlightedIndex];
      if (target) {
        onChange(target.value);
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
  };

  const sizeClasses =
    size === 'sm'
      ? 'px-3 py-1.5 text-xs'
      : size === 'lg'
      ? 'px-4 py-2.5 text-sm'
      : 'px-3.5 py-2 text-xs sm:text-sm';

  const bevelStyle =
    disabled || bevel === 'flat'
      ? ''
      : bevel === 'crisp'
      ? forceDark
        ? 'shadow-[0_2px_0_#1E293B]'
        : 'shadow-[0_2px_0_#CBD5E1] dark:shadow-[0_2px_0_#1E293B]'
      : forceDark
      ? 'shadow-[0_3px_0_#0F172A,0_8px_18px_-6px_rgba(2,6,23,0.6)] active:translate-y-[2px] active:shadow-none'
      : 'shadow-[0_3px_0_#CBD5E1,0_8px_18px_-6px_rgba(15,23,42,0.14)] active:translate-y-[2px] active:shadow-none dark:shadow-[0_3px_0_#0F172A,0_8px_18px_-6px_rgba(2,6,23,0.6)]';

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        aria-activedescendant={open && options[highlightedIndex] ? `${listboxId}-opt-${highlightedIndex}` : undefined}
        aria-label={ariaLabel}
        onKeyDown={handleTriggerKeyDown}
        onClick={() => !disabled && setOpen((prev) => !prev)}
        className={`relative flex w-full items-center justify-between gap-3 rounded-lg border font-semibold backdrop-blur-xl transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:focus-visible:outline-sky-400 ${sizeClasses} ${bevelStyle} ${
          forceDark
            ? 'border-white/15 bg-slate-900/75 text-slate-100 hover:border-sky-400/50'
            : 'border-slate-300/80 bg-white/80 text-slate-900 hover:border-blue-400/70 dark:border-white/15 dark:bg-slate-900/75 dark:text-slate-100 dark:hover:border-sky-400/50'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      >
        <span className="truncate">{selectedOption?.label}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 450, damping: 28 }}
          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] border ${
            forceDark
              ? 'border-white/10 bg-slate-800/90 text-slate-300'
              : 'border-slate-200/90 bg-slate-100/90 text-slate-500 dark:border-white/10 dark:bg-slate-800/90 dark:text-slate-300'
          }`}
        >
          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={listboxId}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            role="listbox"
            aria-label={ariaLabel || 'Options'}
            className={`absolute right-0 left-0 z-50 mt-2 flex max-h-68 flex-col gap-1 overflow-y-auto rounded-xl border p-2 backdrop-blur-2xl backdrop-saturate-150 ${
              forceDark
                ? 'border-white/20 bg-slate-900/96 text-slate-100 shadow-[0_4px_0_#020617,0_18px_36px_-8px_rgba(2,6,23,0.82)]'
                : 'border-slate-200/90 bg-white/96 text-slate-900 shadow-[0_4px_0_rgba(148,163,184,0.4),0_18px_36px_-8px_rgba(15,23,42,0.22)] dark:border-white/20 dark:bg-slate-900/96 dark:text-slate-100 dark:shadow-[0_4px_0_#020617,0_18px_36px_-8px_rgba(2,6,23,0.82)]'
            }`}
          >
            {options.map((opt, idx) => {
              const isSelected = opt.value === value;
              const isHighlighted = idx === highlightedIndex;
              return (
                <button
                  key={opt.value}
                  id={`${listboxId}-opt-${idx}`}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setHighlightedIndex(idx)}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                    triggerRef.current?.focus();
                  }}
                  className={`relative flex w-full items-center justify-between gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                    isSelected
                      ? forceDark
                        ? 'text-sky-300'
                        : 'text-blue-700 dark:text-sky-300'
                      : isHighlighted
                      ? forceDark
                        ? 'text-white'
                        : 'text-slate-900 dark:text-white'
                      : forceDark
                      ? 'text-slate-300'
                      : 'text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId={`${listboxId}-highlight`}
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className={`pointer-events-none absolute inset-0 rounded-lg ${
                        isSelected
                          ? forceDark
                            ? 'bg-blue-500/22'
                            : 'bg-blue-600/12 dark:bg-sky-400/18'
                          : forceDark
                          ? 'bg-white/10'
                          : 'bg-slate-900/6 dark:bg-white/10'
                      }`}
                    />
                  )}
                  <span className="relative z-10 truncate font-semibold">{opt.label}</span>
                  <div className="relative z-10 flex shrink-0 items-center gap-2">
                    {opt.hint && (
                      <motion.span
                        animate={{ x: isHighlighted ? -1 : 0 }}
                        transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                        className="font-mono text-[10px] opacity-65"
                      >
                        {opt.hint}
                      </motion.span>
                    )}
                    {isSelected && <Check className="h-3.5 w-3.5 text-blue-600 dark:text-sky-400" aria-hidden="true" />}
                  </div>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
