import { RefreshCw, Stamp, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { BADGES, useLearning } from '../lib/progress';
import { href } from '../lib/router';
import { markBadgesSeen } from '../lib/store';

type Toast = { id: string; title: string; body: string };
const UPDATE = 'surum';

/** Yeni zımba (rozet) ve yeni sürüm bildirimleri. Aynı anda tek bildirim: ekranı kapatmasın. */
export function Toasts() {
  const L = useLearning();
  const [toast, setToast] = useState<Toast | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const show = useCallback((t: Toast) => {
    clearTimeout(timer.current);
    setToast(t);
    if (t.id !== UPDATE) timer.current = setTimeout(() => setToast(null), 4500);
  }, []);
  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    const fresh = BADGES.filter((b) => L.badges.has(b.id) && !L.state.seenBadges.includes(b.id));
    if (!fresh.length) return;
    markBadgesSeen(fresh.map((b) => b.id));
    show({ id: fresh[0].id, title: fresh.length > 1 ? `${fresh.length} yeni zımba` : fresh[0].title, body: 'Kontrol kartına işlendi' });
  }, [L.badges, L.state.seenBadges, show]);

  useEffect(() => {
    const onUpdate = () => show({ id: UPDATE, title: 'Yeni sürüm hazır', body: 'Yenileyince açılır' });
    window.addEventListener('pusula:update', onUpdate);
    return () => window.removeEventListener('pusula:update', onUpdate);
  }, [show]);

  if (!toast) return null;
  const update = toast.id === UPDATE;
  return (
    <div className="toasts no-print" role="status">
      <div className="toast" key={toast.id}>
        {update ? <RefreshCw size={26} aria-hidden /> : <Stamp size={26} aria-hidden />}
        <div className="grow">
          <strong>{toast.title}</strong>
          {toast.body}
        </div>
        {update ? (
          <button type="button" className="b mini" onClick={() => window.location.reload()}>
            Yenile
          </button>
        ) : (
          <a className="b mini" href={href('/pusulam')} onClick={() => setToast(null)}>
            Gör
          </a>
        )}
        <button type="button" className="x" aria-label="Kapat" onClick={() => setToast(null)}>
          <X size={18} aria-hidden />
        </button>
      </div>
    </div>
  );
}
