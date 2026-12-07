import { useEffect, useSyncExternalStore } from 'react';

// Hash tabanlı yönlendirme: file:// üzerinden açıldığında da çalışır, sunucu yapılandırması gerekmez.

export interface Location {
  path: string;
  segments: string[];
  query: URLSearchParams;
}

function read(): string {
  return window.location.hash.replace(/^#/, '') || '/';
}

function subscribe(cb: () => void) {
  window.addEventListener('hashchange', cb);
  return () => window.removeEventListener('hashchange', cb);
}

export function useLocation(): Location {
  const raw = useSyncExternalStore(subscribe, read, () => '/');
  const [pathPart, queryPart = ''] = raw.split('?');
  const path = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  return {
    path,
    segments: path.split('/').filter(Boolean).map(decodeURIComponent),
    query: new URLSearchParams(queryPart),
  };
}

export function navigate(to: string, opts: { replace?: boolean } = {}) {
  const target = to.startsWith('#') ? to : `#${to}`;
  if (window.location.hash === target) return;
  if (opts.replace) window.location.replace(target);
  else window.location.hash = target;
}

export function href(path: string, query?: Record<string, string | undefined>): string {
  const q = query ? new URLSearchParams(Object.entries(query).filter(([, v]) => v) as [string, string][]).toString() : '';
  return `#${path}${q ? `?${q}` : ''}`;
}

/** Sayfa değişince en üste kaydır. */
export function useScrollTopOnPathChange(path: string) {
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [path]);
}
