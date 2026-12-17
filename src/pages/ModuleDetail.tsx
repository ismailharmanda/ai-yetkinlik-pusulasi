import { ArrowLeft, ArrowRight, Check, ExternalLink, Footprints, LifeBuoy, NotebookPen, Timer, TriangleAlert, X } from 'lucide-react';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Concept, LessonArt, LESSON_COLORS } from '../components/Concept';
import { Diagram } from '../components/Diagram';
import { Face } from '../components/Face';
import { LABS } from '../components/Labs';
import { Flag } from '../components/Landscape';
import { FillPrompt } from '../components/FillPrompt';
import { Quiz } from '../components/Quiz';
import { Sheet } from '../components/parts';
import { DIAGRAMS } from '../data/diagrams';
import { MODULE_BY_ID, modulesOfTrack } from '../data/modules';
import { TAG_BY_ID } from '../data/tags';
import type { GlossaryTerm, Module } from '../data/types';
import { shortTitle } from '../data/visuals';
import { termsInText } from '../lib/glossary';
import { expertsForModule } from '../lib/matcher';
import { useLearning } from '../lib/progress';
import { formatMinutes, lessonMinutes } from '../lib/route';
import { href, navigate } from '../lib/router';
import { markCompleted, saveNote, savePractice, toggleCompleted } from '../lib/store';
import { useExperts } from '../services/live';

// Ders oynatıcı: ekran başına tek fikir.
// Kapak → dersler → uygulama → prompt → tuzaklar → test → bayrak.

type Step = { id: string; label: string; view: ReactNode };

/** İlk cümle büyük yazılır: kartı sadece onu okuyarak da geçebilirsin. */
function split(body: string): [string, string] {
  const parts = body.split(/(?<=[.!?…”])\s+(?=[A-ZÇĞİÖŞÜ“])/);
  let lead = parts.shift() ?? '';
  if (lead.length < 45 && parts.length) lead += ` ${parts.shift()}`;
  return [lead, parts.join(' ')];
}

const remembered = (id: string) => {
  try {
    return Number(sessionStorage.getItem(`adim:${id}`)) || 0;
  } catch {
    return 0;
  }
};

export function ModuleDetail({ id }: { id?: string }) {
  const module = id ? MODULE_BY_ID[id] : undefined;
  if (!module)
    return (
      <div className="wrap band stack">
        <h1>Bu durak haritada yok</h1>
        <p>
          <a className="b main" href={href('/mufredat')}>
            Kütüphaneye git
          </a>
        </p>
      </div>
    );
  return <Player module={module} />;
}

