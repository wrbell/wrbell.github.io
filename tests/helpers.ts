import type { Page } from '@playwright/test';

export interface PageInfo {
  /** URL path served by the local static server. */
  path: string;
  /** Short label used in test titles. */
  label: string;
  /** Whether the page renders a `.theme-toggle` button. */
  hasThemeToggle: boolean;
  /** Selector for the page's primary heading (used to wait for first paint). */
  hero: string;
}

/**
 * Every shipped HTML page on the site. Keep in sync with sitemap.xml +
 * build.js. Order is hero → top-level subpages → 404 → project case studies.
 */
export const PAGES: PageInfo[] = [
  { path: '/', label: 'index', hasThemeToggle: true, hero: 'main h1' },
  {
    path: '/resume.html',
    label: 'resume',
    hasThemeToggle: false,
    hero: 'h1.name',
  },
  {
    path: '/cases.html',
    label: 'cases',
    hasThemeToggle: false,
    hero: '.hero h1',
  },
  {
    path: '/cases/3m-fulfillment.html',
    label: '3m-fulfillment',
    hasThemeToggle: true,
    hero: '.page-hero h1',
  },
  {
    path: '/cases/colorado-state-rams.html',
    label: 'colorado-state-rams',
    hasThemeToggle: true,
    hero: '.page-hero h1',
  },
  {
    path: '/cases/kozy-shack.html',
    label: 'kozy-shack',
    hasThemeToggle: true,
    hero: '.page-hero h1',
  },
  {
    path: '/cases/umn-simple-modern.html',
    label: 'umn-simple-modern',
    hasThemeToggle: true,
    hero: '.page-hero h1',
  },
  {
    path: '/cases/um-dearborn-cobalt.html',
    label: 'um-dearborn-cobalt',
    hasThemeToggle: true,
    hero: '.page-hero h1',
  },
  {
    path: '/notebook.html',
    label: 'notebook',
    hasThemeToggle: false,
    hero: '.hero h1',
  },
  {
    path: '/404.html',
    label: '404',
    hasThemeToggle: false,
    hero: 'h1.headline',
  },
  {
    path: '/projects/stark-translate.html',
    label: 'stark-translate',
    hasThemeToggle: true,
    hero: '.hero h1',
  },
  {
    path: '/projects/fast-fem.html',
    label: 'fast-fem',
    hasThemeToggle: true,
    hero: '.hero h1',
  },
  {
    path: '/projects/w26-cobot-axis.html',
    label: 'w26-cobot-axis',
    hasThemeToggle: true,
    hero: '.hero h1',
  },
  {
    path: '/projects/me440-vibrations.html',
    label: 'me440-vibrations',
    hasThemeToggle: true,
    hero: '.hero h1',
  },
  {
    path: '/projects/me379-fluids-lab.html',
    label: 'me379-fluids-lab',
    hasThemeToggle: true,
    hero: '.hero h1',
  },
  {
    path: '/projects/me4301-cfd.html',
    label: 'me4301-cfd',
    hasThemeToggle: true,
    hero: '.hero h1',
  },
  {
    path: '/projects/me4671-senior-design.html',
    label: 'me4671-senior-design',
    hasThemeToggle: true,
    hero: '.hero h1',
  },
];

/** Section anchors rendered by index.html (header `id`s). */
export const INDEX_ANCHORS = ['about', 'work', 'ledger', 'stack'];

/** Project subpage paths only, for parametrised case-study assertions. */
export const PROJECT_PAGES = PAGES.filter((p) =>
  p.path.startsWith('/projects/'),
);

/** Supply-chain case competition detail pages. */
export const CASE_PAGES = PAGES.filter((p) => p.path.startsWith('/cases/'));

/** Browser projects that own platform-specific snapshot baselines. */
export const VISUAL_PROJECTS = ['chromium-desktop', 'iphone-safari'];

/** Browser projects on which we run axe-core scans (cross-browser axe is identical). */
export const AXE_PROJECTS = ['chromium-desktop', 'iphone-safari'];

/**
 * Set theme via localStorage before navigation. Works on every page because
 * each page runs an inline script in <head> that reads `localStorage.theme`.
 */
export async function presetTheme(
  page: Page,
  theme: 'light' | 'dark',
): Promise<void> {
  await page.addInitScript((t) => {
    try {
      localStorage.setItem('theme', t);
    } catch {
      /* private mode */
    }
  }, theme);
}

/** Disable CSS transitions and animations to make screenshots/axe deterministic. */
export async function freezeAnimations(page: Page): Promise<void> {
  await page.addStyleTag({
    content: `*, *::before, *::after {
      transition: none !important;
      animation: none !important;
      caret-color: transparent !important;
    }`,
  });
}

/**
 * Force every `loading="lazy"` image to load and decode. Full-page screenshots
 * are captured without scrolling, so a lazy image far below the fold would
 * otherwise be missing or half-loaded depending on the browser's lazy-load
 * distance. Keeps images lazy in production (they stay out of the LCP path)
 * while keeping full-page baselines deterministic.
 */
export async function loadLazyImages(page: Page): Promise<void> {
  await page.evaluate(async () => {
    const images = Array.from(document.images);
    for (const img of images) img.loading = 'eager';
    await Promise.all(
      images.map((img) =>
        img.complete
          ? img.decode().catch(() => undefined)
          : new Promise<void>((resolve) => {
              img.addEventListener('load', () => resolve(), { once: true });
              img.addEventListener('error', () => resolve(), { once: true });
            }),
      ),
    );
  });
}
