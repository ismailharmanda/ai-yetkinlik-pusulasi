import { ArrowRight, BookOpen, Check, Flag, RotateCcw, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { QUIZZES } from '../data/quizzes';
import type { Module, QuizQuestion } from '../data/types';
import { QUIZ_PASS } from '../lib/progress';
import { markCompleted, saveQuizResult } from '../lib/store';
import { contentTokens } from '../lib/text';

// Mini test. Her an tek ana düğme var: cevapla → sonraki → sonuç.
// Yanlış yapılan soru, konusunun anlatıldığı derse götürür.

/** Sorunun en çok hangi derste anlatıldığını kelime örtüşmesinden bulur. */
function lessonFor(m: Module, q: QuizQuestion): number {
  const words = new Set(contentTokens(`${q.q} ${q.options[q.answer]} ${q.explain}`).map((w) => w.slice(0, 6)));
  const score = m.lesson.map((l) => new Set(contentTokens(`${l.heading} ${l.heading} ${l.body}`).map((w) => w.slice(0, 6)))).map((set) => [...words].filter((w) => set.has(w)).length / Math.sqrt(set.size));
  return score.indexOf(Math.max(...score));
}

/** Tekrar denemede şıkların yeri değişir; harf ezberlemek işe yaramaz. */
const turn = (n: number, by: number) => Array.from({ length: n }, (_, i) => (i + by) % n);

export function Quiz({ module: m, onDone, onLesson }: { module: Module; onDone: () => void; onLesson: (i: number) => void }) {
  const qs = QUIZZES[m.id] ?? [];
  const [attempt, setAttempt] = useState(0);
  const [i, setI] = useState(0);
  const [picks, setPicks] = useState<number[]>([]);
  const order = useMemo(() => qs.map((q, n) => turn(q.options.length, attempt ? attempt + n : 0)), [qs, attempt]);
  const score = picks.filter((p, n) => p === qs[n].answer).length;
  const passed = score >= QUIZ_PASS;

  function choose(o: number) {
    const all = [...picks, o];
    setPicks(all);
    if (all.length < qs.length) return;
    const s = all.filter((p, n) => p === qs[n].answer).length;
    saveQuizResult(m.id, s, qs.length);
    if (s >= QUIZ_PASS) markCompleted(m.id);
  }

  // Açıklama ekranın altında kalmasın
  const why = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    why.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [picks.length]);

  function again() {
    setAttempt(attempt + 1);
    setPicks([]);
    setI(0);
  }

  if (i >= qs.length)
    return (
      <>
        <div className="column result">
          <div className="result-top">
            <p className={`score ${passed ? 'pass' : ''}`}>
              {score}/{qs.length}
            </p>
            <div>
              <h1>{score === qs.length ? 'Tam isabet' : passed ? 'Geçtin' : 'Az kaldı'}</h1>
              <p>{passed ? 'Bayrağı dikebilirsin.' : `Geçmek için ${QUIZ_PASS} doğru yeter. Önce şuna bir bak:`}</p>
            </div>
          </div>
          <ul className="review">
            {qs.map((q, n) => {
              const ok = picks[n] === q.answer;
              const at = lessonFor(m, q);
              return (
                <li key={q.q} className={ok ? 'ok' : 'no'}>
                  <b>{ok ? <Check size={20} strokeWidth={3} aria-label="Doğru" /> : <X size={20} strokeWidth={3} aria-label="Yanlış" />}</b>
                  <span>{ok ? q.q : q.options[q.answer]}</span>
                  {!ok && (
                    <button type="button" className="b" onClick={() => onLesson(at)}>
                      <BookOpen size={18} aria-hidden /> {m.lesson[at].heading.split(/[:?]/)[0]}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        <footer className="player-nav">
          {passed && score === qs.length ? (
            <span />
          ) : (
            <button type="button" className={`b ${passed ? '' : 'main'}`} onClick={again}>
              <RotateCcw size={18} aria-hidden /> Tekrar dene
            </button>
          )}
          <button type="button" className={`b ${passed ? 'main' : ''}`} onClick={onDone}>
            {passed ? <Flag size={18} aria-hidden /> : null} {passed ? 'Bayrağı dik' : 'Testsiz geç'}
          </button>
        </footer>
      </>
    );

  const q = qs[i];
  const pick = picks[i];
  const answered = pick !== undefined;
  return (
    <>
      <div className="column quiz2">
        <p className="dots" role="img" aria-label={`Soru ${i + 1} / ${qs.length}`}>
          {qs.map((x, n) => (
            <i key={x.q} className={picks[n] === undefined ? (n === i ? 'now' : '') : picks[n] === x.answer ? 'ok' : 'no'} />
          ))}
        </p>
        <h1 key={`${attempt}-${i}`}>{q.q}</h1>
        <ul>
          {order[i].map((n, pos) => (
            <li key={q.options[n]}>
              <button type="button" disabled={answered} className={answered ? (n === q.answer ? 'ok' : n === pick ? 'no' : 'dim') : ''} onClick={() => choose(n)}>
                <b>{answered && n === q.answer ? <Check size={19} strokeWidth={3} aria-hidden /> : answered && n === pick ? <X size={19} strokeWidth={3} aria-hidden /> : 'ABCD'[pos]}</b>
                <span>{q.options[n]}</span>
              </button>
            </li>
          ))}
        </ul>
        {answered && (
          <p ref={why} className={`why ${pick === q.answer ? 'ok' : 'no'}`} role="status">
            <strong>{pick === q.answer ? 'Doğru. ' : 'Olmadı. '}</strong>
            {q.explain}
          </p>
        )}
      </div>
      <footer className="player-nav">
        <button type="button" className="b quiet" onClick={onDone}>
          Testi atla
        </button>
        <button type="button" className="b main" disabled={!answered} onClick={() => (setI(i + 1), window.scrollTo({ top: 0 }))}>
          {!answered ? 'Birini seç' : i + 1 < qs.length ? 'Sonraki soru' : 'Sonucu gör'} <ArrowRight size={18} aria-hidden />
        </button>
      </footer>
    </>
  );
}
