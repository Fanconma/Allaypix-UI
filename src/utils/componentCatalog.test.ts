import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COMBINED_SHOWCASES,
  COMPONENT_CATALOG,
  THEME_PRESETS,
  computeSnappedSegmentIndex,
  computeSwitchDragResult,
  darkenHexColor,
  filterCombinedShowcases,
  filterComponents,
  generateComponentTsx,
  generateThemeCss,
  type ComponentConfig,
} from './componentCatalog';

const defaultConfig: ComponentConfig = {
  variant: 'primary',
  size: 'md',
  bevel: 'tactile',
  disabled: false,
};

test('filterComponents returns all items for "all" and empty search', () => {
  const result = filterComponents(COMPONENT_CATALOG, 'all', '');
  assert.equal(result.length, COMPONENT_CATALOG.length);
});

test('filterComponents narrows results by category and search query', () => {
  const buttons = filterComponents(COMPONENT_CATALOG, 'buttons', '');
  assert.ok(buttons.length >= 3);
  assert.ok(buttons.every((item) => item.category === 'buttons'));

  const switchSearch = filterComponents(COMPONENT_CATALOG, 'all', 'Switch');
  assert.equal(switchSearch.length, 1);
  assert.equal(switchSearch[0].id, 'craft-switch');
});

test('filterComponents returns empty array for unmatched query', () => {
  const empty = filterComponents(COMPONENT_CATALOG, 'all', 'nonexistent-component-xyz');
  assert.equal(empty.length, 0);
});

test('generateComponentTsx reflects client directive, props, and disabled state', () => {
  const buttonItem = COMPONENT_CATALOG.find((c) => c.id === 'craft-button')!;
  const code = generateComponentTsx(buttonItem, {
    variant: 'emerald',
    size: 'lg',
    bevel: 'crisp',
    disabled: true,
  });

  assert.match(code, /^'use client';/);
  assert.match(code, /variant="emerald"/);
  assert.match(code, /size="lg"/);
  assert.match(code, /bevel="crisp"/);
  assert.match(code, /disabled/);
});

test('generateComponentTsx omits client directive for Server Safe components', () => {
  const cardItem = COMPONENT_CATALOG.find((c) => c.id === 'voxel-card')!;
  const code = generateComponentTsx(cardItem, defaultConfig);
  assert.doesNotMatch(code, /'use client'/);
  assert.match(code, /import \{ VoxelCard \}/);

  const articleItem = COMPONENT_CATALOG.find((c) => c.id === 'craft-article-card')!;
  const articleCode = generateComponentTsx(articleItem, defaultConfig);
  assert.doesNotMatch(articleCode, /'use client'/);
  assert.match(articleCode, /import \{ CraftArticleCard \}/);
});

test('catalog includes all 27 components with badge, popover, search, media, and complete a11y docs', () => {
  assert.equal(COMPONENT_CATALOG.length, 27);
  assert.ok(COMPONENT_CATALOG.some((c) => c.id === 'craft-search'));
  assert.ok(COMPONENT_CATALOG.some((c) => c.id === 'craft-image-button'));
  assert.ok(COMPONENT_CATALOG.some((c) => c.id === 'craft-media-card'));
  assert.ok(COMPONENT_CATALOG.some((c) => c.id === 'craft-article-card'));
  assert.ok(COMPONENT_CATALOG.some((c) => c.id === 'craft-badge'));
  assert.ok(COMPONENT_CATALOG.some((c) => c.id === 'craft-popover'));
  assert.ok(
    COMPONENT_CATALOG.every(
      (c) => c.a11y.role.length > 0 && c.a11y.keyboard.length > 0 && c.a11y.notes.length > 0
    )
  );
});

test('COMBINED_SHOWCASES and filterCombinedShowcases filter cleanly', () => {
  assert.equal(COMBINED_SHOWCASES.length, 4);
  assert.equal(filterCombinedShowcases(COMBINED_SHOWCASES, '').length, 4);
  const filtered = filterCombinedShowcases(COMBINED_SHOWCASES, 'Popover');
  assert.ok(filtered.length >= 2);
});

test('computeSnappedSegmentIndex maps drag offset to bounded segment index cleanly', () => {
  assert.equal(computeSnappedSegmentIndex(-20, 300, 3), 0);
  assert.equal(computeSnappedSegmentIndex(45, 300, 3), 0);
  assert.equal(computeSnappedSegmentIndex(150, 300, 3), 1);
  assert.equal(computeSnappedSegmentIndex(280, 300, 3), 2);
  assert.equal(computeSnappedSegmentIndex(420, 300, 3), 2);
  assert.equal(computeSnappedSegmentIndex(180, 250, 5), 3);
});

test('computeSwitchDragResult handles both click toggles and horizontal drag thresholds', () => {
  assert.equal(computeSwitchDragResult(0, 24, false), true);
  assert.equal(computeSwitchDragResult(2, 24, true), false);
  assert.equal(computeSwitchDragResult(18, 24, false), true);
  assert.equal(computeSwitchDragResult(6, 24, false), false);
  assert.equal(computeSwitchDragResult(-18, 24, true), false);
  assert.equal(computeSwitchDragResult(-6, 24, true), true);
});

test('darkenHexColor computes darker tactile bevel colors cleanly', () => {
  assert.equal(darkenHexColor('#2563EB', 0.6), '#163B8D');
  assert.equal(darkenHexColor('invalid', 0.6), '#172E7A');
});

test('generateThemeCss outputs valid CSS variables for AllayPix-UI', () => {
  const preset = THEME_PRESETS[1];
  const css = generateThemeCss(preset);
  assert.match(css, /AllayPix-UI/);
  assert.match(css, /@import "tailwindcss";/);
  assert.match(css, new RegExp(`--craft-accent: ${preset.accent};`));
  assert.match(css, new RegExp(`--craft-radius: ${preset.radius};`));
});
