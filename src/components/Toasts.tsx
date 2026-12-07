import { useCallback, useEffect, useRef, useState } from 'react';
import { BADGES, useLearning } from '../lib/progress';
import { href } from '../lib/router';
import { markBadgesSeen } from '../lib/store';
import { Icon } from './Icon';

interface Toast {
  id: string;
  title: string;
  body: string;
  action?: { label: string; onClick?: () => void; to?: string };
}

/** Rozet kazanımı ve yeni sürüm bildirimleri. */
export function Toasts() {
  const L = useLearning();
  const [toasts, setToasts] = useState<Toast[]>([]);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const remove = useCallback((id: string) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const push = useCallback(
    (items: Toast[]) => {
      // En fazla iki bildirim; her biri kendi süresi dolunca kapanır (güncelleme bildirimi hariç)
      setToasts((t) => [...t, ...items].slice(-2));
      for (const it of items) if (it.id !== 'update') timers.current.push(setTimeout(() => remove(it.id), 5000));
    },
    [remove],
  );
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // Yeni rozetler
  useEffect(() => {
    const fresh = [...L.badges].filter((id) => !L.state.seenBadges.includes(id));
    if (fresh.length === 0) return;
    markBadgesSeen(fresh);
    // İlk açılışta (hiç rozet görülmemişken birden çok rozet) sessizce işaretle
    if (L.state.seenBadges.length === 0 && fresh.length > 2) return;
    const add = fresh
      .map((id) => BADGES.find((b) => b.id === id))
      .filter((b): b is (typeof BADGES)[number] => !!b)
      .map((b) => ({ id: `badge-${b.id}-${Date.now()}`, title: `Rozet kazandın: ${b.title}`, body: b.description, action: { label: 'Rozetlerim', to: '/pusulam' } }));
    push(add);
  }, [L.badges, L.state.seenBadges, push]);

  // Yeni sürüm
  useEffect(() => {
    const onUpdate = () =>
      setToasts((t) =>
        t.some((x) => x.id === 'update')
          ? t
          : [...t, { id: 'update', title: 'Yeni sürüm hazır', body: 'İçerik güncellendi. Yenilediğinde yeni sürüm açılır.', action: { label: 'Yenile', onClick: () => window.location.reload() } }],
      );
    window.addEventListener('pusula:update', onUpdate);
    return () => window.removeEventListener('pusula:update', onUpdate);
  }, []);

  if (toasts.length === 0) return null;
  return (
    <div className="toasts" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="toast">
          <Icon name={t.id === 'update' ? 'download' : 'sparkle'} size={18} />
          <div>
            <strong>{t.title}</strong>
            <span className="small muted">{t.body}</span>
          </div>
          {t.action &&
            (t.action.to ? (
              <a className="btn btn-ghost btn-sm" href={href(t.action.to)} onClick={() => remove(t.id)}>
                {t.action.label}
              </a>
            ) : (
              <button type="button" className="btn btn-primary btn-sm" onClick={t.action.onClick}>
                {t.action.label}
              </button>
            ))}
          <button type="button" className="icon-btn" aria-label="Kapat" onClick={() => remove(t.id)}>
            <Icon name="x" size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
