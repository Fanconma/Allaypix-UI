/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import {
  COMBINED_SHOWCASES,
  COMPONENT_CATALOG,
  THEME_PRESETS,
  type ComponentCategory,
  type ComponentConfig,
  type ThemePreset,
} from './utils/componentCatalog';
import { Header } from './components/Header';
import { DocsSidebar, type DocsRoute } from './components/DocsSidebar';
import { DocsOverviewPage } from './components/DocsOverviewPage';
import { ComponentDocsView } from './components/ComponentDocsView';
import { CombinedShowcaseView } from './components/showcase/CombinedShowcaseView';
import { Footer } from './components/Footer';

function parseHashToRoute(): DocsRoute {
  if (typeof window === 'undefined') return { type: 'component', id: COMPONENT_CATALOG[0].id };
  const hash = window.location.hash.replace(/^#/, '');
  if (hash === 'overview') return { type: 'overview' };
  if (hash === 'tokens') return { type: 'tokens' };
  if (hash.startsWith('component/')) {
    const id = hash.slice('component/'.length);
    if (COMPONENT_CATALOG.some((c) => c.id === id)) {
      return { type: 'component', id };
    }
  }
  if (hash.startsWith('showcase/')) {
    const id = hash.slice('showcase/'.length);
    if (COMBINED_SHOWCASES.some((s) => s.id === id)) {
      return { type: 'showcase', id };
    }
  }
  return { type: 'component', id: COMPONENT_CATALOG[0].id };
}

function routeToHash(route: DocsRoute): string {
  if (route.type === 'overview') return '#overview';
  if (route.type === 'tokens') return '#tokens';
  if (route.type === 'component') return `#component/${route.id}`;
  return `#showcase/${route.id}`;
}

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [route, setRoute] = useState<DocsRoute>(() => parseHashToRoute());
  const [activePreset, setActivePreset] = useState<ThemePreset>(THEME_PRESETS[0]);
  const [config, setConfig] = useState<ComponentConfig>({
    variant: 'primary',
    size: 'md',
    bevel: 'tactile',
    disabled: false,
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--craft-accent', activePreset.accent);
    root.style.setProperty('--craft-accent-hover', activePreset.accentHover);
    root.style.setProperty('--craft-accent-depth', activePreset.accentDepth);
    root.style.setProperty('--craft-emerald', activePreset.emerald);
    root.style.setProperty('--craft-emerald-depth', activePreset.emeraldDepth);
    root.style.setProperty('--craft-amber', activePreset.amber);
    root.style.setProperty('--craft-amber-depth', activePreset.amberDepth);
    root.style.setProperty('--craft-radius', activePreset.radius);
    root.style.setProperty('--craft-bevel', activePreset.bevel);
  }, [activePreset]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashToRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateRoute = (next: DocsRoute) => {
    setRoute(next);
    const targetHash = routeToHash(next);
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategoryFirst = (category: Exclude<ComponentCategory, 'all'>) => {
    const first = COMPONENT_CATALOG.find((c) => c.category === category);
    if (first) {
      navigateRoute({ type: 'component', id: first.id });
    }
  };

  const selectedComponent =
    route.type === 'component'
      ? COMPONENT_CATALOG.find((c) => c.id === route.id) || COMPONENT_CATALOG[0]
      : COMPONENT_CATALOG[0];

  const selectedShowcase =
    route.type === 'showcase'
      ? COMBINED_SHOWCASES.find((s) => s.id === route.id) || COMBINED_SHOWCASES[0]
      : COMBINED_SHOWCASES[0];

  const viewKey =
    route.type === 'component'
      ? `component-${selectedComponent.id}`
      : route.type === 'showcase'
      ? `showcase-${selectedShowcase.id}`
      : route.type;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[radial-gradient(ellipse_at_top_left,_rgba(125,211,252,0.16),_transparent_45%),radial-gradient(ellipse_at_top_right,_rgba(251,191,36,0.10),_transparent_40%)] bg-[#F4F7FB] text-slate-900 dark:bg-[radial-gradient(ellipse_at_top_left,_rgba(56,189,248,0.12),_transparent_45%),radial-gradient(ellipse_at_top_right,_rgba(37,99,235,0.12),_transparent_40%)] dark:bg-[#090F1D] dark:text-slate-100">
        {/* Keyboard accessibility skip-to-content link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-(--craft-accent) focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

        <Header
          route={route}
          onSelectRoute={navigateRoute}
          mobileSidebarOpen={mobileSidebarOpen}
          onToggleMobileSidebar={() => setMobileSidebarOpen((v) => !v)}
        />

        {/* Two-column standard UI Docs Shell (Left Sidebar Navbar + Right Detail View) */}
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 items-start gap-8 px-4 py-7 sm:px-6 lg:px-8">
          <DocsSidebar
            route={route}
            onSelectRoute={navigateRoute}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            isDark={isDark}
            onToggleDark={() => setIsDark((prev) => !prev)}
            mobileOpen={mobileSidebarOpen}
            onCloseMobile={() => setMobileSidebarOpen(false)}
          />

          <main id="main-content" tabIndex={-1} className="min-w-0 flex-1 focus:outline-none">
            <AnimatePresence mode="wait">
              <motion.div
                key={viewKey}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              >
                {route.type === 'overview' || route.type === 'tokens' ? (
                  <DocsOverviewPage
                    focusTokens={route.type === 'tokens'}
                    activePreset={activePreset}
                    onApplyPreset={setActivePreset}
                    onSelectCategoryFirst={handleSelectCategoryFirst}
                    onSelectComponent={(id) => navigateRoute({ type: 'component', id })}
                    onSelectShowcase={(id) => navigateRoute({ type: 'showcase', id })}
                  />
                ) : route.type === 'showcase' ? (
                  <CombinedShowcaseView
                    showcase={selectedShowcase}
                    isDark={isDark}
                    onInspectComponent={(id) => navigateRoute({ type: 'component', id })}
                  />
                ) : (
                  <ComponentDocsView
                    component={selectedComponent}
                    config={config}
                    onUpdateConfig={setConfig}
                    onSelectComponent={(id) => navigateRoute({ type: 'component', id })}
                    isDark={isDark}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>

        <Footer onSelectRoute={navigateRoute} />
      </div>
    </MotionConfig>
  );
}
