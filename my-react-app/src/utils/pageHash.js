import { PAGE_KEYS } from '../config/app';

/** Pages that can be opened intentionally via hash or in-app navigation. */
const ROUTABLE_PAGES = new Set([
  PAGE_KEYS.PORTFOLIO,
  PAGE_KEYS.ABOUT,
  PAGE_KEYS.CONTACT,
  PAGE_KEYS.PRIVACY
]);

/** Fragments that target elements, not app pages (e.g. skip link). */
const NON_PAGE_HASHES = new Set(['main']);

/**
 * Resolve a location hash to a page key.
 * Returns null for empty hashes or in-page targets (#main).
 * Returns NOT_FOUND for unknown keys.
 */
export const pageFromHash = (hash = window.location.hash) => {
  const key = hash.replace(/^#/, '').toLowerCase();

  if (!key || NON_PAGE_HASHES.has(key)) {
    return null;
  }

  if (ROUTABLE_PAGES.has(key)) {
    return key;
  }

  return PAGE_KEYS.NOT_FOUND;
};

export const isPageHashTarget = (hash = window.location.hash) => {
  const key = hash.replace(/^#/, '').toLowerCase();
  return NON_PAGE_HASHES.has(key);
};

export const isValidPage = (page) => ROUTABLE_PAGES.has(page);

export const hashForPage = (page) => `#${page}`;
