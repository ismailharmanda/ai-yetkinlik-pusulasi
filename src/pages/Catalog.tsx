import { useMemo, useState } from 'react';
import { Icon } from '../components/Icon';
import { LibraryTabs } from '../components/LibraryTabs';
import { Empty, ModuleCard } from '../components/ui';
import { MODULES, modulesOfTrack } from '../data/modules';
import { LEVEL_LABEL, ROLES, ROLE_BY_ID } from '../data/roles';
import type { Level, TrackId } from '../data/types';
import { formatMinutes } from '../lib/route';
import { href } from '../lib/router';
import { useAppState } from '../lib/store';
import { contentTokens } from '../lib/text';
import { TAG_BY_ID } from '../data/tags';

const TRACKS: { id: TrackId; label: string }[] = [{ id: 'core', label: 'Ortak Temel' }, ...ROLES.map((r) => ({ id: r.id as TrackId, label: r.short }))];

export function Catalog({ track }: { track?: string }) {
  const { completed, profile, quizResults } = useAppState();
  const [search, setSearch] = useState('');
  const active: TrackId = (TRACKS.find((t) => t.id === track)?.id ?? (profile?.role as TrackId | undefined) ?? 'core') as TrackId;

  const searchResults = useMemo(() => {
    const q = contentTokens(search);
    if (q.length === 0) return null;
    return MODULES.map((m) => {
      const hay = contentTokens([m.title, m.summary, ...m.tags.map((t) => TAG_BY_ID[t]?.label ?? ''), ...m.lesson.map((l) => l.heading)].join(' '));
      const score = q.filter((w) => hay.some((h) => h.startsWith(w) || (w.length >= 5 && h.startsWith(w.slice(0, -1))))).length;
      return { m, score };
    })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score || a.m.level - b.m.level)
      .map((x) => x.m);
  }, [search]);

  const modules = modulesOfTrack(active);
  const info = active === 'core' ? null : ROLE_BY_ID[active];
  const total = modules.reduce((s, m) => s + m.durationMin, 0);

  return (
    <div className="page">
      <LibraryTabs active="mufredat" />
      <h1>Müfredat</h1>
      <p className="lead">Tüm roller için hazırlanmış modüller. Rotan dışındaki rollere de göz atabilir, istediğin modülü tamamlayabilirsin.</p>

      <div className="search-row catalog-search">
        <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Modüllerde ara: ör. kabul kriteri, Terraform, erişilebilirlik" aria-label="Modüllerde ara" />
      </div>

      {searchResults ? (
        <section>
          <p className="muted">
            “{search}” için {searchResults.length} modül
          </p>
          {searchResults.length === 0 ? (
            <Empty icon="search" title="Sonuç yok">
              <p className="muted">Farklı bir kelime dene ya da “Kime sorayım?” ile bir uzmana sor.</p>
            </Empty>
          ) : (
            <div className="module-list">
              {searchResults.map((m) => (
                <ModuleCard key={m.id} module={m} done={completed.includes(m.id)} quiz={quizResults[m.id]} />
              ))}
            </div>
          )}
        </section>
      ) : (
        <>
          <div className="track-tabs" role="tablist" aria-label="Rol seç">
            {TRACKS.map((t) => (
              <a key={t.id} role="tab" aria-selected={t.id === active} className={t.id === active ? 'active' : ''} href={href(`/mufredat/${t.id}`)}>
                {t.label}
              </a>
            ))}
          </div>

          <section className="card track-intro">
            <div>
              <h2>{info ? info.title : 'Ortak Temel'}</h2>
              <p className="muted">{info ? info.description : 'Her rolün rotası bu dört modülle başlar. Sorumlu AI modülü herkes için zorunludur.'}</p>
              {info && (
                <ul className="focus-list">
                  {info.focus.map((f) => (
                    <li key={f}>
                      <Icon name="check" size={14} /> {f}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="track-totals">
              <strong>{modules.length}</strong> modül
              <span className="muted">· {formatMinutes(total)}</span>
            </div>
          </section>

          {([1, 2, 3] as Level[]).map((lvl) => {
            const list = modules.filter((m) => m.level === lvl);
            if (list.length === 0) return null;
            return (
              <section key={lvl} className="phase">
                <h2 className="h-section">{LEVEL_LABEL[lvl]}</h2>
                <div className="module-list">
                  {list.map((m) => (
                    <ModuleCard key={m.id} module={m} done={completed.includes(m.id)} quiz={quizResults[m.id]} />
                  ))}
                </div>
              </section>
            );
          })}
        </>
      )}
    </div>
  );
}
