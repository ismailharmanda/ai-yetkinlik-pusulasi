import { ArrowLeft, CalendarClock, GraduationCap, MapPin, MessagesSquare, Search, Send, ShieldAlert, UserPlus, Users } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { ExpertWeb } from '../components/ExpertWeb';
import { Face } from '../components/Face';
import { RISKY } from '../components/FillPrompt';
import { Contours, PageHead, type Tab } from '../components/PageHead';
import { CopyButton, ModuleTile, Sheet } from '../components/parts';
import { MODULES } from '../data/modules';
import { TAG_BY_ID } from '../data/tags';
import type { Expert, TagId } from '../data/types';
import { modulesForQuery, type ExpertMatch, type FindResult } from '../lib/matcher';
import { href, navigate } from '../lib/router';
import { rememberQuery, useAppState } from '../lib/store';
import { findExperts, useExperts, useExpertsDown } from '../services/live';

export const askTabs = (on: 'find' | 'mentor' | 'group'): Tab[] => [
  { to: '/uzmanlar', label: 'Uzman bul', icon: MessagesSquare, on: on === 'find' },
  { to: '/topluluk/mentor', label: 'Mentor iste', icon: UserPlus, on: on === 'mentor' },
  { to: '/topluluk', label: 'Çalışma grubu', icon: Users, on: on === 'group' },
];

const AREAS: [string, TagId[]][] = [
  ['Başlangıç', ['prompt', 'llm-basics', 'meetings', 'responsible-ai']],
  ['Kod', ['ai-coding', 'code-review', 'backend-dev', 'legacy', 'docs', 'frontend-ai']],
  ['Mobil', ['mobile-ai', 'on-device']],
  ['AI sistemleri', ['llm-api', 'rag', 'agents', 'evals', 'ml-basics']],
  ['Veri', ['sql-data', 'ml-basics']],
  ['Test ve güvenlik', ['testing-ai', 'test-automation', 'llm-security']],
  ['Analiz ve proje', ['requirements', 'process', 'use-case', 'project-mgmt', 'ai-projects', 'cost']],
  ['Tasarım', ['ai-ux', 'accessibility', 'ux-research', 'design-gen']],
  ['Altyapı', ['iac', 'observability', 'llmops']],
];
const TRY = ['Playwright testlerini AI ile nasıl yazdırırım?', 'Müşteri verisini AI’a verebilir miyim?', 'RAG için hangi veritabanı?', 'Nereden başlamalıyım?'];

