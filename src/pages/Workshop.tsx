import { Bookmark, PenLine, Plus, Search, Trash2, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { PageHead } from '../components/PageHead';
import { CopyButton, PromptText } from '../components/parts';
import { AddCard, kindColor, WorkshopCard } from '../components/WorkshopCard';
import { ROLES } from '../data/roles';
import { href, navigate } from '../lib/router';
import { removeSavedPrompt, useAppState } from '../lib/store';
import { browse, KINDS } from '../lib/workshop';
import { startDraft } from '../lib/workshopDraft';
import { useWorkshop } from '../services/live';
import { libraryTabs } from './Catalog';

const PAGE = 12;
/** Karttan geri dönünce kaldığın yer */
let left: { at: string; y: number; count: number } | null = null;

export function Workshop({ query }: { query: URLSearchParams }) {
  const { profile, savedPrompts } = useAppState();
  const { items, stale } = useWorkshop();
  const at = query.toString();
  const kind = KINDS.find((k) => k.id === query.get('tur'))?.id;
  const role = ROLES.find((r) => r.id === query.get('rol'))?.id;
  const own = query.get('benim') === '1';
  const title = useRef<HTMLDivElement>(null);
  const [q, setQ] = useState(query.get('q') ?? '');
  const [count, setCount] = useState(left?.at === at ? left.count : PAGE);

  useEffect(() => {
    if (left?.at !== at) return;
    const { y } = left;
    left = null;
    requestAnimationFrame(() => window.scrollTo({ top: y }));
    // yalnızca ekran açılırken
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const go = (next: Record<string, string | undefined>, replace = false) => {
    setCount(PAGE);
    navigate(href('/atolye', { tur: kind, rol: role, q: q.trim() || undefined, ...next }), { replace });
  };
  // Telefonda tür seçince sonuçlar ekranın altında kalmasın
  const showList = () => {
    setCount(PAGE);
    if (window.innerWidth < 900) title.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };
  const counts = useMemo(() => Object.fromEntries(KINDS.map((k) => [k.id, browse(items, { kind: k.id, role }).length])), [items, role]);
  const list = useMemo(() => browse(own ? items.filter((i) => i.mine) : items, { kind, role, q, prefer: profile?.role }), [items, own, kind, role, q, profile?.role]);
  const saved = own && (!kind || kind === 'prompt') ? savedPrompts : [];
  const hasOwn = savedPrompts.length > 0 || items.some((i) => i.mine);
  const K = KINDS.find((k) => k.id === kind);

  return (
    <>
      <PageHead title="Atölye" text="Hazırını al, seninkini ekle." tabs={libraryTabs('atolye')}>
        <div className="row">
          <a className="b main big" href={href('/atolye/ekle', { tur: kind })}>
            <Plus size={20} aria-hidden /> Seninkini ekle
          </a>
          <a className="b ghost big" href={href('/atolye/kur')}>
            <PenLine size={19} aria-hidden /> Prompt kur
          </a>
        </div>
      </PageHead>
      <div className="wrap band stack">
        <nav className="shelf" aria-label="Tür">
          {KINDS.map((k) => (
            <a key={k.id} style={kindColor(k.color)} aria-current={k.id === kind ? 'true' : undefined} href={href('/atolye', { tur: k.id === kind ? undefined : k.id, rol: role, q: q.trim() || undefined })} onClick={showList}>
              <k.icon size={28} strokeWidth={1.9} aria-hidden />
              <strong>
                {k.name} <i>{counts[k.id]}</i>
              </strong>
              <span>{k.what}</span>
              {k.id === kind && <X className="off" size={20} aria-label="Seçimi kaldır" />}
            </a>
          ))}
        </nav>
        <div className="sift" ref={title}>
          <div className="scroller" role="group" aria-label="Rol">
            <button type="button" className={`tag ${!role && !own ? 'on' : ''}`} aria-pressed={!role && !own} onClick={() => go({ rol: undefined })}>
              Tüm roller
            </button>
            {hasOwn && (
              <button type="button" className={`tag ${own ? 'on' : ''}`} aria-pressed={own} onClick={() => go({ rol: undefined, benim: own ? undefined : '1' })}>
                <Bookmark size={15} aria-hidden /> Benimkiler
              </button>
            )}
            {ROLES.map((r) => (
              <button type="button" key={r.id} className={`tag ${role === r.id ? 'on' : ''}`} aria-pressed={role === r.id} onClick={() => go({ rol: role === r.id ? undefined : r.id })}>
                {r.short}
              </button>
            ))}
          </div>
          <label className="search">
            <Search size={19} aria-hidden />
            <input
              id="atolye-ara"
              type="search"
              value={q}
              placeholder="Atölyede ara"
              aria-label="Atölyede ara"
              onChange={(e) => {
                setQ(e.target.value);
                go({ q: e.target.value.trim() || undefined, benim: undefined }, true);
              }}
            />
          </label>
        </div>
        <h2 className={q.trim() ? '' : 'sr'} aria-live="polite">
          {q.trim() ? `${list.length} sonuç` : `${own ? 'Benimkiler' : K ? K.name : 'Hepsi'}, ${list.length} öğe`}
        </h2>
        {stale && <p className="soft small">Sunucuya ulaşılamadı. Son bilinen liste gösteriliyor.</p>}
        {list.length + saved.length > 0 ? (
          <div className="wcards">
            {saved.map((p) => (
              <div key={p.id} className="saved">
                <h3>{p.title}</h3>
                <PromptText text={p.text} />
                <div className="row">
                  <CopyButton text={p.text} />
                  <button
                    type="button"
                    className="b"
                    onClick={() => {
                      startDraft({ kind: 'prompt', title: p.title, body: p.text });
                      navigate(href('/atolye/ekle'));
                    }}
                  >
                    <Plus size={18} aria-hidden /> Paylaş
                  </button>
                  <button type="button" className="b icon" aria-label={`${p.title} sil`} onClick={() => removeSavedPrompt(p.id)}>
                    <Trash2 size={18} aria-hidden />
                  </button>
                </div>
              </div>
            ))}
            {list.slice(0, count).map((i) => (
              <WorkshopCard key={i.id} item={i} onOpen={() => (left = { at, y: window.scrollY, count })} />
            ))}
            {list.length <= count && !own && !q.trim() && <AddCard kind={kind} />}
          </div>
        ) : (
          <div className="none">
            <p>{own ? 'Henüz bir şey eklemedin.' : 'Burada henüz bir şey yok. İlkini sen ekle.'}</p>
            <div className="row">
              <a className="b main" href={href('/atolye/ekle', { tur: kind })}>
                <Plus size={18} aria-hidden /> Seninkini ekle
              </a>
              {(q.trim() || kind || role) && (
                <button
                  type="button"
                  className="b"
                  onClick={() => {
                    if (!kind && !role) setQ('');
                    go(kind || role ? { tur: undefined, rol: undefined } : { q: undefined });
                  }}
                >
                  {kind || role ? 'Her yerde ara' : 'Aramayı temizle'}
                </button>
              )}
            </div>
          </div>
        )}
        {list.length > count && (
          <button type="button" className="b big more" onClick={() => setCount(count + PAGE * 2)}>
            Daha fazla göster ({list.length - count})
          </button>
        )}
      </div>
    </>
  );
}
