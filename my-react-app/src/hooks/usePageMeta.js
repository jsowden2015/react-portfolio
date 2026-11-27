import { useEffect } from 'react';
import { DEFAULT_META, PAGE_META } from '../config/seo';
import { trackPageView } from '../utils/analytics';

const setMetaContent = (selector, content) => {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute('content', content);
  }
};

/**
 * Syncs document title + primary meta description with the active page,
 * and records a GA4 page_view when analytics is configured.
 */
const usePageMeta = (pageKey) => {
  useEffect(() => {
    const meta = PAGE_META[pageKey] ?? DEFAULT_META;
    document.title = meta.title;
    setMetaContent('meta[name="description"]', meta.description);
    setMetaContent('meta[property="og:title"]', meta.title);
    setMetaContent('meta[property="og:description"]', meta.description);
    setMetaContent('meta[name="twitter:title"]', meta.title);
    setMetaContent('meta[name="twitter:description"]', meta.description);
    trackPageView(pageKey);
  }, [pageKey]);
};

export default usePageMeta;
