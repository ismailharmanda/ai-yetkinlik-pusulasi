import { useEffect, useMemo, useState } from 'react';
import { Icon } from '../components/Icon';
import { LibraryTabs } from '../components/LibraryTabs';
import { Empty } from '../components/ui';
import { GLOSSARY } from '../data/glossary';
import { MODULE_BY_ID } from '../data/modules';
import { TAG_BY_ID } from '../data/tags';
import type { GlossaryCategory } from '../data/types';
import { href } from '../lib/router';
import { contentTokens } from '../lib/text';

const CATS: { id: GlossaryCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'Tümü' },
  { id: 'temel', label: 'Temel kavramlar' },
  { id: 'gelistirme', label: 'Geliştirme' },
  { id: 'kalite', label: 'Kalite ve güvenlik' },
  { id: 'is', label: 'Proje ve iş' },
];

const SORTED = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term, 'tr'));

export function Glossary({ focus }: { focus?: string }) {
  const [cat, setCat] = useState<GlossaryCategory | 'all'>('all');
  const [q, setQ] = useState('');

  useEffect(() => {
    if (!focus) return;
    const el = document.getElementById(`terim-${focus}`);
    if (el) {
      el.scrollIntoView({ block: 'center' });
      el.classList.add('flash');
      const t = setTimeout(() => el.classList.remove('flash'), 1600);
      return () => clearTimeout(t);
    }
  }, [focus]);

  const list = useMemo(() => {
    const words = contentTokens(q);
    return SORTED.filter((g) => cat === 'all' || g.category === cat).filter((g) => {
      if (words.length === 0) return true;
      const hay = contentTokens(`${g.term} ${g.aliases.join(' ')} ${g.short}`);
      return words.every((w) => hay.some((h) => h.startsWith(w)));
    });
  }, [cat, q]);

  const letters = useMemo(() => {
    const groups = new Map<string, typeof list>();
    for (const g of list) {
      const l = g.term[0].toLocaleUpperCase('tr');
      groups.set(l, [...(groups.get(l) ?? []), g]);
    }
    return [...groups.entries()];
  }, [list]);

  return (
    <div className="page">
      <LibraryTabs active="sozluk" />
      <h1>AI sözlüğü</h1>
      <p className="lead">{GLOSSARY.length} terim, sade Türkçe ve projeden örneklerle. Her terimden ilgili modüllere ve o konunun uzmanlarına geçebilirsin.</p>

      <div className="search-row catalog-search">
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Terim ara: ör. RAG, token, halüsinasyon" aria-label="Terim ara" />
      </div>
      <div className="filter-chips" role="group" aria-label="Kategori">
        {CATS.map((c) => (
          <button type="button" key={c.id} className={`chip ${cat === c.id ? 'chip-primary' : 'chip-neutral'}`} onClick={() => setCat(c.id)}>
            {c.label}
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <Empty icon="search" title="Terim bulunamadı">
          <p className="muted">Aradığın terimi “Kime sorayım?” ile bir uzmana sorabilirsin.</p>
          <a className="btn btn-primary btn-sm" href={href('/uzmanlar', { q: q || undefined })}>
            Uzmana sor
          </a>
        </Empty>
      ) : (
        letters.map(([letter, terms]) => (
          <section key={letter} className="glossary-group">
            <h2 className="glossary-letter">{letter}</h2>
            <div className="glossary-list">
              {terms.map((g) => (
                <article key={g.id} id={`terim-${g.id}`} className="card glossary-term">
                  <h3>{g.term}</h3>
                  <p className="glossary-short">{g.short}</p>
                  <p className="muted">{g.long}</p>
                  <div className="glossary-links">
                    {g.moduleIds
                      .filter((id) => MODULE_BY_ID[id])
                      .map((id) => (
                        <a key={id} className="chip chip-primary" href={href(`/modul/${id}`)}>
                          <Icon name="book" size={12} /> {MODULE_BY_ID[id].title}
                        </a>
                      ))}
                    {g.tags.slice(0, 1).map((t) => (
                      <a key={t} className="chip chip-neutral" href={href('/uzmanlar', { q: TAG_BY_ID[t]?.label ?? g.term })}>
                        <Icon name="users" size={12} /> Kime sorayım?
                      </a>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))
      )}
      <p className="muted small">
        Eksik bir terim mi var? AI Community kanalına yaz, bir sonraki sürüme ekleyelim.
      </p>
    </div>
  );
}
