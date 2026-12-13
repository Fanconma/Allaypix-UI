import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookOpen, Layers, Moon, Palette, Search, Sun, X } from 'lucide-react';
import {
  CATEGORY_TILES,
  COMBINED_SHOWCASES,
  COMPONENT_CATALOG,
  filterCombinedShowcases,
  filterComponents,
  type CombinedShowcaseItem,
  type UIComponentItem,
} from '../utils/componentCatalog';

export type DocsRoute =
  | { type: 'overview' }
  | { type: 'tokens' }
  | { type: 'component'; id: string }
  | { type: 'showcase'; id: string };

interface DocsSidebarProps {
  route: DocsRoute;
  onSelectRoute: (route: DocsRoute) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  isDark: boolean;
  onToggleDark: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function DocsSidebar({
  route,
  onSelectRoute,
  searchQuery,
  onSearchChange,
  isDark,
  onToggleDark,
  mobileOpen,
  onCloseMobile,
}: DocsSidebarProps) {
  const [searchFocused, setSearchFocused] = useState(false);

  const filteredComponents = filterComponents(COMPONENT_CATALOG, 'all', searchQuery);
  const filteredShowcases = filterCombinedShowcases(COMBINED_SHOWCASES, searchQuery);

  const navigate = (next: DocsRoute) => {
    onSelectRoute(next);
    onCloseMobile();
  };

  const renderSidebarBody = (idPrefix: string) => (
    <div className="flex min-h-0 flex-1 flex-col">
      {/* Silky Sidebar Search + Theme Toggle */}
      <div className="shrink-0 space-y-2.5 border-b border-slate-200/70 pb-4 dark:border-white/10">
        <motion.div
          animate={{
            borderColor: searchFocused
              ? 'var(--craft-accent)'
              : isDark
              ? 'rgba(255,255,255,0.14)'
              : 'rgba(203,213,225,0.9)',
            boxShadow: searchFocused ? '0 0 0 3px rgba(37,99,235,0.16)' : 'none',
          }}
          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          className="flex items-center gap-2 rounded-xl border bg-white/85 px-3 py-2 backdrop-blur-md dark:bg-slate-900/80"
        >
          <Search
            className={`h-3.5 w-3.5 shrink-0 transition-colors ${
              searchFocused ? 'text-(--craft-accent)' : 'text-slate-400'
            }`}
            aria-hidden="true"
          />
          <label htmlFor={`${idPrefix}-sidebar-search`} className="sr-only">
            Filter components and showcases
          </label>
          <input
            id={`${idPrefix}-sidebar-search`}
            type="text"
            value={searchQuery}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search components..."
            className="w-full min-w-0 bg-transparent text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100 dark:placeholder:text-slate-500"
          />
          <AnimatePresence>
            {searchQuery && (
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.14 }}
                aria-label="Clear filter"
                onClick={() => onSearchChange('')}
                className="rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>

        <button
          type="button"
          onClick={onToggleDark}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="flex w-full items-center justify-between rounded-xl border border-slate-200/80 bg-white/75 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-white cursor-pointer transition-colors dark:border-white/12 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-blue-600"
        >
          <span className="flex items-center gap-2">
            {isDark ? (
              <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
            )}
            <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
          </span>
          <span className="font-mono text-[10px] text-slate-400">Theme</span>
        </button>
      </div>

      {/* Navigation Tree (Scrollable cleanly inside sticky sidebar) */}
      <nav
        aria-label="Documentation Navigation"
        className="craft-scrollbar min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain pt-4 pr-2 pb-6"
      >
        {/* Guide & Tokens */}
        <div>
          <div className="px-2.5 pb-1.5 text-[11px] font-bold tracking-wider text-slate-400 uppercase dark:text-slate-500">
            Documentation
          </div>
          <ul className="space-y-0.5">
            <li>
              <button
                type="button"
                onClick={() => navigate({ type: 'overview' })}
                aria-current={route.type === 'overview' ? 'page' : undefined}
                className={`relative flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 ${
                  route.type === 'overview'
                    ? 'bg-blue-600/10 text-blue-700 dark:bg-sky-400/15 dark:text-sky-300'
                    : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Overview</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigate({ type: 'tokens' })}
                aria-current={route.type === 'tokens' ? 'page' : undefined}
                className={`relative flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 ${
                  route.type === 'tokens'
                    ? 'bg-blue-600/10 text-blue-700 dark:bg-sky-400/15 dark:text-sky-300'
                    : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
                }`}
              >
                <Palette className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Theme Tokens</span>
              </button>
            </li>
          </ul>
        </div>

        {/* Section 1: 结合展示 (Combined Showcases) */}
        <div>
          <div className="flex items-center justify-between px-2.5 pb-1.5">
            <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase dark:text-slate-500">
              结合展示 · Showcases
            </span>
            <span className="font-mono text-[10px] text-slate-400 tabular-nums">
              {filteredShowcases.length}
            </span>
          </div>
          {filteredShowcases.length === 0 ? (
            <p className="px-2.5 text-[11px] text-slate-400">No matching showcases</p>
          ) : (
            <ul className="space-y-0.5">
              {filteredShowcases.map((sc: CombinedShowcaseItem) => {
                const active = route.type === 'showcase' && route.id === sc.id;
                return (
                  <li key={sc.id}>
                    <button
                      type="button"
                      onClick={() => navigate({ type: 'showcase', id: sc.id })}
                      aria-current={active ? 'page' : undefined}
                      className={`relative flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 ${
                        active
                          ? 'bg-amber-400/20 font-semibold text-amber-900 dark:bg-amber-400/15 dark:text-amber-300'
                          : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
                      }`}
                    >
                      <Layers className="h-3.5 w-3.5 shrink-0 opacity-75" aria-hidden="true" />
                      <span className="truncate">{sc.title}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Section 2: 组件 (Components grouped by category) */}
        <div>
          <div className="flex items-center justify-between px-2.5 pb-1.5">
            <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase dark:text-slate-500">
              组件 · Components
            </span>
            <span className="font-mono text-[10px] text-slate-400 tabular-nums">
              {filteredComponents.length}
            </span>
          </div>

          {filteredComponents.length === 0 ? (
            <p className="px-2.5 text-[11px] text-slate-400">No matching components</p>
          ) : (
            <div className="space-y-4">
              {CATEGORY_TILES.map((cat) => {
                const groupItems = filteredComponents.filter((c) => c.category === cat.id);
                if (groupItems.length === 0) return null;
                return (
                  <div key={cat.id}>
                    <div className="px-2.5 pb-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {cat.title}
                    </div>
                    <ul className="space-y-0.5">
                      {groupItems.map((item: UIComponentItem) => {
                        const active = route.type === 'component' && route.id === item.id;
                        return (
                          <li key={item.id}>
                            <button
                              type="button"
                              onClick={() => navigate({ type: 'component', id: item.id })}
                              aria-current={active ? 'page' : undefined}
                              className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 ${
                                active
                                  ? 'bg-blue-600/12 font-semibold text-blue-700 dark:bg-sky-400/15 dark:text-sky-300'
                                  : 'font-medium text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
                              }`}
                            >
                              <span className="truncate">{item.name}</span>
                              {active && (
                                <span
                                  aria-hidden="true"
                                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-(--craft-accent)"
                                />
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Left Sidebar */}
      <aside
        aria-label="Component Documentation Sidebar"
        className="hidden lg:block w-[264px] shrink-0"
      >
        <div className="sticky top-22 flex max-h-[calc(100vh-6.5rem)] flex-col overflow-hidden allay-glass rounded-2xl border border-white/75 p-4 dark:border-white/12">
          {renderSidebarBody('desktop')}
        </div>
      </aside>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex lg:hidden bg-slate-950/50 backdrop-blur-xs"
            onClick={onCloseMobile}
          >
            <motion.aside
              aria-label="Mobile Documentation Sidebar"
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-72 flex-col border-r border-slate-200 bg-white/95 p-4 backdrop-blur-xl dark:border-white/12 dark:bg-slate-950/95"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                  AllayPix-UI Docs
                </span>
                <button
                  type="button"
                  aria-label="Close sidebar"
                  onClick={onCloseMobile}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              {renderSidebarBody('mobile')}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
