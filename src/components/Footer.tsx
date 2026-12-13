import React from 'react';
import { VoxelLogoMark } from './VoxelIcons';
import type { DocsRoute } from './DocsSidebar';

interface FooterProps {
  onSelectRoute: (route: DocsRoute) => void;
}

export function Footer({ onSelectRoute }: FooterProps) {
  const links: Array<{ label: string; route: DocsRoute }> = [
    { label: 'Overview', route: { type: 'overview' } },
    { label: 'Components', route: { type: 'component', id: 'craft-button' } },
    { label: 'Showcases', route: { type: 'showcase', id: 'deploy-console' } },
    { label: 'Theme Tokens', route: { type: 'tokens' } },
  ];

  return (
    <footer className="border-t border-slate-200/80 bg-white/75 py-8 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/75">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-6">
          <a
            href="#overview"
            onClick={(e) => {
              e.preventDefault();
              onSelectRoute({ type: 'overview' });
            }}
            className="flex items-center gap-2 text-sm font-extrabold tracking-tight text-slate-900 dark:text-white"
          >
            <VoxelLogoMark className="h-5 w-5" />
            <span>AllayPix-UI</span>
          </a>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-5 text-xs text-slate-500 dark:text-slate-400">
            {links.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => onSelectRoute(item.route)}
                className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          AllayPix-UI for Next.js App Router · Tailwind CSS v4 · WAI-ARIA Ready · MIT License
        </p>
      </div>
    </footer>
  );
}
