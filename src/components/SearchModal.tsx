import { useEffect, useMemo, useRef, useState } from 'react';
import { EXPERTS } from '../data/experts';
import { GLOSSARY } from '../data/glossary';
import { MODULES } from '../data/modules';
import { ROLE_BY_ID } from '../data/roles';
import { TAG_BY_ID } from '../data/tags';
import { detectTags, rankExpertsByTags } from '../lib/matcher';
import { href, navigate } from '../lib/router';
import { contentTokens } from '../lib/text';
import { Icon, type IconName } from './Icon';

interface Hit {
  kind: 'Modül' | 'Uzman' | 'Terim' | 'Sayfa';
  icon: IconName;
  title: string;
  sub: string;
  to: string;
}

const PAGES: Hit[] = [
  { kind: 'Sayfa', icon: 'route', title: 'Rotam', sub: 'Kişisel öğrenme rotan', to: '/rotam' },
  { kind: 'Sayfa', icon: 'compass', title: 'Yetkinlik pusulam', sub: 'Değerlendirme, radar ve rozetler', to: '/pusulam' },
  { kind: 'Sayfa', icon: 'bulb', title: 'Prompt kütüphanesi', sub: 'Örnek prompt’lar ve prompt oluşturucu', to: '/prompt' },
  { kind: 'Sayfa', icon: 'layers', title: 'Sözlük', sub: 'AI terimleri', to: '/sozluk' },
  { kind: 'Sayfa', icon: 'chat', title: 'Mentor eşleştirme', sub: 'Mentor talebi oluştur', to: '/topluluk/mentor' },
  { kind: 'Sayfa', icon: 'sliders', title: 'Ayarlar ve verilerim', sub: 'Tema, yedekleme, sıfırlama', to: '/ayarlar' },
];

function match(words: string[], text: string): number {
  const hay = contentTokens(text);
  let s = 0;
  for (const w of words) if (hay.some((h) => h.startsWith(w) || (w.length >= 5 && h.startsWith(w.slice(0, -1))))) s++;
  return s;
}

function search(q: string): Hit[] {
  const words = contentTokens(q);
  if (words.length === 0) return PAGES;
  const need = Math.max(1, Math.ceil(words.length * 0.6));
  const hits: (Hit & { score: number })[] = [];

  for (const p of PAGES) {
    const s = match(words, `${p.title} ${p.sub}`);
    if (s >= need) hits.push({ ...p, score: s + 0.5 });
  }
  for (const m of MODULES) {
    const s = match(words, `${m.title} ${m.summary} ${m.tags.map((t) => TAG_BY_ID[t]?.label).join(' ')}`);
    if (s >= need) hits.push({ kind: 'Modül', icon: 'book', title: m.title, sub: m.track === 'core' ? 'Ortak Temel' : ROLE_BY_ID[m.track].title, to: `/modul/${m.id}`, score: s });
  }
  for (const g of GLOSSARY) {
    const s = match(words, `${g.term} ${g.aliases.join(' ')}`);
    if (s >= need) hits.push({ kind: 'Terim', icon: 'layers', title: g.term, sub: g.short, to: `/sozluk/${g.id}`, score: s + 0.3 });
  }
  const tags = detectTags(q);
  const experts = tags.length ? rankExpertsByTags(EXPERTS, tags, { limit: 3 }).filter((m) => !m.relatedOnly) : [];
  for (const e of experts) hits.push({ kind: 'Uzman', icon: 'users', title: e.expert.name, sub: e.expert.title, to: `/uzman/${e.expert.id}`, score: 1 });
  for (const e of EXPERTS) {
    if (experts.some((x) => x.expert.id === e.id)) continue;
    const s = match(words, e.name);
    if (s >= need) hits.push({ kind: 'Uzman', icon: 'users', title: e.name, sub: e.title, to: `/uzman/${e.id}`, score: s + 1 });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, 12);
}

export function SearchModal({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const results = useMemo(() => search(q), [q]);

  useEffect(() => {
    input.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);
  useEffect(() => setActive(0), [q]);

  function go(h: Hit | undefined) {
    if (!h) {
      if (q.trim()) {
        navigate(href('/uzmanlar', { q: q.trim() }));
        onClose();
      }
      return;
    }
    navigate(href(h.to));
    onClose();
  }

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="search-modal" role="dialog" aria-modal="true" aria-label="Ara" onMouseDown={(e) => e.stopPropagation()}>
        <div className="search-modal-input">
          <Icon name="search" size={18} />
          <input
            ref={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Modül, terim, uzman ya da sayfa ara…"
            aria-label="Ara"
            aria-controls="search-results"
            aria-activedescendant={results[active] ? `sr-${active}` : undefined}
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose();
              else if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActive((a) => Math.min(results.length - 1, a + 1));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActive((a) => Math.max(0, a - 1));
              } else if (e.key === 'Enter') go(results[active]);
            }}
          />
          <kbd>Esc</kbd>
        </div>
        <ul id="search-results" className="search-results" role="listbox">
          {results.map((h, i) => (
            <li key={`${h.kind}-${h.to}`} id={`sr-${i}`} role="option" aria-selected={i === active} className={i === active ? 'active' : ''} onMouseEnter={() => setActive(i)} onClick={() => go(h)}>
              <Icon name={h.icon} size={16} />
              <span className="sr-text">
                <strong>{h.title}</strong>
                <span className="muted small">{h.sub}</span>
              </span>
              <span className="sr-kind">{h.kind}</span>
            </li>
          ))}
          {q.trim() && (
            <li className="sr-ask" onClick={() => go(undefined)}>
              <Icon name="users" size={16} />
              <span className="sr-text">
                <strong>“{q.trim()}” konusunda kime sorayım?</strong>
                <span className="muted small">Uzman bulucuda ara</span>
              </span>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
