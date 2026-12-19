import { useEffect } from 'react';
import { SITE } from './site';

type Seo = { title: string; description: string; path?: string; noindex?: boolean };

function setMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/** Sets the document title, description, canonical URL and Open Graph tags for a page. */
export function useSeo({ title, description, path, noindex }: Seo) {
  useEffect(() => {
    const fullTitle = title.includes('Kestrel') ? title : `${title} · Kestrel`;
    const url = SITE.url + (path ?? window.location.pathname);
    document.title = fullTitle;
    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', url);
    setMeta('meta[name="robots"]', 'name', 'robots', noindex ? 'noindex' : 'index, follow');
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = url;
  }, [title, description, path, noindex]);
}
