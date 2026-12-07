import { useEffect, useState } from 'react';

export type OfflineMode = 'file' | 'installed' | 'online-only' | 'dev';

export interface OfflineStatus {
  online: boolean;
  /** file: dosyadan açıldı · installed: service worker önbelleği hazır · online-only: henüz önbelleğe alınmadı */
  mode: OfflineMode;
}

function currentMode(): OfflineMode {
  if (window.location.protocol === 'file:') return 'file';
  if (import.meta.env.DEV) return 'dev';
  return navigator.serviceWorker?.controller ? 'installed' : 'online-only';
}

export function useOfflineStatus(): OfflineStatus {
  const [online, setOnline] = useState(() => navigator.onLine);
  const [mode, setMode] = useState<OfflineMode>(currentMode);

  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    const sw = navigator.serviceWorker;
    const refresh = () => setMode(currentMode());
    sw?.addEventListener('controllerchange', refresh);
    sw?.ready.then(refresh).catch(() => {});
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
      sw?.removeEventListener('controllerchange', refresh);
    };
  }, []);

  return { online, mode };
}

export function registerServiceWorker() {
  if (!('serviceWorker' in navigator) || !window.location.protocol.startsWith('http') || import.meta.env.DEV) return;
  const hadController = !!navigator.serviceWorker.controller;
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js')
      .then((reg) => {
        reg.addEventListener('updatefound', () => {
          const w = reg.installing;
          w?.addEventListener('statechange', () => {
            // Daha önce bir sürüm kontrol ediyorduysa bu bir güncellemedir
            if (w.state === 'activated' && hadController) window.dispatchEvent(new Event('pusula:update'));
          });
        });
      })
      .catch(() => {
        /* SW olmadan da uygulama çalışır */
      });
  });
}
