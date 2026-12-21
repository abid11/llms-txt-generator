import { useCallback, useEffect, useState } from 'react';

export type RouteView =
  | { page: 'home' }
  | { page: 'blog' }
  | { page: 'article'; slug: string }
  | { page: 'about' }
  | { page: 'privacy' }
  | { page: 'contact' };

export function parseHashRoute(rawHash: string): RouteView {
  const cleaned = rawHash.replace(/^#/, '').split('?')[0].replace(/\/+$/, '');

  if (!cleaned || cleaned === '/') {
    return { page: 'home' };
  }
  if (cleaned === '/blog') {
    return { page: 'blog' };
  }
  if (cleaned.startsWith('/blog/')) {
    const slug = decodeURIComponent(cleaned.slice('/blog/'.length));
    if (slug) return { page: 'article', slug };
    return { page: 'blog' };
  }
  if (cleaned === '/about') {
    return { page: 'about' };
  }
  if (cleaned === '/privacy') {
    return { page: 'privacy' };
  }
  if (cleaned === '/contact') {
    return { page: 'contact' };
  }

  // Fallback for unknown route
  return { page: 'home' };
}

export function routeToHash(route: RouteView): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'blog':
      return '#/blog';
    case 'article':
      return `#/blog/${encodeURIComponent(route.slug)}`;
    case 'about':
      return '#/about';
    case 'privacy':
      return '#/privacy';
    case 'contact':
      return '#/contact';
  }
}

export function useHashRouter() {
  const [route, setRoute] = useState<RouteView>(() =>
    typeof window !== 'undefined' ? parseHashRoute(window.location.hash) : { page: 'home' }
  );

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseHashRoute(window.location.hash);
      setRoute(next);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((next: RouteView, options?: { scrollToId?: string }) => {
    const targetHash = routeToHash(next);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setRoute(next);
    }

    if (options?.scrollToId) {
      window.setTimeout(() => {
        const el = document.getElementById(options.scrollToId!);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return { route, navigate };
}
