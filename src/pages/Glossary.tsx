import { ArrowRight, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { PageHead } from '../components/PageHead';
import { ModuleTile, Sheet } from '../components/parts';
import { GLOSSARY } from '../data/glossary';
import { MODULE_BY_ID } from '../data/modules';
import { TAG_BY_ID } from '../data/tags';
import type { GlossaryCategory, GlossaryTerm } from '../data/types';
import { VISUALS } from '../data/visuals';
import { href } from '../lib/router';
import { useAppState } from '../lib/store';
import { contentTokens } from '../lib/text';
import { libraryTabs } from './Catalog';

const CATS: [GlossaryCategory, string, string][] = [
  ['temel', 'Temel', 'var(--land-home)'],
  ['gelistirme', 'Geliştirme', 'var(--land-ask)'],
  ['kalite', 'Kalite ve güvenlik', 'var(--land-route)'],
  ['is', 'Proje ve iş', 'var(--land-me)'],
];
const COLOR = Object.fromEntries(CATS.map(([id, , c]) => [id, c]));
const SORTED = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term, 'tr'));

export function Glossary({ focus }: { focus?: string }) {
  const { completed } = useAppState();
  const [cat, setCat] = useState<GlossaryCategory | null>(null);
  const [q, setQ] = useState('');
  const [open, setOpen] = useState<GlossaryTerm | null>(null);
  useEffect(() => setOpen(GLOSSARY.find((g) => g.id === focus) ?? null), [focus]);

  const list = useMemo(() => {
    const words = contentTokens(q);
    return SORTED.filter((g) => (!cat || g.category === cat) && (!words.length || words.every((w) => contentTokens(`${g.term} ${g.aliases.join(' ')} ${g.short}`).some((h) => h.startsWith(w)))));
  }, [cat, q]);

  return (
    <>
      <PageHead title="Sözlük" text="Duyduğun ama soramadığın terimler." tabs={libraryTabs('sozluk')}>
        <label className="head-search">
          <Search size={20} aria-hidden />
          <input id="terim-ara" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Terim yaz" aria-label="Terim ara" />
        </label>
      </PageHead>
      <div className="wrap band stack">
        <div className="scroller" role="group" aria-label="Konu">
          <button type="button" className={`tag ${!cat ? 'on' : ''}`} onClick={() => setCat(null)}>
            Hepsi
          </button>
          {CATS.map(([id, name, c]) => (
            <button type="button" key={id} className={`tag ${cat === id ? 'on' : ''}`} style={cat === id ? undefined : { background: c }} aria-pressed={cat === id} onClick={() => setCat(id)}>
              {name}
            </button>
          ))}
        </div>
        {list.length === 0 && (
          <p className="row">
            Bu terim yok.
            <a className="b" href={href('/uzmanlar', { q })}>
              Birine sor <ArrowRight size={17} aria-hidden />
            </a>
          </p>
        )}
        <div className="terms2">
          {list.map((g) => {
            const Icon = VISUALS[g.tags[0]]?.icon ?? Search;
            return (
              <button type="button" key={g.id} style={{ background: COLOR[g.category] }} onClick={() => setOpen(g)}>
                <Icon size={24} aria-hidden />
                <strong>{g.term.replace(/\s*\(.*\)/, '')}</strong>
                <span>{g.short}</span>
              </button>
            );
          })}
        </div>
      </div>
      {open && (
        <Sheet title={open.term} onClose={() => setOpen(null)}>
          <div className="stack">
            <p className="term-short">{open.short}</p>
            <p>{open.long}</p>
            <div className="stack">
              {open.moduleIds.slice(0, 2).map((id) => MODULE_BY_ID[id] && <ModuleTile key={id} module={MODULE_BY_ID[id]} done={completed.includes(id)} />)}
            </div>
            <a className="b" href={href('/uzmanlar', { q: TAG_BY_ID[open.tags[0]]?.label ?? open.term })}>
              Kime sorayım? <ArrowRight size={17} aria-hidden />
            </a>
          </div>
        </Sheet>
      )}
    </>
  );
}