export function Experts({ query }: { query: string }) {
  const { profile, completed } = useAppState();
  const experts = useExperts();
  const down = useExpertsDown();
  const [text, setText] = useState(query);
  const [result, setResult] = useState<FindResult | null>(null);
  const [sel, setSel] = useState('');

  useEffect(() => {
    setText(query);
    let live = true;
    if (!query.trim() || !experts.length) {
      setResult(null);
      return;
    }
    rememberQuery(query);
    findExperts(experts, query, { role: profile?.role, limit: 5 }).then((r) => {
      if (!live) return;
      setResult(r);
      setSel(r.matches[0]?.expert.id ?? '');
    });
    return () => {
      live = false;
    };
  }, [query, profile?.role, experts]);

  const related = useMemo(() => (query.trim() ? modulesForQuery(MODULES, query, 3) : []), [query]);
  const match = result?.matches.find((m) => m.expert.id === sel);
  // Konu tanınmadıysa başlangıç sorularına bakan kişi
  const guide = result?.matches[0]?.expert ?? experts.find((e) => e.skills.some((s) => s.tag === 'llm-basics' && s.level === 3)) ?? experts[0];

  return (
    <>
      <PageHead title="Kime sorayım?" tabs={askTabs('find')}>
        <form
          className="ask-line ask-head"
          onSubmit={(e) => {
            e.preventDefault();
            navigate(href('/uzmanlar', { q: text.trim() || undefined }));
          }}
        >
          <input id="ask-q" type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder="Takıldığın şeyi yaz" aria-label="Sorun" autoComplete="off" />
          <button className="b main big" type="submit" aria-label="Bul">
            <Search size={20} aria-hidden /> <span>Bul</span>
          </button>
        </form>
      </PageHead>

      {down && <p className="wrap band">Uzman listesine şu an ulaşılamıyor. Bağlantın gelince tekrar dene.</p>}
      {!query && !down && <Everyone />}

      {query && result && (
        <div className="wrap band">
          {result.matches.length > 0 && result.tags.length > 0 ? (
            <div className="found">
              <ExpertWeb key={query} result={result} selected={sel} onSelect={setSel} />
              {match && <Person key={sel} expert={match.expert} match={match} query={query} />}
            </div>
          ) : (
            <div className="found">
              <div className="stack">
                <h2>Konuyu tam çıkaramadım</h2>
                <p>Biraz daha belirgin yaz ya da topluluk liderine sor.</p>
                <div className="row">
                  {TRY.slice(0, 3).map((t) => (
                    <a key={t} className="tag" href={href('/uzmanlar', { q: t })}>
                      {t}
                    </a>
                  ))}
                </div>
              </div>
              {guide && <Person expert={guide} match={result.matches[0]} query={query} />}
            </div>
          )}
          {related.length > 0 && (
            <section className="stack learn-it">
              <h2>Ya da kendin öğren</h2>
              <div className="tiles">
                {related.map((m) => (
                  <ModuleTile key={m.id} module={m} done={completed.includes(m.id)} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </>
  );
}

function Everyone() {
  const experts = useExperts();
  const [area, setArea] = useState(-1);
  const tags = area < 0 ? null : AREAS[area][1];
  const strong = (e: Expert) => !tags || e.skills.some((s) => tags.includes(s.tag) && s.level > 1);
  const top = (e: Expert) => TAG_BY_ID[(tags && e.skills.filter((s) => tags.includes(s.tag)).sort((a, b) => b.level - a.level)[0]?.tag) || e.skills[0].tag]?.label;
  return (
    <div className="wrap band stack">
      <div className="scroller tries">
        <b>Örneğin</b>
        {TRY.map((t) => (
          <a key={t} className="tag" href={href('/uzmanlar', { q: t })}>
            {t}
          </a>
        ))}
      </div>
      <h2>Ekibi tanı</h2>
      <div className="scroller" role="group" aria-label="Alan">
        {['Herkes', ...AREAS.map(([n]) => n)].map((n, i) => (
          <button type="button" key={n} className={`tag ${area === i - 1 ? 'on' : ''}`} aria-pressed={area === i - 1} onClick={() => setArea(i - 1)}>
            {n}
          </button>
        ))}
      </div>
      <ul className="everyone">
        {[...experts].sort((a, b) => Number(strong(b)) - Number(strong(a))).map((e) => (
          <li key={e.id} className={strong(e) ? '' : 'away'}>
            <a href={href(`/uzman/${e.id}`)}>
              <Face id={e.id} name={e.name} size={112} />
              <strong>{e.name}</strong>
              <small>{top(e)}</small>
            </a>
          </li>
        ))}
      </ul>
      {experts.some((e) => e.synthetic) && <p className="soft small">Kişiler kurgusaldır. Gerçek çalışan dizini bu sürümde yok.</p>}
    </div>
  );
}

const LEVEL = ['', 'Bilgili', 'Deneyimli', 'Uzman'];

/** Kişi kartı: yüz, güçlü konular (çubuk), ne zaman, tek eylem. */
function Person({ expert: e, match, query, bare }: { expert: Expert; match?: ExpertMatch; query?: string; bare?: boolean }) {
  const [draft, setDraft] = useState(false);
  const skills = [...e.skills].sort((a, b) => Number(match?.matchedTags.includes(b.tag)) - Number(match?.matchedTags.includes(a.tag)) || b.level - a.level).slice(0, 4);
  return (
    <article className="person">
      {!bare && <header>
        <Face id={e.id} name={e.name} size={120} />
        <div>
          <h2>
            <a href={href(`/uzman/${e.id}`)}>{e.name}</a>
          </h2>
          <p>{e.title}</p>
        </div>
      </header>}
      <ul className="skill">
        {skills.map((s) => (
          <li key={s.tag} className={match?.matchedTags.includes(s.tag) ? 'hit' : ''}>
            <span>{TAG_BY_ID[s.tag]?.label}</span>
            <i role="img" aria-label={LEVEL[s.level]}>
              {[1, 2, 3].map((n) => (
                <b key={n} className={n <= s.level ? 'on' : ''} />
              ))}
            </i>
          </li>
        ))}
      </ul>
      <p className="facts2">
        <span>
          <CalendarClock size={18} aria-hidden /> {e.availability}
        </span>
        <span>
          <MapPin size={18} aria-hidden /> {e.location}
        </span>
        {e.mentoring && (
          <span>
            <GraduationCap size={18} aria-hidden /> Mentor
          </span>
        )}
      </p>
      <button type="button" className="b main big" onClick={() => setDraft(true)}>
        <Send size={19} aria-hidden /> Mesaj hazırla
      </button>
      {e.synthetic && <small className="soft">Kurgusal kişi</small>}
      {draft && <Draft expert={e} match={match} query={query} onClose={() => setDraft(false)} />}
    </article>
  );
}

/** İki kısa soru, bağlamı olan bir mesaj: karşı tarafın "ne denedin?" diye sormasına gerek kalmaz. */
function Draft({ expert: e, match, query, onClose }: { expert: Expert; match?: ExpertMatch; query?: string; onClose: () => void }) {
  const topic = TAG_BY_ID[match?.matchedTags[0] ?? e.skills[0].tag]?.label;
  const [q, setQ] = useState(query ?? '');
  const [tried, setTried] = useState('');
  const [stuck, setStuck] = useState('');
  const lines = [
    `Merhaba ${e.name.split(' ')[0]},`,
    q.trim() || `${topic} konusunda fikrini almak istiyorum.`,
    tried.trim() && `Şunu denedim: ${tried.trim()}`,
    stuck.trim() && `Takıldığım yer: ${stuck.trim()}`,
    `15 dakika konuşabilir miyiz? Sana uyan zaman: ${e.availability}.`,
  ].filter(Boolean) as string[];
  return (
    <Sheet title={`${e.name.split(' ')[0]} için mesaj`} onClose={onClose}>
      <div className="stack">
        <label className="field">
          Sorun
          <input id="msg-q" value={q} onChange={(ev) => setQ(ev.target.value)} placeholder={topic} />
        </label>
        <div className="two">
          <label className="field">
            Ne denedin?
            <input id="msg-denedim" value={tried} onChange={(ev) => setTried(ev.target.value)} placeholder="Dokümandaki örneği" />
          </label>
          <label className="field">
            Nerede takıldın?
            <input id="msg-takildim" value={stuck} onChange={(ev) => setStuck(ev.target.value)} placeholder="Cevap yarım geliyor" />
          </label>
        </div>
        <div className="msg" aria-live="polite">
          <Face id={e.id} name={e.name} size={44} />
          <div>
            {lines.map((l) => (
              <p key={l.slice(0, 14)}>{l}</p>
            ))}
          </div>
        </div>
        {RISKY.test(lines.slice(1, -1).join(' ')) && (
          <p className="risk">
            <ShieldAlert size={22} aria-hidden /> Kişisel veri ya da gizli bilgi var gibi. Maskele.
          </p>
        )}
        <CopyButton text={lines.join('\n\n')} label="Kopyala, Teams’e yapıştır" kind="main big" />
      </div>
    </Sheet>
  );
}

export function ExpertDetail({ id }: { id?: string }) {
  const { completed } = useAppState();
  const e = useExperts().find((x) => x.id === id);
  if (!e) return <PageHead title="Bu kişi haritada yok" tabs={askTabs('find')} />;
  const strong = new Set(e.skills.filter((s) => s.level >= 2).map((s) => s.tag));
  const modules = MODULES.filter((m) => strong.has(m.tags[0]))
    .sort((a, b) => a.level - b.level)
    .slice(0, 6);
  return (
    <>
      <header className="head who">
        <Contours />
        <div className="wrap">
          <div className="crumbs">
            <button type="button" className="b ghost" onClick={() => (history.length > 1 ? history.back() : navigate(href('/uzmanlar')))}>
              <ArrowLeft size={18} aria-hidden /> Geri
            </button>
          </div>
          <Face id={e.id} name={e.name} size={184} />
          <div>
            <h1>{e.name}</h1>
            <p>
              {e.title}, {e.unit}
            </p>
          </div>
        </div>
      </header>
      <div className="wrap band">
        <div className="found even">
          <Person expert={e} bare />
          <div className="stack">
            <h2>Bana sor</h2>
            <ul className="bubbles">
              {e.askMe.map((a, i) => (
                <li key={a} style={{ animationDelay: `${0.15 + i * 0.15}s` }}>
                  {a}
                </li>
              ))}
            </ul>
            <p>{e.bio}</p>
          </div>
        </div>
        {modules.length > 0 && (
          <section className="stack learn-it">
            <h2>Anlattığı konular</h2>
            <div className="tiles">
              {modules.map((m) => (
                <ModuleTile key={m.id} module={m} done={completed.includes(m.id)} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
