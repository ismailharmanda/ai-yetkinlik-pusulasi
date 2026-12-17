import { BookOpen, Languages, Layers, Mountain, PenLine, Search, Sprout, TreePine } from 'lucide-react';
import { PageHead, type Tab } from '../components/PageHead';
import { useEffect, useRef } from 'react';
import { ModuleTile } from '../components/parts';
import { modulesOfTrack } from '../data/modules';
import { ROLES } from '../data/roles';
import type { TrackId } from '../data/types';
import { ROLE_ICON } from '../data/visuals';
import { href } from '../lib/router';
import { useAppState } from '../lib/store';

export const libraryTabs = (on: 'modul' | 'prompt' | 'sozluk'): Tab[] => [
  { to: '/mufredat', label: 'Modüller', icon: BookOpen, on: on === 'modul' },
  { to: '/prompt', label: 'Prompt’lar', icon: PenLine, on: on === 'prompt' },
  { to: '/sozluk', label: 'Sözlük', icon: Languages, on: on === 'sozluk' },
];

export const openSearch = () => window.dispatchEvent(new Event('pusula:ara'));

export function SearchButton() {
  return (
    <button type="button" className="b ghost only-small" onClick={openSearch}>
      <Search size={18} aria-hidden /> Her yerde ara
    </button>
  );
}

const LEVELS = [
  [1, 'Başlangıç', Sprout],
  [2, 'Orta', TreePine],
  [3, 'İleri', Mountain],
] as const;

export function Catalog({ track }: { track?: string }) {
  const { completed, profile, quizResults } = useAppState();
  const active = (track === 'core' || ROLES.some((r) => r.id === track) ? track : (profile?.role ?? 'core')) as TrackId;
  const list = modulesOfTrack(active);
  const here = useRef<HTMLAnchorElement>(null);
  // Mobilde rol şeridi kayar; seçili rol görünür kalsın
  useEffect(() => {
    here.current?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [active]);

  return (
    <>
      <PageHead title="Kütüphane" text="Her rolün modülleri. Sıra yok, istediğini aç." tabs={libraryTabs('modul')}>
        <SearchButton />
      </PageHead>
      <div className="wrap band stack">
        <nav className="roles" aria-label="Rol">
          {[{ id: 'core' as TrackId, short: 'Ortak temel' }, ...ROLES].map((r) => {
            const Icon = r.id === 'core' ? Layers : ROLE_ICON[r.id as keyof typeof ROLE_ICON];
            return (
              <a key={r.id} ref={r.id === active ? here : undefined} href={href(`/mufredat/${r.id}`)} aria-current={r.id === active ? 'page' : undefined}>
                <Icon size={26} strokeWidth={1.8} aria-hidden />
                {r.short}
              </a>
            );
          })}
        </nav>
        {active === 'core' ? (
          <div className="tiles">
            {list.map((m) => (
              <ModuleTile key={m.id} module={m} done={completed.includes(m.id)} quiz={quizResults[m.id]} />
            ))}
          </div>
        ) : (
          <div className="climb">
            {LEVELS.map(([lvl, name, Icon]) => (
              <section key={lvl} className={`lvl${lvl}`}>
                <h2>
                  <Icon size={26} aria-hidden /> {name}
                </h2>
                {list
                  .filter((m) => m.level === lvl)
                  .map((m) => (
                    <ModuleTile key={m.id} module={m} done={completed.includes(m.id)} quiz={quizResults[m.id]} />
                  ))}
              </section>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
