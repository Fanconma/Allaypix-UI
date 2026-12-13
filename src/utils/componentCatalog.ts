export type ComponentCategory =
  | 'all'
  | 'buttons'
  | 'inputs'
  | 'navigation'
  | 'feedback'
  | 'data'
  | 'layout';

export type PreviewVariant = 'primary' | 'emerald' | 'amber' | 'neutral';
export type PreviewSize = 'sm' | 'md' | 'lg';
export type BevelStyle = 'crisp' | 'tactile' | 'flat';

export interface ComponentConfig {
  variant: PreviewVariant;
  size: PreviewSize;
  bevel: BevelStyle;
  disabled: boolean;
}

export interface UIComponentItem {
  id: string;
  name: string;
  category: Exclude<ComponentCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  runtime: 'Client Component' | 'Server Safe';
  installCount: string;
  author: string;
  importPath: string;
  supportsVariant: boolean;
  supportsSize: boolean;
  supportsBevel: boolean;
  supportsDisabled: boolean;
  a11y: {
    role: string;
    keyboard: string[];
    notes: string;
  };
  propsDoc: Array<{
    prop: string;
    type: string;
    defaultValue: string;
    description: string;
  }>;
}

export interface CombinedShowcaseItem {
  id: string;
  title: string;
  subtitle: string;
  routeHint: string;
  category: string;
  componentsUsed: string[];
  summary: string;
  code: string;
}

export interface CategoryTile {
  id: Exclude<ComponentCategory, 'all'>;
  title: string;
  subtitle: string;
  gradientClass: string;
  accentColor: string;
  count: number;
}

export interface ThemePreset {
  id: string;
  name: string;
  accent: string;
  accentHover: string;
  accentDepth: string;
  emerald: string;
  emeraldDepth: string;
  amber: string;
  amberDepth: string;
  radius: string;
  bevel: string;
  swatchLabel: string;
}

export interface NextjsBlockItem {
  id: string;
  title: string;
  subtitle: string;
  routeHint: string;
  complexity: string;
  stepsCount: number;
  category: string;
  code: string;
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'cobalt-craft',
    name: 'Cobalt Craft',
    accent: '#2563EB',
    accentHover: '#1D4ED8',
    accentDepth: '#172E7A',
    emerald: '#22C55E',
    emeraldDepth: '#15803D',
    amber: '#FBBF24',
    amberDepth: '#B45309',
    radius: '0.625rem',
    bevel: '4px',
    swatchLabel: 'Allay Blueprint',
  },
  {
    id: 'diamond-ore',
    name: 'Diamond Ore',
    accent: '#0284C7',
    accentHover: '#0369A1',
    accentDepth: '#075985',
    emerald: '#10B981',
    emeraldDepth: '#047857',
    amber: '#F59E0B',
    amberDepth: '#B45309',
    radius: '0.5rem',
    bevel: '3px',
    swatchLabel: 'Crisp Cyan',
  },
  {
    id: 'overworld-moss',
    name: 'Overworld Moss',
    accent: '#16A34A',
    accentHover: '#15803D',
    accentDepth: '#166534',
    emerald: '#22C55E',
    emeraldDepth: '#15803D',
    amber: '#EAB308',
    amberDepth: '#A16207',
    radius: '0.5rem',
    bevel: '4px',
    swatchLabel: 'Meadow Green',
  },
  {
    id: 'redstone-spark',
    name: 'Redstone Ember',
    accent: '#DC2626',
    accentHover: '#B91C1C',
    accentDepth: '#991B1B',
    emerald: '#16A34A',
    emeraldDepth: '#166534',
    amber: '#F59E0B',
    amberDepth: '#B45309',
    radius: '0.375rem',
    bevel: '3px',
    swatchLabel: 'High Contrast',
  },
  {
    id: 'amethyst-slate',
    name: 'Amethyst Slate',
    accent: '#4F46E5',
    accentHover: '#4338CA',
    accentDepth: '#3730A3',
    emerald: '#10B981',
    emeraldDepth: '#047857',
    amber: '#FBBF24',
    amberDepth: '#D97706',
    radius: '0.75rem',
    bevel: '2px',
    swatchLabel: 'Soft Modern',
  },
];

export const CATEGORY_TILES: CategoryTile[] = [
  {
    id: 'buttons',
    title: 'Buttons',
    subtitle: 'Tactile & media actions',
    gradientClass: 'from-rose-100 via-pink-100 to-rose-200 dark:from-rose-950 dark:via-rose-950/90 dark:to-pink-950/80',
    accentColor: '#E11D48',
    count: 3,
  },
  {
    id: 'inputs',
    title: 'Inputs & Forms',
    subtitle: 'Search, fields & switches',
    gradientClass: 'from-amber-100 via-yellow-100 to-amber-200 dark:from-amber-950 dark:via-amber-950/90 dark:to-yellow-950/80',
    accentColor: '#D97706',
    count: 6,
  },
  {
    id: 'navigation',
    title: 'Navigation',
    subtitle: 'Tabs, hotbars & pagination',
    gradientClass: 'from-emerald-100 via-green-100 to-emerald-200 dark:from-emerald-950 dark:via-emerald-950/90 dark:to-green-950/80',
    accentColor: '#16A34A',
    count: 4,
  },
  {
    id: 'feedback',
    title: 'Dialogs & Alerts',
    subtitle: 'Popovers, toasts & modals',
    gradientClass: 'from-sky-100 via-cyan-100 to-blue-200 dark:from-sky-950 dark:via-sky-950/90 dark:to-blue-950/80',
    accentColor: '#0284C7',
    count: 6,
  },
  {
    id: 'data',
    title: 'Data Display',
    subtitle: 'Tables, badges & avatars',
    gradientClass: 'from-indigo-100 via-blue-100 to-violet-200 dark:from-indigo-950 dark:via-indigo-950/90 dark:to-violet-950/80',
    accentColor: '#2563EB',
    count: 4,
  },
  {
    id: 'layout',
    title: 'Cards & Accordions',
    subtitle: 'Media, article & panel cards',
    gradientClass: 'from-teal-100 via-cyan-100 to-emerald-200 dark:from-teal-950 dark:via-teal-950/90 dark:to-emerald-950/80',
    accentColor: '#0D9488',
    count: 4,
  },
];