function Player({ module: m }: { module: Module }) {
  const L = useLearning();
  const { profile, completed, notes } = L.state;
  const [at, setAt] = useState(() => remembered(m.id));
  const [sheet, setSheet] = useState<'help' | 'note' | GlossaryTerm | null>(null);

  const next = useMemo(() => {
    const route = L.route?.phases.flatMap((p) => p.items) ?? [];
    const inRoute = route.some((i) => i.module.id === m.id);
    const open = route.filter((i) => i.required && !completed.includes(i.module.id) && i.module.id !== m.id);
    if (inRoute) return open[0]?.module;
    const list = modulesOfTrack(m.track);
    return list[list.findIndex((x) => x.id === m.id) + 1];
  }, [L.route, completed, m]);

  const steps: Step[] = [
    { id: 'kapak', label: 'Kapak', view: <Cover module={m} done={completed.includes(m.id)} /> },
    ...m.lesson.map((s, i) => ({ id: `ders-${i}`, label: s.heading, view: <Lesson module={m} i={i} onTerm={setSheet} /> })),
    { id: 'uygula', label: 'Şimdi sen dene', view: <Practice module={m} /> },
    { id: 'prompt', label: 'Kopyala, kullan', view: <Prompts module={m} /> },
    { id: 'tuzak', label: 'Tuzaklar', view: <Traps module={m} /> },
    { id: 'test', label: 'Mini test', view: <Quiz module={m} onDone={() => setAt(m.lesson.length + 5)} onLesson={(n) => setAt(n + 1)} /> },
    { id: 'bitis', label: 'Bitiş', view: <Finish module={m} next={next} /> },
  ];
  const i = Math.min(at, steps.length - 1);
  const last = i === steps.length - 1;
  const testing = steps[i].id === 'test';
  const n = m.lesson.length;
  const groups = [
    { label: 'Öğren', from: 0, size: n + 1 },
    { label: 'Uygula', from: n + 1, size: 3 },
    { label: 'Kanıtla', from: n + 4, size: 2 },
  ];
  const back = profile ? '/rotam' : '/mufredat';

  useEffect(() => {
    try {
      sessionStorage.setItem(`adim:${m.id}`, String(last ? 0 : i));
    } catch {
      /* depolama yoksa adım hatırlanmaz */
    }
    window.scrollTo({ top: 0 });
  }, [i, last, m.id]);

  useEffect(() => {
    const onKey = (ev: KeyboardEvent) => {
      const t = ev.target;
      if (sheet || (t instanceof HTMLElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName))) return;
      if (ev.key === 'ArrowRight') setAt((x) => Math.min(x + 1, steps.length - 1));
      if (ev.key === 'ArrowLeft') setAt((x) => Math.max(0, Math.min(x, steps.length - 1) - 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sheet, steps.length]);

  return (
    <article className="player">
      <header className="player-bar">
        <a className="b icon" href={href(back)} aria-label="Dersten çık">
          <X size={20} aria-hidden />
        </a>
        <ol aria-label={`Adım ${i + 1} / ${steps.length}`}>
          {groups.map((g) => {
            const here = i >= g.from && i < g.from + g.size;
            return (
              <li key={g.label} style={{ flexGrow: g.size }}>
                <button type="button" aria-current={here ? 'step' : undefined} onClick={() => setAt(g.from)}>
                  <i>
                    <b style={{ width: `${(Math.max(0, Math.min(g.size, i - g.from + 1)) / g.size) * 100}%` }} />
                  </i>
                  {g.label}
                </button>
              </li>
            );
          })}
        </ol>
        <button type="button" className="b icon" aria-label="Not al" title="Not al" onClick={() => setSheet('note')}>
          <NotebookPen size={19} aria-hidden />
          {notes[m.id] && <i className="dot" />}
        </button>
        <button type="button" className="b help" onClick={() => setSheet('help')}>
          <LifeBuoy size={19} aria-hidden /> Takıldım
        </button>
      </header>

      <div className="player-step" key={steps[i].id}>
        {steps[i].view}
      </div>

      {!last && !testing && (
        <footer className="player-nav">
          <button type="button" className="b" disabled={i === 0} onClick={() => setAt(i - 1)}>
            <ArrowLeft size={18} aria-hidden /> Geri
          </button>
          <span className="soft small">{steps[i + 1] && `Sırada: ${steps[i + 1].label}`}</span>
          <button type="button" className="b main" onClick={() => setAt(i + 1)}>
            {i === 0 ? 'Başla' : 'Devam'} <ArrowRight size={18} aria-hidden />
          </button>
        </footer>
      )}

      {sheet === 'help' && <Help module={m} onClose={() => setSheet(null)} />}
      {sheet === 'note' && <Note module={m} text={notes[m.id] ?? ''} onClose={() => setSheet(null)} />}
      {sheet && typeof sheet === 'object' && (
        <Sheet title={sheet.term} onClose={() => setSheet(null)}>
          <p className="term-short">{sheet.short}</p>
          <p>{sheet.long}</p>
        </Sheet>
      )}
    </article>
  );
}

function Cover({ module: m, done }: { module: Module; done: boolean }) {
  return (
    <div className="cover">
      <div>
        <h1>{m.title}</h1>
        <p className="row">
          <span className="tag place">
            <Timer size={17} aria-hidden /> {lessonMinutes(m)} dk ders ve test
          </span>
          <span className="tag place">
            <Footprints size={17} aria-hidden /> kendi işinde dene: en fazla {formatMinutes(m.durationMin)}
          </span>
          {done && (
            <span className="tag on">
              <Check size={15} strokeWidth={3} aria-hidden /> Tamamlandı
            </span>
          )}
        </p>
      </div>
      <Concept module={m} />
    </div>
  );
}

function Lesson({ module: m, i, onTerm }: { module: Module; i: number; onTerm: (t: GlossaryTerm) => void }) {
  const { heading, body } = m.lesson[i];
  const [lead, rest] = split(body);
  const terms = useMemo(() => termsInText(`${heading} ${body}`).slice(0, 3), [heading, body]);
  const spec = DIAGRAMS[m.id]?.[i];
  const lab = LABS[m.id]?.[i]?.() ?? (spec && <Diagram spec={spec} color={LESSON_COLORS[i % LESSON_COLORS.length]} />);
  return (
    <div className={`lesson2 ${lab ? 'has-lab' : ''}`}>
      {lab ?? <LessonArt module={m} i={i} />}
      <div className="lesson2-text">
        <h1>{heading}</h1>
        <p className="lead2">{lead}</p>
        {rest && <p>{rest}</p>}
        {terms.length > 0 && (
          <p className="row">
            {terms.map((t) => (
              <button type="button" key={t.id} className="tag" onClick={() => onTerm(t)}>
                {t.term.replace(/\s*\(.*\)/, '')} nedir?
              </button>
            ))}
          </p>
        )}
      </div>
    </div>
  );
}

function Practice({ module: m }: { module: Module }) {
  const done = useLearning().state.practice[m.id] ?? [];
  const setDone = (v: number[]) => savePractice(m.id, v);
  const n = m.exercise.steps.length;
  return (
    <div className="column">
      <h1>{m.exercise.title}</h1>
      <ol className="todo">
        {m.exercise.steps.map((s, i) => {
          const on = done.includes(i);
          return (
            <li key={s}>
              <button type="button" aria-pressed={on} onClick={() => setDone(on ? done.filter((x) => x !== i) : [...done, i])}>
                <b>{on ? <Check size={20} strokeWidth={3} aria-hidden /> : i + 1}</b>
                <span>{s}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <p className={`outcome ${done.length === n ? 'on' : ''}`}>
        <strong>Elinde ne olacak?</strong> {m.exercise.outcome}
      </p>
    </div>
  );
}

function Prompts({ module: m }: { module: Module }) {
  const [i, setI] = useState(0);
  const p = m.prompts[i];
  return (
    <div className="column">
      <h1>{p.title}</h1>
      {m.prompts.length > 1 && (
        <div className="row" role="tablist" aria-label="Örnek prompt’lar">
          {m.prompts.map((x, n) => (
            <button type="button" role="tab" key={x.title} aria-selected={n === i} className={`tag ${n === i ? 'on' : ''}`} onClick={() => setI(n)}>
              {n + 1}. örnek
            </button>
          ))}
        </div>
      )}
      <FillPrompt key={p.title} text={p.prompt} kind="dark" />
      {p.tip && <p className="soft">{p.tip}</p>}
    </div>
  );
}

function Traps({ module: m }: { module: Module }) {
  return (
    <div className="column">
      <h1>Bu tuzaklara düşme</h1>
      <ul className="traps">
        {m.pitfalls.map((p, i) => (
          <li key={p} style={{ animationDelay: `${i * 0.12}s` }}>
            <TriangleAlert size={30} aria-hidden />
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Finish({ module: m, next }: { module: Module; next?: Module }) {
  const L = useLearning();
  const done = L.state.completed.includes(m.id);
  return (
    <div className="finish">
      <svg viewBox="0 0 400 300" aria-hidden="true" className={done ? 'planted' : 'waiting'}>
        <path d="M0 240C80 180 140 200 200 190S340 170 400 220V300H0Z" fill="var(--s-hill3)" />
        <path d="M0 270C110 230 260 280 400 250V300H0Z" fill="var(--s-hill4)" />
        {done &&
          Array.from({ length: 16 }, (_, i) => <rect key={i} className="confetti" x={200} y={110} width="11" height="17" rx="3" fill={['#ff6a2b', '#ffd65a', '#8fd3f7', '#ffb899'][i % 4]} style={{ '--dx': `${Math.cos(i * 0.79) * (90 + (i % 3) * 42)}px`, '--dy': `${Math.sin(i * 0.79) * 76 - 30}px`, '--r': `${i * 70}deg` } as React.CSSProperties} />)}
        <g className="big-flag">
          <Flag x={200} y={206} s={3.4} on={done} />
        </g>
      </svg>
      <div className="finish-text">
        <h1>{done ? 'Bayrak dikildi' : 'Neredeyse bitti'}</h1>
        <ul>
          {m.outcomes.slice(0, 3).map((o) => (
            <li key={o}>
              <Check size={20} strokeWidth={3} aria-hidden /> {o}
            </li>
          ))}
        </ul>
        <div className="row">
          {done ? (
            <a className="b main big" href={href(next ? `/modul/${next.id}` : '/pusulam')}>
              {next ? `Sıradaki: ${shortTitle(next)}` : 'Pusulana bak'} <ArrowRight size={19} aria-hidden />
            </a>
          ) : (
            <button type="button" className="b main big" onClick={() => markCompleted(m.id)}>
              <Check size={19} strokeWidth={3} aria-hidden /> Tamamladım
            </button>
          )}
          <a className="b big" href={href(L.route ? '/rotam' : '/mufredat')}>
            {L.route ? 'Haritaya dön' : 'Kütüphane'}
          </a>
        </div>
        {done && (
          <button type="button" className="undo" onClick={() => toggleCompleted(m.id)}>
            Tamamlanmadı say
          </button>
        )}
        <details className="more">
          <summary>Daha fazlası ({m.resources.length} kaynak)</summary>
          <ul>
            {m.resources.map((r) => (
              <li key={r.title}>
                {r.url ? (
                  <a href={r.url} target="_blank" rel="noopener noreferrer">
                    {r.title} <ExternalLink size={14} aria-label="internet gerekir" />
                  </a>
                ) : (
                  r.title
                )}
                {r.note && <small>{r.note}</small>}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </div>
  );
}

function Help({ module: m, onClose }: { module: Module; onClose: () => void }) {
  const L = useLearning();
  const people = expertsForModule(useExperts(), m, L.state.profile?.role, 3);
  return (
    <Sheet title="Kime sorayım?" onClose={onClose}>
      <ul className="helpers">
        {people.map(({ expert: e }) => (
          <li key={e.id}>
            <a href={href(`/uzman/${e.id}`)}>
              <Face id={e.id} name={e.name} size={64} />
              <span>
                <strong>{e.name}</strong>
                <small>{e.title}</small>
              </span>
              <ArrowRight size={20} aria-hidden />
            </a>
          </li>
        ))}
      </ul>
      <button type="button" className="b" onClick={() => navigate(href('/uzmanlar', { q: TAG_BY_ID[m.tags[0]]?.label ?? m.title }))}>
        Başka bir şey sor
      </button>
    </Sheet>
  );
}

function Note({ module: m, text, onClose }: { module: Module; text: string; onClose: () => void }) {
  const [v, setV] = useState(text);
  return (
    <Sheet title="Notun" onClose={onClose}>
      <textarea
        id={`not-${m.id}`}
        rows={7}
        value={v}
        aria-label="Not"
        placeholder="Aklında kalan, deneyeceğin…"
        onChange={(e) => {
          setV(e.target.value);
          saveNote(m.id, e.target.value);
        }}
      />
      <p className="soft small">Yazdıkça bu cihaza kaydedilir.</p>
    </Sheet>
  );
}
