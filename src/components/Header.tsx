import React from 'react';
import { Menu, X } from 'lucide-react';
import { VoxelLogoMark } from './VoxelIcons';
import type { DocsRoute } from './DocsSidebar';

interface HeaderProps {
  route: DocsRoute;
  onSelectRoute: (route: DocsRoute) => void;
  mobileSidebarOpen: boolean;
  onToggleMobileSidebar: () => void;
}

export function Header({
  route,
  onSelectRoute,
  mobileSidebarOpen,
  onToggleMobileSidebar,
}: HeaderProps) {
  const navItems: Array<{ label: string; active: boolean; nextRoute: DocsRoute }> = [
    {
      label: 'Overview',
      active: route.type === 'overview',
      nextRoute: { type: 'overview' },
    },
    {
      label: 'Components',
      active: route.type === 'component',
      nextRoute: { type: 'component', id: 'craft-button' },
    },
    {
      label: 'Showcases',
      active: route.type === 'showcase',
      nextRoute: { type: 'showcase', id: 'deploy-console' },
    },
    {
      label: 'Tokens',
      active: route.type === 'tokens',
      nextRoute: { type: 'tokens' },
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-white/78 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_4px_20px_-8px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-slate-950/75 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            onSelectRoute({ type: 'overview' });
          }}
          className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 dark:text-white rounded-md"
        >
          <VoxelLogoMark className="w-7 h-7 shrink-0" />
          <span>AllayPix-UI</span>
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7 text-sm font-medium">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              aria-current={item.active ? 'page' : undefined}
              onClick={() => onSelectRoute(item.nextRoute)}
              className={`whitespace-nowrap shrink-0 py-1 cursor-pointer transition-colors ${
                item.active
                  ? 'font-bold text-(--craft-accent) underline underline-offset-8 decoration-2'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile docs sidebar drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onSelectRoute({ type: 'component', id: 'craft-switch' })}
            className="craft-btn-tactile hidden sm:inline-flex items-center justify-center rounded-lg bg-(--craft-accent) px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
            style={{ '--btn-depth': 'var(--craft-accent-depth)' } as React.CSSProperties}
          >
            Open Playground
          </button>

          <button
            type="button"
            aria-label={mobileSidebarOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileSidebarOpen}
            onClick={onToggleMobileSidebar}
            className="inline-flex lg:hidden items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-900 min-h-[40px] min-w-[40px]"
          >
            {mobileSidebarOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
