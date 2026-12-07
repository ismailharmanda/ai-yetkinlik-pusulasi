import { useEffect, useRef, useState } from 'react';
import { QUIZZES } from '../data/quizzes';
import type { GlossaryTerm, Module } from '../data/types';
import { QUIZ_PASS } from '../lib/progress';
import { href } from '../lib/router';
import { markCompleted, saveNote, saveQuizResult, useAppState } from '../lib/store';
import { Icon } from './Icon';

const LETTERS = ['A', 'B', 'C', 'D'];

/** Modül sonu "Kendini sına": 3 soru, açıklamalı geri bildirim, geçince modül tamamlanır. */
export function ModuleQuiz({ module }: { module: Module }) {
  const { quizResults, completed } = useAppState();
  const questions = QUIZZES[module.id];
  const [answers, setAnswers] = useState<(number | null)[]>(() => (questions ?? []).map(() => null));
  const [submitted, setSubmitted] = useState(false);
  const [autoCompleted, setAutoCompleted] = useState(false);
  if (!questions || questions.length === 0) return null;

  const best = quizResults[module.id];
  const score = answers.reduce<number>((s, a, i) => s + (a === questions[i].answer ? 1 : 0), 0);
  const allAnswered = answers.every((a) => a !== null);

  function submit() {
    setSubmitted(true);
    saveQuizResult(module.id, score, questions.length);
    if (score >= QUIZ_PASS && !completed.includes(module.id)) {
      markCompleted(module.id);
      setAutoCompleted(true);
    }
  }

  function retry() {
    setAnswers(questions.map(() => null));
    setSubmitted(false);
    setAutoCompleted(false);
  }

  return (
    <section className="card quiz" aria-labelledby={`quiz-${module.id}`}>
      <div className="quiz-head">
        <h2 id={`quiz-${module.id}`}>
          <Icon name="target" size={18} /> Kendini sına
        </h2>
        {best && (
          <span className={`chip ${best.score >= QUIZ_PASS ? 'chip-success' : 'chip-warn'}`}>
            En iyi: {best.score}/{best.total}
          </span>
        )}
      </div>
      <p className="muted small">3 kısa senaryo sorusu. En az {QUIZ_PASS} doğru yaparsan modül tamamlandı olarak işaretlenir ve pusulana tam puan yansır.</p>
      <ol className="quiz-list">
        {questions.map((q, qi) => (
          <li key={qi} className="quiz-q">
            <p className="quiz-text">{q.q}</p>
            <div className="quiz-options" role="radiogroup" aria-label={`Soru ${qi + 1}`}>
              {q.options.map((o, oi) => {
                const chosen = answers[qi] === oi;
                const state = submitted ? (oi === q.answer ? 'correct' : chosen ? 'wrong' : '') : chosen ? 'chosen' : '';
                return (
                  <button
                    type="button"
                    key={oi}
                    role="radio"
                    aria-checked={chosen}
                    disabled={submitted}
                    className={`quiz-option ${state}`}
                    onClick={() => setAnswers(answers.map((a, i) => (i === qi ? oi : a)))}
                  >
                    <span className="quiz-letter">{LETTERS[oi]}</span>
                    <span>{o}</span>
                    {submitted && oi === q.answer && <Icon name="check" size={16} className="quiz-mark" />}
                    {submitted && chosen && oi !== q.answer && <Icon name="x" size={16} className="quiz-mark" />}
                  </button>
                );
              })}
            </div>
            {submitted && (
              <p className={`quiz-explain ${answers[qi] === q.answer ? 'ok' : 'bad'}`}>
                <strong>{answers[qi] === q.answer ? 'Doğru. ' : `Doğru cevap ${LETTERS[q.answer]}. `}</strong>
                {q.explain}
              </p>
            )}
          </li>
        ))}
      </ol>
      <div className="quiz-actions">
        {!submitted ? (
          <button type="button" className="btn btn-primary" disabled={!allAnswered} onClick={submit}>
            Cevapları kontrol et
          </button>
        ) : (
          <>
            <div className={`quiz-result ${score >= QUIZ_PASS ? 'ok' : 'bad'}`} role="status">
              <strong>
                {score}/{questions.length} doğru.
              </strong>{' '}
              {score === questions.length
                ? 'Harika, bu konuya hâkimsin.'
                : score >= QUIZ_PASS
                  ? 'Geçtin. Yanlış cevabın açıklamasına bir göz at.'
                  : 'Henüz değil. İlgili bölümleri tekrar okuyup yeniden dene.'}
              {autoCompleted && ' Modül tamamlandı olarak işaretlendi.'}
            </div>
            <button type="button" className="btn btn-ghost btn-sm" onClick={retry}>
              Tekrar dene
            </button>
          </>
        )}
      </div>
    </section>
  );
}

/** Modüle özel kişisel notlar (yalnızca bu cihazda). */
export function ModuleNotes({ moduleId }: { moduleId: string }) {
  const { notes } = useAppState();
  const [text, setText] = useState(notes[moduleId] ?? '');
  const [saved, setSaved] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setText(notes[moduleId] ?? '');
    // yalnızca modül değişince kayıtlı notu yükle
  }, [moduleId]);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  return (
    <div className="card side-card notes">
      <label className="label" htmlFor={`note-${moduleId}`}>
        Notlarım
      </label>
      <textarea
        id={`note-${moduleId}`}
        rows={4}
        value={text}
        placeholder="Bu modülde aklında kalanlar, deneyeceğin prompt’lar…"
        onChange={(e) => {
          const v = e.target.value;
          setText(v);
          setSaved(false);
          if (timer.current) clearTimeout(timer.current);
          timer.current = setTimeout(() => {
            saveNote(moduleId, v);
            setSaved(true);
          }, 500);
        }}
      />
      <span className="muted small">{saved ? (text ? 'Kaydedildi · yalnızca bu cihazda' : 'Yalnızca bu cihazda saklanır') : 'Kaydediliyor…'}</span>
    </div>
  );
}

export function ModuleTerms({ terms }: { terms: GlossaryTerm[] }) {
  if (terms.length === 0) return null;
  return (
    <div className="card side-card terms">
      <span className="label">Bu modüldeki terimler</span>
      {terms.slice(0, 8).map((t) => (
        <details key={t.id}>
          <summary>{t.term}</summary>
          <p className="small">{t.short}</p>
          <a className="link small" href={href(`/sozluk/${t.id}`)}>
            Sözlükte aç <Icon name="arrowRight" size={12} />
          </a>
        </details>
      ))}
      {terms.length > 8 && (
        <a className="link small" href={href('/sozluk')}>
          +{terms.length - 8} terim daha
        </a>
      )}
    </div>
  );
}
