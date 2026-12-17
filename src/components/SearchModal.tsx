import { Award, Compass, Hammer, HandHeart, Languages, MessagesSquare, PenLine, Route, Search, Settings, type LucideIcon } from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { GLOSSARY } from '../data/glossary';
import { MODULES } from '../data/modules';
import { ROLE_BY_ID } from '../data/roles';
import { TAG_BY_ID } from '../data/tags';
import { shortTitle, visualOf } from '../data/visuals';
import { detectTags, rankExpertsByTags } from '../lib/matcher';
import { href, navigate } from '../lib/router';
import { contentTokens } from '../lib/text';
import { Face } from './Face';
import type { Expert } from '../data/types';
import { KIND, type Shown } from '../lib/workshop';
import { useExperts, useWorkshop } from '../services/live';

interface Hit {
  title: string;
  sub: string;
  to: string;
  color: string;
  mark: ReactNode;
  score: number;
}

const icon = (I: LucideIcon) => <I size={20} aria-hidden />;
const PAGES: Hit[] = (
  [
    ['Rotam', 'Sırayla öğren', '/rotam', 'var(--land-route)', Route],
    ['Kime sorayım?', 'Doğru kişiyi bul', '/uzmanlar', 'var(--land-ask)', MessagesSquare],
    ['Pusulam', 'Nerede olduğunu gör', '/pusulam', 'var(--land-me)', Compass],
    ['Atölye', 'Hazırını al, seninkini ekle', '/atolye', 'var(--land-library)', Hammer],
    ['Prompt kur', 'Parçaları birleştir', '/atolye/kur', 'var(--land-library)', PenLine],
    ['Sözlük', 'Terimler', '/sozluk', 'var(--land-library)', Languages],
    ['Mentor iste', 'Talep hazırla', '/topluluk/mentor', 'var(--land-ask)', HandHeart],
    ['Belgem', 'Yazdır', '/belge', 'var(--land-me)', Award],
    ['Ayarlar', 'Tema, yedek', '/ayarlar', 'var(--land-me)', Settings],
  ] as [string, string, string, string, LucideIcon][]
).map(([title, sub, to, color, I]) => ({ title, sub, to, color, mark: icon(I), score: 0 }));

function search(q: string, experts: Expert[], items: Shown[]): Hit[] {
  const words = contentTokens(q);
  if (!words.length) return PAGES;
  const need = Math.ceil(words.length * 0.6);
  const match = (text: string) => {
    const hay = contentTokens(text);
    return words.filter((w) => hay.some((h) => h.startsWith(w) || (w.length > 4 && h.startsWith(w.slice(0, -1))))).length;
  };
  const hits: Hit[] = [];
  const add = (s: number, h: Omit<Hit, 'score'>) => s >= need && hits.push({ ...h, score: s });

  for (const p of PAGES) add(match(`${p.title} ${p.sub}`) && match(`${p.title} ${p.sub}`) + 0.5, p);
  for (const m of MODULES) {
    const V = visualOf(m);
    add(match(`${m.title} ${m.summary} ${m.tags.map((t) => TAG_BY_ID[t]?.label).join(' ')}`), { title: shortTitle(m), sub: `Modül, ${m.track === 'core' ? 'ortak temel' : ROLE_BY_ID[m.track].short}`, to: `/modul/${m.id}`, color: 'var(--land-route)', mark: icon(V.icon) });
  }
  for (const g of GLOSSARY) {
    const s = match(`${g.term} ${g.aliases.join(' ')}`);
    add(s && s + 0.3, { title: g.term.replace(/\s*\(.*\)/, ''), sub: 'Terim', to: `/sozluk/${g.id}`, color: 'var(--land-library)', mark: icon(Languages) });
  }
  for (const i of items) {
    const K = KIND[i.kind];
    const name = match(`${i.title} ${K.name}`);
    add(name ? name + 0.4 : match(i.does), { title: i.title, sub: K.name, to: `/atolye/${i.id}`, color: K.color, mark: icon(K.icon) });
  }
  const tags = detectTags(q);
  const byTopic = tags.length ? rankExpertsByTags(experts, tags, { limit: 3 }).filter((m) => !m.relatedOnly).map((m) => m.expert) : [];
  for (const e of experts) {
    const s = byTopic.includes(e) ? need : match(e.name) && match(e.name) + 1;
    add(s, { title: e.name, sub: e.title, to: `/uzman/${e.id}`, color: 'transparent', mark: <Face id={e.id} name={e.name} size={44} /> });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, 9);
}

export function SearchModal({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('');
  const [at, setAt] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const experts = useExperts();
  const { items } = useWorkshop();
  const list = useMemo(() => search(q, experts, items), [q, experts, items]);
  const asking = q.trim().length > 0;
  const count = list.length + (asking ? 1 : 0);

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    input.current?.focus();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      before?.focus();
    };
  }, []);
  useEffect(() => setAt(0), [q]);

  function go(i: number) {
    const h = list[i];
    if (h) navigate(href(h.to));
    else if (asking) navigate(href('/uzmanlar', { q: q.trim() }));
    onClose();
  }

  return (
    <div className="sheet-back finder-back" onMouseDown={onClose}>
      <div className="finder2" role="dialog" aria-modal="true" aria-label="Ara" onMouseDown={(e) => e.stopPropagation()}>
        <label>
          <Search size={24} aria-hidden />
          <input
            ref={input}
            id="ara"
            value={q}
            placeholder="Ne arıyorsun?"
            aria-label="Ara"
            autoComplete="off"
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose();
              if (e.key === 'ArrowDown') (e.preventDefault(), setAt(Math.min(count - 1, at + 1)));
              if (e.key === 'ArrowUp') (e.preventDefault(), setAt(Math.max(0, at - 1)));
              if (e.key === 'Enter') go(at);
            }}
          />
        </label>
        <ul>
          {list.map((h, i) => (
            <li key={h.to}>
              <button type="button" className={i === at ? 'on' : ''} onMouseMove={() => setAt(i)} onClick={() => go(i)}>
                <b style={{ background: h.color }}>{h.mark}</b>
                <span>
                  <strong>{h.title}</strong>
                  <small>{h.sub}</small>
                </span>
              </button>
            </li>
          ))}
          {asking && (
            <li>
              <button type="button" className={at === list.length ? 'on' : ''} onMouseMove={() => setAt(list.length)} onClick={() => go(list.length)}>
                <b style={{ background: 'var(--land-ask)' }}>
                  <MessagesSquare size={20} aria-hidden />
                </b>
                <span>
                  <strong>“{q.trim()}” için kime sorayım?</strong>
                  <small>Kişi ara</small>
                </span>
              </button>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
