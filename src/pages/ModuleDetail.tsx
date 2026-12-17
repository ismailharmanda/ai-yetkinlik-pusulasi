import { ArrowLeft, ArrowRight, Check, ExternalLink, LifeBuoy, NotebookPen, RotateCcw, TriangleAlert, X } from 'lucide-react';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Concept, LessonArt } from '../components/Concept';
import { Face } from '../components/Face';
import { LABS } from '../components/Labs';
import { Flag } from '../components/Landscape';
import { CopyButton, PromptText, Sheet } from '../components/parts';
import { EXPERTS } from '../data/experts';
import { MODULE_BY_ID, modulesOfTrack } from '../data/modules';
import { QUIZZES } from '../data/quizzes';
import { TAG_BY_ID } from '../data/tags';
import type { GlossaryTerm, Module } from '../data/types';
import { shortTitle } from '../data/visuals';
import { termsInText } from '../lib/glossary';
import { expertsForModule } from '../lib/matcher';
import { QUIZ_PASS, useLearning } from '../lib/progress';
import { formatMinutes } from '../lib/route';
import { href, navigate } from '../lib/router';
import { markCompleted, saveNote, saveQuizResult, toggleCompleted } from '../lib/store';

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
    { id: 'test', label: 'Mini test', view: <Quiz module={m} onDone={() => setAt(m.lesson.length + 5)} /> },
    { id: 'bitis', label: 'Bitiş', view: <Finish module={m} next={next} /> },
  ];
  const i = Math.min(at, steps.length - 1);
  const last = i === steps.length - 1;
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
        <ol aria-label="Dersin adımları">
          {steps.map((s, n) => (
            <li key={s.id}>
              <button type="button" title={s.label} aria-label={`${n + 1}. ${s.label}`} aria-current={n === i ? 'step' : undefined} className={n < i ? 'past' : ''} onClick={() => setAt(n)} />
            </li>
          ))}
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

      {!last && (
        <footer className="player-nav">
          <button type="button" className="b" disabled={i === 0} onClick={() => setAt(i - 1)}>
            <ArrowLeft size={18} aria-hidden /> Geri
          </button>
          <span className="soft small">{steps[i + 1] && `Sırada: ${steps[i + 1].label}`}</span>
          <button type="button" className="b main" onClick={() => setAt(i + 1)}>
            {i === 0 ? 'Başla' : steps[i].id === 'test' ? 'Testi atla' : 'Devam'} <ArrowRight size={18} aria-hidden />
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
          <span className="tag place">{formatMinutes(m.durationMin)}</span>
          <span className="tag place">{m.lesson.length} kısa ders</span>
          <span className="tag place">3 soruluk test</span>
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
  const lab = LABS[m.id]?.[i]?.();
  return (
    <div className={`lesson2 ${lab ? 'has-lab' : ''}`}>
      {lab ?? <LessonArt module={m} i={i} />}
      <div className="lesson2-text">
        <h2>{heading}</h2>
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
  const [done, setDone] = useState<number[]>([]);
  const n = m.exercise.steps.length;
  return (
    <div className="column">
      <h2>{m.exercise.title}</h2>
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
      <h2>{p.title}</h2>
      {m.prompts.length > 1 && (
        <div className="row" role="tablist" aria-label="Örnek prompt’lar">
          {m.prompts.map((x, n) => (
            <button type="button" role="tab" key={x.title} aria-selected={n === i} className={`tag ${n === i ? 'on' : ''}`} onClick={() => setI(n)}>
              {n + 1}. örnek
            </button>
          ))}
        </div>
      )}
      <div className="prompt-card">
        <PromptText text={p.prompt} />
        <CopyButton text={p.prompt} kind="dark" />
      </div>
      {p.tip && <p className="soft">{p.tip}</p>}
    </div>
  );
}

function Traps({ module: m }: { module: Module }) {
  return (
    <div className="column">
      <h2>Bu tuzaklara düşme</h2>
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

function Quiz({ module: m, onDone }: { module: Module; onDone: () => void }) {
  const qs = QUIZZES[m.id] ?? [];
  const [i, setI] = useState(0);
  const [picks, setPicks] = useState<number[]>([]);
  const q = qs[i];
  const pick = picks[i];
  const answered = pick !== undefined;
  const score = picks.filter((p, n) => p === qs[n].answer).length;
  const over = i >= qs.length;

  function choose(o: number) {
    const all = [...picks, o];
    setPicks(all);
    if (all.length === qs.length) {
      const s = all.filter((p, n) => p === qs[n].answer).length;
      saveQuizResult(m.id, s, qs.length);
      if (s >= QUIZ_PASS) markCompleted(m.id);
    }
  }

  if (over)
    return (
      <div className="column center">
        <p className="score">
          {score}/{qs.length}
        </p>
        <h2>{score === qs.length ? 'Tam isabet' : score >= QUIZ_PASS ? 'Geçtin' : 'Az kaldı'}</h2>
        <div className="row">
          {score < qs.length && (
            <button type="button" className="b big" onClick={() => (setI(0), setPicks([]))}>
              <RotateCcw size={19} aria-hidden /> Tekrar dene
            </button>
          )}
          {score >= QUIZ_PASS && (
            <button type="button" className="b main big" onClick={onDone}>
              Bayrağı dik <ArrowRight size={19} aria-hidden />
            </button>
          )}
        </div>
      </div>
    );

  return (
    <div className="column quiz2">
      <p className="dots" role="img" aria-label={`Soru ${i + 1} / ${qs.length}`}>
        {qs.map((x, n) => (
          <i key={x.q} className={picks[n] === undefined ? (n === i ? 'now' : '') : picks[n] === x.answer ? 'ok' : 'no'} />
        ))}
      </p>
      <h2 key={i}>{q.q}</h2>
      <ul>
        {q.options.map((o, n) => (
          <li key={o}>
            <button type="button" disabled={answered} className={answered ? (n === q.answer ? 'ok' : n === pick ? 'no' : 'dim') : ''} onClick={() => choose(n)}>
              <b>{answered && n === q.answer ? <Check size={19} strokeWidth={3} aria-hidden /> : answered && n === pick ? <X size={19} strokeWidth={3} aria-hidden /> : 'ABCD'[n]}</b>
              <span>{o}</span>
            </button>
          </li>
        ))}
      </ul>
      {answered && (
        <div className="why" role="status">
          <p>
            <strong>{pick === q.answer ? 'Doğru. ' : 'Olmadı. '}</strong>
            {q.explain}
          </p>
          <button type="button" className="b dark" onClick={() => setI(i + 1)}>
            {i + 1 < qs.length ? 'Sonraki soru' : 'Sonucu gör'} <ArrowRight size={18} aria-hidden />
          </button>
        </div>
      )}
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
  const people = expertsForModule(EXPERTS, m, L.state.profile?.role, 3);
  return (
    <Sheet title="Kime sorayım?" onClose={onClose}>
      <ul className="helpers">
        {people.map(({ expert: e }) => (
          <li key={e.id}>
            <a href={href(`/uzman/${e.id}`)}>
              <Face id={e.id} size={64} />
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