export const COMPONENT_CATALOG: UIComponentItem[] = [
  {
    id: 'craft-button',
    name: 'CraftButton',
    category: 'buttons',
    categoryLabel: 'Buttons',
    summary: 'Primary action button with crisp 2–4px tactile press bevel, pointer drag spring, and Next.js Server Action compatibility.',
    runtime: 'Client Component',
    installCount: '1.8M',
    author: 'AllayPix Core',
    importPath: '@/components/ui/craft-button',
    supportsVariant: true,
    supportsSize: true,
    supportsBevel: true,
    supportsDisabled: true,
    a11y: {
      role: 'button',
      keyboard: ['Enter / Space activates action', 'Tab moves focus cleanly with 2px focus-visible ring'],
      notes: 'Uses native <button> semantics, respects disabled state without swallowing focus cues, and honors prefers-reduced-motion.',
    },
    propsDoc: [
      { prop: 'variant', type: "'primary' | 'emerald' | 'amber' | 'neutral'", defaultValue: "'primary'", description: 'Controls surface hue and bottom bevel depth.' },
      { prop: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Adjusts padding and font scale.' },
      { prop: 'bevel', type: "'crisp' | 'tactile' | 'flat'", defaultValue: "'tactile'", description: 'Sets pixel-stepped 3D press depth.' },
      { prop: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Disables click interaction and flattens shadow.' },
    ],
  },
  {
    id: 'craft-image-button',
    name: 'CraftImageButton',
    category: 'buttons',
    categoryLabel: 'Buttons',
    summary: 'Tactile voxel-bevel button paired with a framed preview image, caption, and spring press/drag feedback.',
    runtime: 'Client Component',
    installCount: '580K',
    author: 'AllayPix Core',
    importPath: '@/components/ui/craft-image-button',
    supportsVariant: true,
    supportsSize: true,
    supportsBevel: true,
    supportsDisabled: true,
    a11y: {
      role: 'button',
      keyboard: ['Enter / Space triggers action', 'Tab focuses full button container'],
      notes: 'Decorative or redundant thumbnails provide descriptive alt text or aria-hidden fallback; zero broken image states.',
    },
    propsDoc: [
      { prop: 'imageSrc', type: 'string', defaultValue: "''", description: 'Square thumbnail rendered inside the button frame.' },
      { prop: 'label', type: 'string', defaultValue: "''", description: 'Primary button action title.' },
      { prop: 'caption', type: 'string', defaultValue: 'undefined', description: 'Optional secondary descriptor.' },
    ],
  },
  {
    id: 'voxel-icon-button',
    name: 'VoxelActionGroup',
    category: 'buttons',
    categoryLabel: 'Buttons',
    summary: 'Segmented split action bar supporting both direct clicks and smooth horizontal drag-to-snap selection.',
    runtime: 'Client Component',
    installCount: '640K',
    author: 'AllayPix Core',
    importPath: '@/components/ui/voxel-action-group',
    supportsVariant: true,
    supportsSize: true,
    supportsBevel: true,
    supportsDisabled: true,
    a11y: {
      role: 'group + button[aria-current]',
      keyboard: ['Tab steps across mode buttons', 'Enter / Space selects mode'],
      notes: 'Pointer drag never blocks keyboard click activation; active segment is announced via aria-current.',
    },
    propsDoc: [
      { prop: 'variant', type: "'primary' | 'emerald' | 'amber' | 'neutral'", defaultValue: "'primary'", description: 'Highlights active split segment.' },
      { prop: 'bevel', type: "'crisp' | 'tactile' | 'flat'", defaultValue: "'crisp'", description: 'Controls outer container stepped border.' },
    ],
  },
  {
    id: 'craft-search',
    name: 'CraftSearchBar',
    category: 'inputs',
    categoryLabel: 'Inputs & Forms',
    summary: 'Liquid Glass search bar with silky focus expansion, keyboard suggestion navigation, and smooth clear transition.',
    runtime: 'Client Component',
    installCount: '1.1M',
    author: 'AllayPix Forms',
    importPath: '@/components/ui/craft-search-bar',
    supportsVariant: true,
    supportsSize: true,
    supportsBevel: true,
    supportsDisabled: true,
    a11y: {
      role: 'combobox / searchbox',
      keyboard: ['ArrowDown / ArrowUp navigates suggestions', 'Enter applies highlighted item', 'Escape closes popover'],
      notes: 'Paired with explicit aria-label, accessible Clear button, and aria-activedescendant / aria-expanded states.',
    },
    propsDoc: [
      { prop: 'value', type: 'string', defaultValue: "''", description: 'Controlled search query value.' },
      { prop: 'suggestions', type: 'string[]', defaultValue: '[]', description: 'Quick-complete suggestions list.' },
      { prop: 'shortcut', type: 'string', defaultValue: "'⌘K'", description: 'Right-aligned keyboard hint.' },
    ],
  },
  {
    id: 'craft-input',
    name: 'CraftInput',
    category: 'inputs',
    categoryLabel: 'Inputs & Forms',
    summary: 'Accessible text field with liquid-droplet variant focus fill, inline validation, and clear focus ring.',
    runtime: 'Client Component',
    installCount: '1.4M',
    author: 'AllayPix Forms',
    importPath: '@/components/ui/craft-input',
    supportsVariant: true,
    supportsSize: true,
    supportsBevel: false,
    supportsDisabled: true,
    a11y: {
      role: 'textbox',
      keyboard: ['Tab focuses input', 'Standard text editing and validation announcements'],
      notes: 'Linked via htmlFor/id label association; validation errors link via aria-invalid and aria-describedby.',
    },
    propsDoc: [
      { prop: 'label', type: 'string', defaultValue: "''", description: 'Visible form label linked via htmlFor.' },
      { prop: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Adjusts input height and text scale.' },
      { prop: 'error', type: 'string', defaultValue: 'undefined', description: 'Displays accessible inline validation message.' },
    ],
  },
  {
    id: 'craft-switch',
    name: 'CraftSwitch',
    category: 'inputs',
    categoryLabel: 'Inputs & Forms',
    summary: 'Silky draggable voxel-thumb toggle switch with smooth color interpolation, clean surfaces, and WAI-ARIA role="switch".',
    runtime: 'Client Component',
    installCount: '980K',
    author: 'AllayPix Forms',
    importPath: '@/components/ui/craft-switch',
    supportsVariant: true,
    supportsSize: true,
    supportsBevel: true,
    supportsDisabled: true,
    a11y: {
      role: 'switch',
      keyboard: ['Space / Enter toggles checked state', 'Tab focuses switch button'],
      notes: 'Supports both horizontal pointer dragging and click/keyboard toggling while keeping clean aria-checked state synced.',
    },
    propsDoc: [
      { prop: 'checked', type: 'boolean', defaultValue: 'false', description: 'Controlled toggle state.' },
      { prop: 'variant', type: "'primary' | 'emerald' | 'amber' | 'neutral'", defaultValue: "'emerald'", description: 'Active track color.' },
      { prop: 'label', type: 'string', defaultValue: "''", description: 'Accessible label paired beside the switch.' },
    ],
  },
  {
    id: 'craft-select',
    name: 'CraftSelect',
    category: 'inputs',
    categoryLabel: 'Inputs & Forms',
    summary: 'Keyboard-navigable Liquid Glass dropdown selector with spacious option rows, smooth spring panel, and focus ring.',
    runtime: 'Client Component',
    installCount: '720K',
    author: 'AllayPix Forms',
    importPath: '@/components/ui/craft-select',
    supportsVariant: false,
    supportsSize: true,
    supportsBevel: true,
    supportsDisabled: true,
    a11y: {
      role: 'button[aria-haspopup="listbox"] + listbox',
      keyboard: ['ArrowDown / ArrowUp moves active option', 'Home / End jumps to edges', 'Enter selects, Escape closes'],
      notes: 'Tracks aria-expanded, aria-selected, and returns focus cleanly to trigger button on Escape.',
    },
    propsDoc: [
      { prop: 'options', type: 'Array<{ value: string; label: string }>', defaultValue: '[]', description: 'Selectable menu items.' },
      { prop: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Control height.' },
    ],
  },
  {
    id: 'craft-checkbox-group',
    name: 'CraftCheckboxGroup',
    category: 'inputs',
    categoryLabel: 'Inputs & Forms',
    summary: 'Multi-select checkboxes with silky SVG path-draw checkmarks, indeterminate Select-All state, and spring micro-feedback.',
    runtime: 'Client Component',
    installCount: '740K',
    author: 'AllayPix Forms',
    importPath: '@/components/ui/craft-checkbox-group',
    supportsVariant: true,
    supportsSize: true,
    supportsBevel: true,
    supportsDisabled: true,
    a11y: {
      role: 'group + checkbox[aria-checked]',
      keyboard: ['Space / Enter toggles option', 'Tab moves sequentially across items'],
      notes: 'Parent toggle uses aria-checked="mixed" when partially checked; disabled state prevents interaction cleanly.',
    },
    propsDoc: [
      { prop: 'options', type: 'CheckboxOption[]', defaultValue: '[]', description: 'Checkable items with optional descriptions.' },
      { prop: 'variant', type: "'primary' | 'emerald' | 'amber' | 'neutral'", defaultValue: "'primary'", description: 'Checked box fill color.' },
    ],
  },
  {
    id: 'craft-dropzone',
    name: 'CraftFileDropzone',
    category: 'inputs',
    categoryLabel: 'Inputs & Forms',
    summary: 'Interactive file upload zone for Next.js Server Actions with animated queue entries and accessible remove actions.',
    runtime: 'Client Component',
    installCount: '520K',
    author: 'AllayPix Forms',
    importPath: '@/components/ui/craft-file-dropzone',
    supportsVariant: true,
    supportsSize: false,
    supportsBevel: true,
    supportsDisabled: true,
    a11y: {
      role: 'button + list',
      keyboard: ['Enter / Space triggers file picker or sample upload', 'Tab reaches per-file Remove buttons'],
      notes: 'Every remove button has an explicit unique aria-label naming the file.',
    },
    propsDoc: [
      { prop: 'accept', type: 'string', defaultValue: "'.png,.jpg,.json'", description: 'Allowed file extensions.' },
      { prop: 'maxFiles', type: 'number', defaultValue: '4', description: 'Maximum queued uploads.' },
    ],
  },
  {
    id: 'craft-tabs',
    name: 'CraftTabs',
    category: 'navigation',
    categoryLabel: 'Navigation',
    summary: 'Segmented navigation tabs with draggable indicator pill and silky ResizeObserver height transitions for variable text.',
    runtime: 'Client Component',
    installCount: '1.1M',
    author: 'AllayPix Nav',
    importPath: '@/components/ui/craft-tabs',
    supportsVariant: true,
    supportsSize: true,
    supportsBevel: true,
    supportsDisabled: false,
    a11y: {
      role: 'tablist / tab / tabpanel',
      keyboard: ['ArrowLeft / ArrowRight cycles tabs', 'Home / End jumps to first or last tab'],
      notes: 'Synchronizes aria-selected and aria-controls between tab triggers and smoothly measured tabpanel.',
    },
    propsDoc: [
      { prop: 'items', type: 'TabItem[]', defaultValue: '[]', description: 'List of tab labels and panel keys.' },
      { prop: 'variant', type: "'primary' | 'emerald' | 'amber' | 'neutral'", defaultValue: "'primary'", description: 'Active tab indicator color.' },
    ],
  },
  {
    id: 'voxel-hotbar',
    name: 'VoxelSlotBar',
    category: 'navigation',
    categoryLabel: 'Navigation',
    summary: 'Subtle quick-slot dock inspired by sandbox hotbars—reimagined cleanly for modern Next.js toolbars and shortcuts.',
    runtime: 'Client Component',
    installCount: '540K',
    author: 'AllayPix Nav',
    importPath: '@/components/ui/voxel-slot-bar',
    supportsVariant: true,
    supportsSize: true,
    supportsBevel: true,
    supportsDisabled: false,
    a11y: {
      role: 'toolbar / button[aria-pressed]',
      keyboard: ['1–5 keys quick-switch slots when focused', 'Tab / Arrow keys navigate slots'],
      notes: 'Every slot exposes both its shortcut index and action name via aria-label.',
    },
    propsDoc: [
      { prop: 'slots', type: 'SlotItem[]', defaultValue: '[]', description: 'Action items with keyboard shortcut numbers 1-9.' },
      { prop: 'activeIndex', type: 'number', defaultValue: '0', description: 'Selected slot index.' },
    ],
  },
  {
    id: 'craft-command',
    name: 'CraftCommandPalette',
    category: 'navigation',
    categoryLabel: 'Navigation',
    summary: 'Instant keyboard-first command palette with gliding row highlight, spring filtering, and shortcut execution.',
    runtime: 'Client Component',
    installCount: '890K',
    author: 'AllayPix Nav',
    importPath: '@/components/ui/craft-command',
    supportsVariant: true,
    supportsSize: false,
    supportsBevel: true,
    supportsDisabled: false,
    a11y: {
      role: 'combobox + listbox',
      keyboard: ['ArrowUp / ArrowDown highlights command', 'Enter executes active command', 'Type filters immediately'],
      notes: 'Gliding layoutId row highlight follows both mouse hover and keyboard arrows seamlessly.',
    },
    propsDoc: [
      { prop: 'commands', type: 'CommandItem[]', defaultValue: '[]', description: 'Searchable navigation and action entries.' },
      { prop: 'shortcut', type: 'string', defaultValue: "'⌘K'", description: 'Keyboard shortcut hint.' },
    ],
  },
  {
    id: 'craft-pagination',
    name: 'CraftPagination',
    category: 'navigation',
    categoryLabel: 'Navigation',
    summary: 'Next.js URL searchParams pagination bar with tactile prev/next blocks and draggable page selector.',
    runtime: 'Client Component',
    installCount: '830K',
    author: 'AllayPix Nav',
    importPath: '@/components/ui/craft-pagination',
    supportsVariant: true,
    supportsSize: true,
    supportsBevel: true,
    supportsDisabled: false,
    a11y: {
      role: 'navigation[aria-label]',
      keyboard: ['Tab focuses prev/next and page buttons', 'Enter / Space navigates page'],
      notes: 'Current page announces aria-current="page"; disabled boundary controls prevent out-of-range clicks.',
    },
    propsDoc: [
      { prop: 'page', type: 'number', defaultValue: '1', description: 'Current 1-based page number.' },
      { prop: 'totalPages', type: 'number', defaultValue: '8', description: 'Total available pages.' },
    ],
  },
  {
    id: 'craft-popover',
    name: 'CraftPopover',
    category: 'feedback',
    categoryLabel: 'Dialogs & Alerts',
    summary: 'Liquid Glass anchored floating popover with smooth spring reveal, interactive controls, and Escape dismissal.',
    runtime: 'Client Component',
    installCount: '760K',
    author: 'AllayPix Overlay',
    importPath: '@/components/ui/craft-popover',
    supportsVariant: true,
    supportsSize: true,
    supportsBevel: true,
    supportsDisabled: false,
    a11y: {
      role: 'button[aria-expanded] + dialog',
      keyboard: ['Enter / Space toggles popover', 'Escape closes and restores focus to trigger', 'Tab moves inside popover'],
      notes: 'Uses aria-haspopup="dialog" and click-outside dismissal without trapping background scroll unnecessarily.',
    },
    propsDoc: [
      { prop: 'placement', type: "'bottom' | 'top'", defaultValue: "'bottom'", description: 'Preferred anchor alignment.' },
      { prop: 'open', type: 'boolean', defaultValue: 'false', description: 'Controlled popover visibility.' },
      { prop: 'variant', type: "'primary' | 'emerald' | 'amber' | 'neutral'", defaultValue: "'primary'", description: 'Accent action hue inside popover.' },
    ],
  },
  {
    id: 'craft-toast',
    name: 'CraftToast',
    category: 'feedback',
    categoryLabel: 'Dialogs & Alerts',
    summary: 'Stackable Liquid Glass notification toast system with semantic tones, auto-dismiss bar, and aria-live announcements.',
    runtime: 'Client Component',
    installCount: '910K',
    author: 'AllayPix Overlay',
    importPath: '@/components/ui/craft-toast',
    supportsVariant: true,
    supportsSize: false,
    supportsBevel: true,
    supportsDisabled: false,
    a11y: {
      role: 'status[aria-live="polite"]',
      keyboard: ['Tab focuses Dismiss button', 'Enter / Space dismisses active notification'],
      notes: 'Pairs icon + title + semantic text so state is never conveyed by color alone.',
    },
    propsDoc: [
      { prop: 'variant', type: "'primary' | 'emerald' | 'amber' | 'neutral'", defaultValue: "'emerald'", description: 'Semantic icon and accent bar tone.' },
      { prop: 'title', type: 'string', defaultValue: "''", description: 'Headline of the notification.' },
      { prop: 'durationMs', type: 'number', defaultValue: '4000', description: 'Auto-dismiss timeout duration.' },
    ],
  },
  {
    id: 'craft-dialog',
    name: 'CraftDialog',
    category: 'feedback',
    categoryLabel: 'Dialogs & Alerts',
    summary: 'Accessible modal dialog with crisp 1px outer border, backdrop blur, Escape dismissal, and confirm workflow.',
    runtime: 'Client Component',
    installCount: '1.2M',
    author: 'AllayPix Overlay',
    importPath: '@/components/ui/craft-dialog',
    supportsVariant: true,
    supportsSize: true,
    supportsBevel: true,
    supportsDisabled: false,
    a11y: {
      role: 'dialog[aria-modal="true"]',
      keyboard: ['Escape closes modal', 'Tab cycles actions inside dialog'],
      notes: 'Links aria-labelledby to dialog title and restores focus when dismissed.',
    },
    propsDoc: [
      { prop: 'open', type: 'boolean', defaultValue: 'false', description: 'Controls dialog visibility.' },
      { prop: 'title', type: 'string', defaultValue: "''", description: 'Accessible dialog heading.' },
      { prop: 'variant', type: "'primary' | 'emerald' | 'amber' | 'neutral'", defaultValue: "'primary'", description: 'Primary confirm button tone.' },
    ],
  },
  {
    id: 'craft-progress',
    name: 'CraftMeter',
    category: 'feedback',
    categoryLabel: 'Dialogs & Alerts',
    summary: 'Liquid-filled segmented XP progress meter with smooth spring scrubbing, tabular readout, and keyboard step support.',
    runtime: 'Server Safe',
    installCount: '460K',
    author: 'AllayPix Overlay',
    importPath: '@/components/ui/craft-meter',
    supportsVariant: true,
    supportsSize: true,
    supportsBevel: true,
    supportsDisabled: false,
    a11y: {
      role: 'progressbar / slider',
      keyboard: ['ArrowLeft / ArrowRight adjusts value when interactive', '-10% / +10% buttons adjust cleanly'],
      notes: 'Exposes aria-valuenow, aria-valuemin, aria-valuemax, and tabular monospace numeric labels.',
    },
    propsDoc: [
      { prop: 'value', type: 'number', defaultValue: '65', description: 'Current progress between 0 and 100.' },
      { prop: 'segments', type: 'number', defaultValue: '10', description: 'Number of subtle voxel ticks.' },
    ],
  },
  {
    id: 'craft-tooltip',
    name: 'CraftTooltip',
    category: 'feedback',
    categoryLabel: 'Dialogs & Alerts',
    summary: 'Crisp obsidian-glass floating tooltip with stepped pointer notch and spring reveal on hover, focus, or Escape.',
    runtime: 'Client Component',
    installCount: '690K',
    author: 'AllayPix Overlay',
    importPath: '@/components/ui/craft-tooltip',
    supportsVariant: true,
    supportsSize: true,
    supportsBevel: true,
    supportsDisabled: false,
    a11y: {
      role: 'tooltip',
      keyboard: ['Focus reveals tooltip', 'Escape dismisses tooltip immediately'],
      notes: 'Linked via aria-describedby to the trigger element; never traps pointer hover prematurely.',
    },
    propsDoc: [
      { prop: 'content', type: 'string', defaultValue: "''", description: 'Concise helper text shown on hover/focus.' },
      { prop: 'side', type: "'top' | 'bottom'", defaultValue: "'top'", description: 'Preferred placement relative to trigger.' },
    ],
  },
  {
    id: 'craft-skeleton',
    name: 'CraftSkeleton',
    category: 'feedback',
    categoryLabel: 'Dialogs & Alerts',
    summary: 'Block-stepped loading skeleton designed for Next.js loading.tsx and React Suspense boundaries.',
    runtime: 'Server Safe',
    installCount: '950K',
    author: 'AllayPix Overlay',
    importPath: '@/components/ui/craft-skeleton',
    supportsVariant: true,
    supportsSize: false,
    supportsBevel: true,
    supportsDisabled: false,
    a11y: {
      role: 'status[aria-busy="true"]',
      keyboard: ['Non-interactive placeholder container'],
      notes: 'Uses aria-hidden on individual shimmer bars and honors prefers-reduced-motion.',
    },
    propsDoc: [
      { prop: 'layout', type: "'card' | 'table'", defaultValue: "'card'", description: 'Preset skeleton geometry.' },
      { prop: 'animate', type: 'boolean', defaultValue: 'true', description: 'Toggles subtle shimmer wave.' },
    ],
  },
  {
    id: 'craft-badge',
    name: 'CraftBadge',
    category: 'data',
    categoryLabel: 'Data Display',
    summary: 'Crisp voxel-bevel semantic badge with solid, glass, and outline styles plus optional removable tag action.',
    runtime: 'Client Component',
    installCount: '1.0M',
    author: 'AllayPix Data',
    importPath: '@/components/ui/craft-badge',
    supportsVariant: true,
    supportsSize: true,
    supportsBevel: true,
    supportsDisabled: false,
    a11y: {
      role: 'status / button (when removable)',
      keyboard: ['Tab focuses Dismiss icon on removable tags', 'Enter / Space removes tag'],
      notes: 'Pairs semantic hue with explicit text/icon; removable tags provide specific aria-label="Remove <label>".',
    },
    propsDoc: [
      { prop: 'variant', type: "'primary' | 'emerald' | 'amber' | 'neutral'", defaultValue: "'primary'", description: 'Semantic color tone.' },
      { prop: 'appearance', type: "'subtle' | 'solid' | 'outline'", defaultValue: "'subtle'", description: 'Surface fill weight.' },
      { prop: 'onRemove', type: '() => void', defaultValue: 'undefined', description: 'Renders accessible remove action when provided.' },
    ],
  },
  {
    id: 'craft-table',
    name: 'CraftDataTable',
    category: 'data',
    categoryLabel: 'Data Display',
    summary: 'Sortable Next.js data grid with tabular numerals, compact 40px rows, and zero-pill inline status text.',
    runtime: 'Client Component',
    installCount: '1.3M',
    author: 'AllayPix Data',
    importPath: '@/components/ui/craft-table',
    supportsVariant: true,
    supportsSize: false,
    supportsBevel: false,
    supportsDisabled: false,
    a11y: {
      role: 'table + th[aria-sort]',
      keyboard: ['Tab focuses sortable header button', 'Enter / Space toggles ascending/descending sort'],
      notes: 'Exposes aria-sort="ascending" | "descending" on active column headers and uses semantic <th> scopes.',
    },
    propsDoc: [
      { prop: 'rows', type: 'RowData[]', defaultValue: '[]', description: 'Structured records rendered with tabular-nums.' },
      { prop: 'sortable', type: 'boolean', defaultValue: 'true', description: 'Enables column sorting.' },
    ],
  },
  {
    id: 'craft-stat-strip',
    name: 'VoxelStatCard',
    category: 'data',
    categoryLabel: 'Data Display',
    summary: 'Server-Component-ready metric summary block with clean hairline borders and tabular numeric figures.',
    runtime: 'Server Safe',
    installCount: '670K',
    author: 'AllayPix Data',
    importPath: '@/components/ui/voxel-stat-card',
    supportsVariant: true,
    supportsSize: true,
    supportsBevel: true,
    supportsDisabled: false,
    a11y: {
      role: 'region / article',
      keyboard: ['Static display metric card'],
      notes: 'Uses tabular numerals and explicit +/- directional text rather than relying solely on color.',
    },
    propsDoc: [
      { prop: 'metric', type: 'string', defaultValue: "'12,480'", description: 'Primary tabular figure.' },
      { prop: 'delta', type: 'string', defaultValue: "'+18.4%'", description: 'Period-over-period change.' },
    ],
  },
  {
    id: 'craft-avatar-stack',
    name: 'CraftAvatarStack',
    category: 'data',
    categoryLabel: 'Data Display',
    summary: 'Square-stepped voxel-styled team avatar stack with deterministic z-index layering, fan-out spring, and detail preview.',
    runtime: 'Client Component',
    installCount: '610K',
    author: 'AllayPix Data',
    importPath: '@/components/ui/craft-avatar-stack',
    supportsVariant: true,
    supportsSize: true,
    supportsBevel: true,
    supportsDisabled: false,
    a11y: {
      role: 'group + button',
      keyboard: ['Tab steps through team member avatars', 'Enter / Space inspects member details'],
      notes: 'Each avatar has a full member name aria-label and visible focus-visible outline above neighbors.',
    },
    propsDoc: [
      { prop: 'members', type: 'MemberItem[]', defaultValue: '[]', description: 'Team profiles with initials and role.' },
      { prop: 'maxVisible', type: 'number', defaultValue: '4', description: 'Number of avatars before +N overflow.' },
    ],
  },
  {
    id: 'craft-media-card',
    name: 'CraftMediaCard',
    category: 'layout',
    categoryLabel: 'Cards & Accordions',
    summary: 'Image-dominant showcase card with full-bleed artwork, measured contrast scrim, title, and bookmark toggle.',
    runtime: 'Client Component',
    installCount: '870K',
    author: 'AllayPix Layout',
    importPath: '@/components/ui/craft-media-card',
    supportsVariant: true,
    supportsSize: true,
    supportsBevel: true,
    supportsDisabled: false,
    a11y: {
      role: 'article + button[aria-pressed]',
      keyboard: ['Tab reaches Bookmark button', 'Enter / Space toggles saved state'],
      notes: 'Uses dark gradient scrim (>= 4.5:1 text contrast over photography) and descriptive alt text.',
    },
    propsDoc: [
      { prop: 'imageSrc', type: 'string', defaultValue: "''", description: 'Full-bleed 4:3 cover image source.' },
      { prop: 'title', type: 'string', defaultValue: "''", description: 'Headline overlaid across the bottom scrim.' },
      { prop: 'description', type: 'string', defaultValue: "''", description: 'Brief 1–2 line summary over the artwork.' },
    ],
  },
  {
    id: 'craft-article-card',
    name: 'CraftArticleCard',
    category: 'layout',
    categoryLabel: 'Cards & Accordions',
    summary: 'Content-first Liquid Glass card paired with a supporting thumbnail preview, structured metadata, and action CTA.',
    runtime: 'Server Safe',
    installCount: '790K',
    author: 'AllayPix Layout',
    importPath: '@/components/ui/craft-article-card',
    supportsVariant: true,
    supportsSize: true,
    supportsBevel: true,
    supportsDisabled: false,
    a11y: {
      role: 'article',
      keyboard: ['Tab focuses action CTA button', 'Enter activates link/action'],
      notes: 'Clean visual reading hierarchy from kicker to title, description, and action button.',
    },
    propsDoc: [
      { prop: 'title', type: 'string', defaultValue: "''", description: 'Primary card title.' },
      { prop: 'imageSrc', type: 'string', defaultValue: "''", description: 'Supporting inset preview image beside/above copy.' },
      { prop: 'actionLabel', type: 'string', defaultValue: "'Open Guide'", description: 'Primary footer button label.' },
    ],
  },
  {
    id: 'voxel-card',
    name: 'VoxelCard',
    category: 'layout',
    categoryLabel: 'Cards & Accordions',
    summary: 'Clean modern card container with subtle pixel-grid header strip and tactile bottom bevel.',
    runtime: 'Server Safe',
    installCount: '1.6M',
    author: 'AllayPix Layout',
    importPath: '@/components/ui/voxel-card',
    supportsVariant: true,
    supportsSize: true,
    supportsBevel: true,
    supportsDisabled: false,
    a11y: {
      role: 'region / article',
      keyboard: ['Semantic heading hierarchy inside header'],
      notes: 'Uses clean heading landmarks and high-contrast borders across light and dark modes.',
    },
    propsDoc: [
      { prop: 'title', type: 'string', defaultValue: "''", description: 'Card heading.' },
      { prop: 'bevel', type: "'crisp' | 'tactile' | 'flat'", defaultValue: "'crisp'", description: 'Outer surface border/shadow depth.' },
    ],
  },
  {
    id: 'craft-accordion',
    name: 'CraftAccordion',
    category: 'layout',
    categoryLabel: 'Cards & Accordions',
    summary: 'Expandable disclosure panel list with smooth spring reveal, keyboard support, and crisp hairline separators.',
    runtime: 'Client Component',
    installCount: '590K',
    author: 'AllayPix Layout',
    importPath: '@/components/ui/craft-accordion',
    supportsVariant: true,
    supportsSize: false,
    supportsBevel: true,
    supportsDisabled: false,
    a11y: {
      role: 'button[aria-expanded] + region',
      keyboard: ['Enter / Space toggles section', 'Tab moves between disclosure triggers'],
      notes: 'Links aria-controls to expanded panel IDs and sets aria-expanded cleanly.',
    },
    propsDoc: [
      { prop: 'items', type: 'AccordionItem[]', defaultValue: '[]', description: 'Collapsible question/content pairs.' },
      { prop: 'allowMultiple', type: 'boolean', defaultValue: 'false', description: 'Allows multiple sections open at once.' },
    ],
  },
];

export const COMBINED_SHOWCASES: CombinedShowcaseItem[] = [
  {
    id: 'deploy-console',
    title: 'Edge Deployment Console',
    subtitle: 'Tabs, fluid progress meter, sortable route table, popover filters & semantic badges',
    routeHint: 'app/dashboard/deployments/page.tsx',
    category: 'Developer SaaS',
    componentsUsed: ['CraftTabs', 'CraftMeter', 'CraftBadge', 'CraftPopover', 'CraftDataTable'],
    summary: 'A full production-ready Next.js deployment control panel combining smooth ResizeObserver tabs, draggable progress scrubbing, popover settings, and sortable route telemetry.',
    code: `'use client';

import { useState } from 'react';
import { CraftTabs } from '@/components/ui/craft-tabs';
import { CraftMeter } from '@/components/ui/craft-meter';
import { CraftBadge } from '@/components/ui/craft-badge';
import { CraftDataTable } from '@/components/ui/craft-table';
import { CraftButton } from '@/components/ui/craft-button';

export default function DeploymentConsole() {
  const [tab, setTab] = useState('routes');
  return (
    <section className="space-y-5 rounded-2xl border p-6 backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-bold">Production Build #412</h2>
          <CraftBadge variant="emerald">Healthy</CraftBadge>
        </div>
        <CraftButton variant="primary" size="sm">Promote Edge</CraftButton>
      </div>
      <CraftTabs value={tab} onChange={setTab} items={[{ id: 'routes', label: 'App Routes' }, { id: 'logs', label: 'Build Meter' }]} />
      <CraftMeter value={86} label="Bundle optimization" variant="emerald" />
      <CraftDataTable rows={[{ route: '/app/page.tsx', type: 'RSC', sizeKb: 12.4, status: 'Cached' }]} />
    </section>
  );
}`,
  },
  {
    id: 'auth-access-card',
    title: 'Sign-In & Access Preferences',
    subtitle: 'Droplet input, draggable switch, checkbox permissions & tactile submit button',
    routeHint: 'app/login/page.tsx',
    category: 'Authentication',
    componentsUsed: ['CraftInput', 'CraftSwitch', 'CraftCheckboxGroup', 'CraftButton', 'CraftBadge'],
    summary: 'Modern Liquid Glass authentication flow demonstrating inline validation, smooth checkbox path animations, draggable toggle state, and tactile submit feedback.',
    code: `'use client';

import { useState } from 'react';
import { CraftInput } from '@/components/ui/craft-input';
import { CraftSwitch } from '@/components/ui/craft-switch';
import { CraftCheckboxGroup } from '@/components/ui/craft-checkbox-group';
import { CraftButton } from '@/components/ui/craft-button';

export default function SignInAccessCard() {
  const [slug, setSlug] = useState('allay-studio');
  const [sso, setSso] = useState(true);
  const [scopes, setScopes] = useState(['rsc', 'edge']);

  return (
    <form className="max-w-md space-y-4 rounded-2xl border p-6 backdrop-blur-xl">
      <CraftInput label="Workspace Slug" value={slug} onChange={(e) => setSlug(e.target.value)} />
      <CraftSwitch label="Enforce Hardware Passkey" checked={sso} onCheckedChange={setSso} />
      <CraftCheckboxGroup value={scopes} onChange={setScopes} options={[{ id: 'rsc', label: 'Server Components' }, { id: 'edge', label: 'Edge Auth' }]} />
      <CraftButton type="submit" variant="primary" className="w-full">Continue to Workspace</CraftButton>
    </form>
  );
}`,
  },
  {
    id: 'workspace-command-dock',
    title: 'Workspace Search & Toast Dock',
    subtitle: 'Silky search bar, quick-slot hotbar, anchored popover & stackable notifications',
    routeHint: 'components/workspace-dock.tsx',
    category: 'Navigation & Overlays',
    componentsUsed: ['CraftSearchBar', 'VoxelSlotBar', 'CraftPopover', 'CraftToast', 'CraftButton'],
    summary: 'Interactive developer dock pairing keyboard-navigable search suggestions with slot shortcuts, quick settings popover, and live toast triggers.',
    code: `'use client';

import { useState } from 'react';
import { CraftSearchBar } from '@/components/ui/craft-search-bar';
import { VoxelSlotBar } from '@/components/ui/voxel-slot-bar';
import { CraftPopover } from '@/components/ui/craft-popover';
import { CraftToast } from '@/components/ui/craft-toast';

export function WorkspaceCommandDock() {
  const [query, setQuery] = useState('');
  const [slot, setSlot] = useState(0);
  return (
    <div className="space-y-4">
      <CraftSearchBar value={query} onChange={setQuery} suggestions={['app/layout.tsx', 'CraftSwitch', 'Theme Tokens']} />
      <VoxelSlotBar activeIndex={slot} onSelect={setSlot} />
    </div>
  );
}`,
  },
  {
    id: 'editorial-media-kit',
    title: 'Media Gallery & Team Stack',
    subtitle: 'Full-bleed media card, article preview card, image button & layered avatar stack',
    routeHint: 'app/templates/page.tsx',
    category: 'Editorial & Media',
    componentsUsed: ['CraftMediaCard', 'CraftArticleCard', 'CraftImageButton', 'CraftAvatarStack', 'CraftBadge'],
    summary: 'Visual showcase combining image-dominant cards, supporting thumbnail article cards, image launch buttons, and interactive team avatar stacks.',
    code: `import { CraftMediaCard } from '@/components/ui/craft-media-card';
import { CraftArticleCard } from '@/components/ui/craft-article-card';
import { CraftImageButton } from '@/components/ui/craft-image-button';
import { CraftAvatarStack } from '@/components/ui/craft-avatar-stack';

export default function EditorialMediaKit() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <CraftMediaCard imageSrc="/images/sky-sanctuary.jpg" title="Sky Sanctuary Kit" description="Floating terraces with cyan glass channels." />
      <CraftArticleCard imageSrc="/images/studio-preview.jpg" title="Frosted Oak System" description="Server-safe Liquid Glass layout architecture." />
    </div>
  );
}`,
  },
];

export const NEXTJS_BLOCKS: NextjsBlockItem[] = COMBINED_SHOWCASES.map((s, idx) => ({
  id: s.id,
  title: s.title,
  subtitle: s.subtitle,
  routeHint: s.routeHint,
  complexity: idx % 2 === 0 ? 'Medium' : 'Easy',
  stepsCount: s.componentsUsed.length,
  category: s.category,
  code: s.code,
}));

export function filterComponents(
  items: UIComponentItem[],
  category: ComponentCategory,
  searchQuery: string
): UIComponentItem[] {
  const normalized = searchQuery.trim().toLowerCase();
  return items.filter((item) => {
    const matchesCategory = category === 'all' || item.category === category;
    if (!matchesCategory) return false;
    if (!normalized) return true;
    return (
      item.name.toLowerCase().includes(normalized) ||
      item.summary.toLowerCase().includes(normalized) ||
      item.categoryLabel.toLowerCase().includes(normalized) ||
      item.runtime.toLowerCase().includes(normalized)
    );
  });
}

export function filterCombinedShowcases(
  items: CombinedShowcaseItem[],
  searchQuery: string
): CombinedShowcaseItem[] {
  const normalized = searchQuery.trim().toLowerCase();
  if (!normalized) return items;
  return items.filter(
    (item) =>
      item.title.toLowerCase().includes(normalized) ||
      item.subtitle.toLowerCase().includes(normalized) ||
      item.category.toLowerCase().includes(normalized) ||
      item.componentsUsed.some((name) => name.toLowerCase().includes(normalized))
  );
}

export function generateComponentTsx(
  item: UIComponentItem,
  config: ComponentConfig
): string {
  const directive = item.runtime === 'Client Component' ? `'use client';\n\n` : '';
  const variantAttr = item.supportsVariant ? ` variant="${config.variant}"` : '';
  const sizeAttr = item.supportsSize ? ` size="${config.size}"` : '';
  const bevelAttr = item.supportsBevel ? ` bevel="${config.bevel}"` : '';
  const disabledAttr = item.supportsDisabled && config.disabled ? ` disabled` : '';

  switch (item.id) {
    case 'craft-button':
      return `${directive}import { CraftButton } from '${item.importPath}';

export function ExampleButton() {
  return (
    <CraftButton${variantAttr}${sizeAttr}${bevelAttr}${disabledAttr} onClick={() => console.log('Action triggered')}>
      Deploy Next.js App
    </CraftButton>
  );
}`;
    case 'voxel-icon-button':
      return `${directive}import { VoxelActionGroup } from '${item.importPath}';

export function ExampleActionGroup() {
  return (
    <VoxelActionGroup${variantAttr}${sizeAttr}${bevelAttr}${disabledAttr}
      actions={[
        { id: 'preview', label: 'Preview' },
        { id: 'inspect', label: 'Inspect' },
        { id: 'export', label: 'Export' },
      ]}
    />
  );
}`;
    case 'craft-input':
      return `${directive}import { useState } from 'react';
import { CraftInput } from '${item.importPath}';

export function ExampleInput() {
  const [value, setValue] = useState('');

  return (
    <CraftInput
      label="Project slug"
      placeholder="my-nextjs-app"${sizeAttr}${disabledAttr}
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}`;
    case 'craft-switch':
      return `${directive}import { useState } from 'react';
import { CraftSwitch } from '${item.importPath}';

export function ExampleSwitch() {
  const [enabled, setEnabled] = useState(true);

  return (
    <CraftSwitch
      label="Enable Edge Caching"
      checked={enabled}
      onCheckedChange={setEnabled}${variantAttr}${sizeAttr}${bevelAttr}${disabledAttr}
    />
  );
}`;
    case 'craft-select':
      return `${directive}import { useState } from 'react';
import { CraftSelect } from '${item.importPath}';

export function ExampleSelect() {
  const [region, setRegion] = useState('iad1');

  return (
    <CraftSelect
      label="Deployment Region"
      value={region}
      onChange={setRegion}${sizeAttr}${bevelAttr}${disabledAttr}
      options={[
        { value: 'iad1', label: 'Washington, D.C. (iad1)' },
        { value: 'hnd1', label: 'Tokyo (hnd1)' },
        { value: 'fra1', label: 'Frankfurt (fra1)' },
      ]}
    />
  );
}`;
    case 'craft-tabs':
      return `${directive}import { useState } from 'react';
import { CraftTabs } from '${item.importPath}';

export function ExampleTabs() {
  const [tab, setTab] = useState('overview');

  return (
    <CraftTabs
      value={tab}
      onChange={setTab}${variantAttr}${sizeAttr}${bevelAttr}
      items={[
        { id: 'overview', label: 'Overview' },
        { id: 'routes', label: 'App Routes' },
        { id: 'analytics', label: 'Analytics' },
      ]}
    />
  );
}`;
    case 'voxel-hotbar':
      return `${directive}import { useState } from 'react';
import { VoxelSlotBar } from '${item.importPath}';

export function ExampleSlotBar() {
  const [active, setActive] = useState(0);

  return (
    <VoxelSlotBar
      activeIndex={active}
      onSelect={setActive}${variantAttr}${sizeAttr}${bevelAttr}
      slots={[
        { id: '1', label: 'Pointer', shortcut: '1' },
        { id: '2', label: 'Grid', shortcut: '2' },
        { id: '3', label: 'Tokens', shortcut: '3' },
        { id: '4', label: 'Export', shortcut: '4' },
      ]}
    />
  );
}`;
    case 'craft-command':
      return `${directive}import { CraftCommandPalette } from '${item.importPath}';

export function ExampleCommand() {
  return (
    <CraftCommandPalette${variantAttr}${bevelAttr}
      commands={[
        { id: 'new-route', title: 'Create App Route', shortcut: 'G R' },
        { id: 'toggle-theme', title: 'Toggle Color Theme', shortcut: '⌘ D' },
        { id: 'copy-tokens', title: 'Copy CSS Variables', shortcut: '⌘ T' },
      ]}
    />
  );
}`;
    case 'craft-popover':
      return `${directive}import { CraftPopover } from '${item.importPath}';
import { CraftButton } from '@/components/ui/craft-button';

export function ExamplePopover() {
  return (
    <CraftPopover${variantAttr}${sizeAttr}${bevelAttr}
      trigger={<CraftButton variant="neutral">Filter Regions</CraftButton>}
      title="Edge Node Filters"
    >
      <p className="text-xs text-slate-600 dark:text-slate-300">Select active regions to display in route logs.</p>
    </CraftPopover>
  );
}`;
    case 'craft-badge':
      return `${directive}import { CraftBadge } from '${item.importPath}';

export function ExampleBadge() {
  return (
    <div className="flex items-center gap-2">
      <CraftBadge${variantAttr}${sizeAttr}${bevelAttr}>Production Ready</CraftBadge>
      <CraftBadge variant="emerald"${sizeAttr} onRemove={() => console.log('Removed')}>RSC Enabled</CraftBadge>
    </div>
  );
}`;
    case 'craft-dialog':
      return `${directive}import { useState } from 'react';
import { CraftDialog } from '${item.importPath}';
import { CraftButton } from '@/components/ui/craft-button';

export function ExampleDialog() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <CraftButton${variantAttr} onClick={() => setOpen(true)}>Open Dialog</CraftButton>
      <CraftDialog
        open={open}
        onClose={() => setOpen(false)}
        title="Publish Next.js Release"${variantAttr}${sizeAttr}${bevelAttr}
        description="This publishes the current build to your production edge network."
      />
    </>
  );
}`;
    case 'craft-toast':
      return `${directive}import { CraftToast } from '${item.importPath}';

export function ExampleToast() {
  return (
    <CraftToast${variantAttr}${bevelAttr}
      title="Build Succeeded"
      description="Compiled app/page.tsx in 380ms with 0 warnings."
    />
  );
}`;
    case 'craft-progress':
      return `import { CraftMeter } from '${item.importPath}';

export function ExampleMeter() {
  return (
    <CraftMeter
      label="Static Asset Optimization"
      value={78}
      segments={10}${variantAttr}${sizeAttr}${bevelAttr}
    />
  );
}`;
    case 'craft-table':
      return `${directive}import { CraftDataTable } from '${item.importPath}';

export function ExampleTable() {
  return (
    <CraftDataTable${variantAttr}
      rows={[
        { route: '/app/page.tsx', type: 'RSC', size: '12.4 kB', status: 'Cached' },
        { route: '/api/tokens', type: 'Edge', size: '4.1 kB', status: 'Active' },
      ]}
    />
  );
}`;
    case 'craft-stat-strip':
      return `import { VoxelStatCard } from '${item.importPath}';

export function ExampleStatCard() {
  return (
    <VoxelStatCard
      label="Monthly Edge Requests"
      metric="248,920"
      delta="+14.2%"${variantAttr}${sizeAttr}${bevelAttr}
    />
  );
}`;
    case 'voxel-card':
      return `import { VoxelCard } from '${item.importPath}';

export function ExampleCard() {
  return (
    <VoxelCard
      title="App Router Layout"
      subtitle="Zero-client overhead container"${variantAttr}${sizeAttr}${bevelAttr}
    >
      <p className="text-sm text-slate-600 dark:text-slate-300">
        Clean architectural container with subtle top highlight notch.
      </p>
    </VoxelCard>
  );
}`;
    case 'craft-checkbox-group':
      return `${directive}import { useState } from 'react';
import { CraftCheckboxGroup } from '${item.importPath}';

export function ExampleCheckboxes() {
  const [selected, setSelected] = useState(['rsc', 'edge']);

  return (
    <CraftCheckboxGroup
      value={selected}
      onChange={setSelected}${variantAttr}${sizeAttr}${bevelAttr}${disabledAttr}
      options={[
        { id: 'rsc', label: 'React Server Components' },
        { id: 'edge', label: 'Edge Middleware' },
        { id: 'ppr', label: 'Partial Prerendering' },
      ]}
    />
  );
}`;
    case 'craft-dropzone':
      return `${directive}import { CraftFileDropzone } from '${item.importPath}';

export function ExampleDropzone() {
  return (
    <CraftFileDropzone${variantAttr}${bevelAttr}${disabledAttr}
      accept=".tsx,.css,.json"
      maxFiles={4}
      onFilesAdded={(files) => console.log(files)}
    />
  );
}`;
    case 'craft-pagination':
      return `${directive}import { useState } from 'react';
import { CraftPagination } from '${item.importPath}';

export function ExamplePagination() {
  const [page, setPage] = useState(2);

  return (
    <CraftPagination
      page={page}
      totalPages={8}
      onPageChange={setPage}${variantAttr}${sizeAttr}${bevelAttr}
    />
  );
}`;
    case 'craft-tooltip':
      return `${directive}import { CraftTooltip } from '${item.importPath}';
import { CraftButton } from '@/components/ui/craft-button';

export function ExampleTooltip() {
  return (
    <CraftTooltip content="Deploys app/ to Vercel Edge"${variantAttr}${sizeAttr}${bevelAttr}>
      <CraftButton variant="neutral">Hover or Focus</CraftButton>
    </CraftTooltip>
  );
}`;
    case 'craft-skeleton':
      return `import { CraftSkeleton } from '${item.importPath}';

export default function Loading() {
  return <CraftSkeleton layout="card"${variantAttr}${bevelAttr} />;
}`;
    case 'craft-avatar-stack':
      return `${directive}import { CraftAvatarStack } from '${item.importPath}';

export function ExampleAvatarStack() {
  return (
    <CraftAvatarStack${variantAttr}${sizeAttr}${bevelAttr}
      members={[
        { id: '1', name: 'Alex Chen', role: 'Lead Architect' },
        { id: '2', name: 'Maya Lin', role: 'Design Systems' },
        { id: '3', name: 'Sam Park', role: 'Edge Runtime' },
      ]}
    />
  );
}`;
    case 'craft-search':
      return `${directive}import { useState } from 'react';
import { CraftSearchBar } from '${item.importPath}';

export function ExampleSearchBar() {
  const [query, setQuery] = useState('');

  return (
    <CraftSearchBar
      value={query}
      onChange={setQuery}
      placeholder="Search Next.js routes or tokens..."${variantAttr}${sizeAttr}${bevelAttr}${disabledAttr}
      suggestions={['app/layout.tsx', 'CraftButton', 'Theme Tokens']}
    />
  );
}`;
    case 'craft-image-button':
      return `${directive}import { CraftImageButton } from '${item.importPath}';

export function ExampleImageButton() {
  return (
    <CraftImageButton
      imageSrc="/images/crystal-cube.jpg"
      label="Launch Crystal World"
      caption="Seed #4092 · Next.js Edge"${variantAttr}${sizeAttr}${bevelAttr}${disabledAttr}
      onClick={() => console.log('Launched')}
    />
  );
}`;
    case 'craft-media-card':
      return `${directive}import { CraftMediaCard } from '${item.importPath}';

export function ExampleMediaCard() {
  return (
    <CraftMediaCard
      imageSrc="/images/sky-sanctuary.jpg"
      title="Sky Sanctuary Kit"
      description="Modular floating terraces with luminous cyan channels and warm lantern lighting."
      meta="16 Blocks · App Router"${variantAttr}${sizeAttr}${bevelAttr}
    />
  );
}`;
    case 'craft-article-card':
      return `import { CraftArticleCard } from '${item.importPath}';

export function ExampleArticleCard() {
  return (
    <CraftArticleCard
      kicker="Design Architecture"
      title="Frosted Oak Studio System"
      description="Tokenized spacing, clean tabular specs, and subtle bevel surfaces built for Server Components."
      imageSrc="/images/studio-preview.jpg"
      actionLabel="Explore Spec"${variantAttr}${sizeAttr}${bevelAttr}
    />
  );
}`;
    case 'craft-accordion':
    default:
      return `${directive}import { CraftAccordion } from '${item.importPath}';

export function ExampleAccordion() {
  return (
    <CraftAccordion${variantAttr}${bevelAttr}
      items={[
        { id: 'rsc', title: 'Works with React Server Components?', content: 'Static primitives ship zero client JS.' },
        { id: 'tw', title: 'Requires Tailwind CSS v4?', content: 'Built on native CSS variables and @theme tokens.' },
      ]}
    />
  );
}`;
  }
}

export function computeSnappedSegmentIndex(
  pointerOffsetPx: number,
  trackWidthPx: number,
  itemCount: number
): number {
  if (itemCount <= 1 || trackWidthPx <= 0) return 0;
  const clamped = Math.max(0, Math.min(trackWidthPx - 0.001, pointerOffsetPx));
  const raw = Math.floor((clamped / trackWidthPx) * itemCount);
  return Math.max(0, Math.min(itemCount - 1, raw));
}

export function computeSwitchDragResult(
  pointerDxPx: number,
  maxTravelPx: number,
  initialChecked: boolean
): boolean {
  if (maxTravelPx <= 0) return !initialChecked;
  if (Math.abs(pointerDxPx) <= 4) {
    return !initialChecked;
  }
  const baseOffset = initialChecked ? maxTravelPx : 0;
  const nextOffset = Math.max(0, Math.min(maxTravelPx, baseOffset + pointerDxPx));
  return nextOffset >= maxTravelPx / 2;
}

export function darkenHexColor(hex: string, factor = 0.62): string {
  const clean = hex.trim().replace(/^#/, '');
  if (!/^[0-9A-Fa-f]{6}$/.test(clean)) {
    return '#172E7A';
  }
  const r = Math.max(0, Math.min(255, Math.round(parseInt(clean.slice(0, 2), 16) * factor)));
  const g = Math.max(0, Math.min(255, Math.round(parseInt(clean.slice(2, 4), 16) * factor)));
  const b = Math.max(0, Math.min(255, Math.round(parseInt(clean.slice(4, 6), 16) * factor)));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`.toUpperCase();
}

export function generateThemeCss(preset: ThemePreset): string {
  return `/* app/globals.css — AllayPix-UI Tailwind v4 Theme Tokens */
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

:root {
  --craft-accent: ${preset.accent};
  --craft-accent-hover: ${preset.accentHover};
  --craft-accent-depth: ${preset.accentDepth};
  --craft-emerald: ${preset.emerald};
  --craft-emerald-depth: ${preset.emeraldDepth};
  --craft-amber: ${preset.amber};
  --craft-amber-depth: ${preset.amberDepth};
  --craft-radius: ${preset.radius};
  --craft-bevel: ${preset.bevel};
}`;
}
