import { ArrowRight, Bookmark, Check, ShieldAlert, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PageHead } from '../components/PageHead';
import { CopyButton, PromptText, Sheet } from '../components/parts';
import { MODULES } from '../data/modules';
import { ROLES } from '../data/roles';
import type { Module, TrackId } from '../data/types';
import { shortTitle, visualOf } from '../data/visuals';
import { href } from '../lib/router';
import { removeSavedPrompt, savePrompt, useAppState } from '../lib/store';
import { contentTokens } from '../lib/text';
import { libraryTabs, SearchButton } from './Catalog';

interface Entry {
  id: string;
  title: string;
  text: string;
  tip?: string;
  module: Module;
}

const ENTRIES: Entry[] = MODULES.flatMap((m) => m.prompts.map((p, i) => ({ id: `${m.id}-${i}`, title: p.title, text: p.prompt, tip: p.tip, module: m })));

export function Prompts() {
  const { profile, savedPrompts } = useAppState();
  const [track, setTrack] = useState<TrackId | 'mine'>(profile?.role ?? 'core');
  const [q, setQ] = useState('');
  const [open, setOpen] = useState<Entry | null>(null);

  const list = useMemo(() => {
    const words = contentTokens(q);
    return ENTRIES.filter((e) => {
      if (words.length === 0) return e.module.track === track;
      const hay = contentTokens(`${e.title} ${e.text} ${e.module.title}`);
      return words.every((w) => hay.some((h) => h.startsWith(w) || (w.length > 4 && h.startsWith(w.slice(0, -1)))));
    });
  }, [q, track]);

  return (
    <>
      <PageHead title="Prompt’lar" text="Parçaları birleştir ya da hazır birini al." tabs={libraryTabs('prompt')}>
        <SearchButton />
      </PageHead>
      <Builder />
      <div className="wrap band stack">
        <div className="title-line">
          <h2>{q ? `${list.length} sonuç` : 'Hazır prompt’lar'}</h2>
          <input id="prompt-ara" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={`${ENTRIES.length} prompt içinde ara`} aria-label="Prompt ara" />
        </div>
        {!q && (
          <div className="scroller" role="group" aria-label="Rol">
            {savedPrompts.length > 0 && (
              <button type="button" className={`tag ${track === 'mine' ? 'on' : ''}`} onClick={() => setTrack('mine')}>
                <Bookmark size={15} aria-hidden /> Benimkiler
              </button>
            )}
            {[{ id: 'core' as TrackId, short: 'Ortak' }, ...ROLES].map((r) => (
              <button type="button" key={r.id} className={`tag ${track === r.id ? 'on' : ''}`} aria-pressed={track === r.id} onClick={() => setTrack(r.id)}>
                {r.short}
              </button>
            ))}
          </div>
        )}
        {track === 'mine' && !q ? (
          <div className="prompt-list">
            {savedPrompts.map((p) => (
              <div key={p.id} className="saved">
                <h3>{p.title}</h3>
                <PromptText text={p.text} />
                <div className="row">
                  <CopyButton text={p.text} />
                  <button type="button" className="b icon" aria-label={`${p.title} sil`} onClick={() => removeSavedPrompt(p.id)}>
                    <Trash2 size={18} aria-hidden />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="prompt-list">
            {list.map((e) => {
              const V = visualOf(e.module);
              return (
                <button type="button" key={e.id} className="prompt-item" onClick={() => setOpen(e)}>
                  <V.icon size={26} aria-hidden />
                  <strong>{e.title}</strong>
                  <span>{e.text}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
      {open && (
        <Sheet title={open.title} onClose={() => setOpen(null)}>
          <div className="stack">
            <div className="prompt-card">
              <PromptText text={open.text} />
            </div>
            {open.tip && <p className="soft">{open.tip}</p>}
            <div className="row">
              <CopyButton text={open.text} kind="main" />
              <a className="b" href={href(`/modul/${open.module.id}`)}>
                {shortTitle(open.module)} <ArrowRight size={17} aria-hidden />
              </a>
            </div>
          </div>
        </Sheet>
      )}
    </>
  );
}

type Part = 'rol' | 'baglam' | 'gorev' | 'format';
const PARTS: { id: Part; name: string; ask: string; hint: string; chips: string[]; color: string }[] = [
  { id: 'rol', name: 'Rol', ask: 'Kim gibi düşünsün?', hint: 'deneyimli bir iş analisti', chips: ['deneyimli bir iş analisti', 'kıdemli bir geliştirici', 'titiz bir test mühendisi'], color: 'var(--land-ask)' },
  { id: 'baglam', name: 'Bağlam', ask: 'Neyi bilmeli?', hint: 'okuyan kişi, kısıtlar, arka plan', chips: ['Okuyan kişi teknik değil', 'Yarın müşteriye gidecek', 'Proje yeni başladı'], color: 'var(--land-me)' },
  { id: 'gorev', name: 'Görev', ask: 'Ne yapsın?', hint: 'açık soruları listele', chips: ['Açık soruları listele', 'Sade bir dille yeniden yaz', 'Riskleri çıkar'], color: 'var(--land-route)' },
  { id: 'format', name: 'Format', ask: 'Nasıl görünsün?', hint: 'en fazla 5 madde', chips: ['En fazla 5 madde', 'Tablo', '100 kelimelik e-posta'], color: 'var(--land-home)' },
];
const RISKY = /\b\d{11}\b|[\w.]+@[a-z0-9-]+\.[a-z]{2,}|\bTR\d{2}[0-9 ]{10,}|şifre|password|api[_ -]?key|token\s*[:=]/i;

/** Dört renkli parça; her biri doldukça prompt'ta yerini alır. */
function Builder() {
  const [v, setV] = useState<Record<Part, string>>({ rol: '', baglam: '', gorev: '', format: '' });
  const [at, setAt] = useState<Part>('rol');
  const [saved, setSaved] = useState(false);
  const part = PARTS.find((p) => p.id === at)!;
  const set = (t: string) => (setV({ ...v, [at]: t }), setSaved(false));
  const line = (p: Part) => (p === 'rol' ? `Sen ${v.rol} gibi düşün.` : p === 'baglam' ? `Bağlam: ${v.baglam}` : p === 'gorev' ? `Görev: ${v.gorev}` : `Format: ${v.format}`);
  const full = PARTS.filter((p) => v[p.id].trim());
  const text = [...full.map((p) => line(p.id)), full.length ? 'Emin olmadığın yeri belirt, uydurma.' : ''].filter(Boolean).join('\n');
  const risky = RISKY.test(text);

  return (
    <section className="builder2">
      <div className="wrap">
        <div className="builder-in">
          <div className="parts" role="tablist" aria-label="Prompt parçaları">
            {PARTS.map((p) => (
              <button type="button" role="tab" key={p.id} aria-selected={p.id === at} style={{ background: p.color }} onClick={() => setAt(p.id)}>
                {v[p.id].trim() && <Check size={18} strokeWidth={3} aria-hidden />} {p.name}
              </button>
            ))}
          </div>
          <label className="field">
            <span>{part.ask}</span>
            <textarea id="prompt-parca" key={at} rows={2} value={v[at]} placeholder={part.hint} onChange={(e) => set(e.target.value)} />
          </label>
          <div className="row">
            {part.chips.map((c) => (
              <button type="button" key={c} className="tag" onClick={() => set(c)}>
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="builder-out" aria-live="polite">
          {PARTS.map((p) => (
            <button type="button" key={p.id} className={v[p.id].trim() ? 'full' : ''} style={{ background: v[p.id].trim() ? p.color : undefined }} onClick={() => setAt(p.id)}>
              {v[p.id].trim() ? line(p.id) : p.name}
            </button>
          ))}
          {risky && (
            <p className="risk">
              <ShieldAlert size={22} aria-hidden /> Kişisel veri ya da gizli bilgi var gibi. Maskele.
            </p>
          )}
          <div className="row">
            <CopyButton text={text} kind="main" />
            <button
              type="button"
              className="b"
              disabled={!v.gorev.trim()}
              onClick={() => {
                savePrompt(v.gorev.slice(0, 48), text);
                setSaved(true);
              }}
            >
              <Bookmark size={18} aria-hidden /> {saved ? 'Kaydedildi' : 'Sakla'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
