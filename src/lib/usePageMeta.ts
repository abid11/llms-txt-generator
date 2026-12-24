import { useEffect } from 'react';

interface PageMetaOptions {
  title: string;
  description: string;
  canonicalHash?: string;
}

function setMetaTag(selector: string, attribute: string, key: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

/**
 * Updates per-view document title, meta description, OpenGraph, and Twitter tags.
 */
export function usePageMeta({ title, description, canonicalHash }: PageMetaOptions) {
  useEffect(() => {
    document.title = title;
    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description); const canonicalUrl = window.location.origin + (canonicalHash ? canonicalHash.replace(/^#/, '') : window.location.pathname); let canonical = document.querySelector('link[rel="canonical"]'); if (!canonical) { canonical = document.createElement('link'); canonical.setAttribute('rel', 'canonical'); document.head.appendChild(canonical); } canonical.setAttribute('href', canonicalUrl); setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  }, [title, description, canonicalHash]);
}
