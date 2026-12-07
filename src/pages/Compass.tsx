import { useState } from 'react';
import { Icon } from '../components/Icon';
import { Radar, RadarLegend } from '../components/Radar';
import { Chip, ModuleCard, ProgressBar, SectionTitle } from '../components/ui';
import { ASSESSMENT, AXES, AXIS_BY_ID, axisOfModule, KNOWN_THRESHOLD, type AxisId } from '../data/competency';
import { ROLE_BY_ID } from '../data/roles';
import { BADGES, compassModules, useLearning } from '../lib/progress';
import { href } from '../lib/router';
import { clearAssessment, saveAssessment } from '../lib/store';

/** Şıkları her soruda farklı ama sabit bir sırada göster (en iyi cevap hep sonda olmasın). */
function order(qIndex: number): number[] {
  const perms = [
    [2, 0, 3, 1],
    [1, 3, 0, 2],
    [3, 1, 2, 0],
    [0, 2, 1, 3],
  ];
  return perms[qIndex % perms.length];
}

const pct = (v: number) => Math.round((v / 3) * 100);

export function Compass({ mode }: { mode?: string }) {
  const L = useLearning();
  const { state, selfScores, earned } = L;
  const [taking, setTaking] = useState(mode === 'degerlendir');

  if (taking) {
    return <Assessment onDone={() => setTaking(false)} />;
  }

  const combined = combine(selfScores, earned);
  const role = state.profile?.role;
  const weakest = [...AXES].sort((a, b) => combined[a.id] - combined[b.id]).slice(0, 2);
  const pool = compassModules(role);
  const focus = weakest.map((a) => ({
    axis: a,
    modules: pool.filter((m) => axisOfModule(m) === a.id && !state.completed.includes(m.id)).slice(0, 2),
  }));

  return (
    <div className="page">
      <section className="compass-hero card">
        <div className="compass-text">
          <span className="eyebrow">
            <Icon name="compass" size={14} /> Yetkinlik Pusulam
          </span>
          <h1>{state.profile?.name ? `${state.profile.name}, pusulan` : 'AI yetkinlik pusulan'}</h1>
          <p className="muted">
            Altı eksende nerede olduğunu gösterir. <strong>Öz değerlendirmen</strong> 12 senaryo sorusundan, <strong>rotadaki ilerlemen</strong> tamamladığın modüllerden ve geçtiğin testlerden hesaplanır
            {role ? ` (${ROLE_BY_ID[role].title} + Ortak Temel)` : ''}.
          </p>
          {!state.assessment ? (
            <div className="callout">
              <Icon name="target" size={18} />
              <div>
                <strong>Önce pusulanı ayarla</strong>
                <p className="small muted">3 dakikalık değerlendirme. Güçlü olduğun konulardaki başlangıç modülleri rotanda opsiyonele düşer; orta ve ileri modüller zorunlu kalır.</p>
                <button type="button" className="btn btn-primary btn-sm" onClick={() => setTaking(true)}>
                  Değerlendirmeye başla <Icon name="arrowRight" size={14} />
                </button>
              </div>
            </div>
          ) : (
            <div className="actions-row">
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setTaking(true)}>
                <Icon name="edit" size={14} /> Yeniden değerlendir
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => clearAssessment()}>
                Değerlendirmeyi sil
              </button>
              <span className="muted small">Son değerlendirme: {new Date(state.assessment.at).toLocaleDateString('tr-TR')}</span>
            </div>
          )}
          {!state.profile && (
            <p className="small">
              <a className="link" href={href('/sihirbaz')}>
                Rotanı oluştur
              </a>{' '}
              ki ilerlemen de pusulada görünsün.
            </p>
          )}
        </div>
        <div className="compass-chart">
          <Radar
            series={[
              ...(selfScores ? [{ label: 'Öz değerlendirme', values: selfScores, kind: 'self' as const }] : []),
              { label: 'Rotadaki ilerleme', values: earned, kind: 'earned' as const },
            ]}
          />
          <RadarLegend hasSelf={!!selfScores} />
        </div>
      </section>

      <section>
        <SectionTitle>Eksenler</SectionTitle>
        <div className="axis-list">
          {AXES.map((a) => (
            <div key={a.id} className="axis-row card">
              <div className="axis-head">
                <strong>{a.label}</strong>
                {selfScores && selfScores[a.id] >= KNOWN_THRESHOLD && <Chip tone="success">Güçlü</Chip>}
              </div>
              <p className="muted small">{a.description}</p>
              <div className="axis-bars">
                <span className="small muted">İlerleme</span>
                <ProgressBar value={pct(earned[a.id])} label={`${a.label} ilerleme`} />
                <span className="small">%{pct(earned[a.id])}</span>
                {selfScores && (
                  <>
                    <span className="small muted">Öz değerlendirme</span>
                    <div className="progress self">
                      <div className="progress-fill" style={{ width: `${pct(selfScores[a.id])}%` }} />
                    </div>
                    <span className="small">%{pct(selfScores[a.id])}</span>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {state.profile && focus.some((f) => f.modules.length > 0) && (
        <section>
          <SectionTitle>Önerilen odak</SectionTitle>
          <p className="muted section-lead">En zayıf iki ekseninde henüz bitirmediğin modüller.</p>
          {focus.map(
            (f) =>
              f.modules.length > 0 && (
                <div key={f.axis.id} className="focus-group">
                  <h3 className="h-section">{AXIS_BY_ID[f.axis.id].label}</h3>
                  <div className="module-list">
                    {f.modules.map((m) => (
                      <ModuleCard key={m.id} module={m} done={false} quiz={state.quizResults[m.id]} />
                    ))}
                  </div>
                </div>
              ),
          )}
        </section>
      )}

      <section>
        <SectionTitle action={<a className="link" href={href('/belge')}>Tamamlama belgesi <Icon name="arrowRight" size={14} /></a>}>
          Rozetler ({L.badges.size}/{BADGES.length})
        </SectionTitle>
        <div className="badge-grid">
          {BADGES.map((b) => {
            const on = L.badges.has(b.id);
            return (
              <div key={b.id} className={`badge ${on ? 'on' : ''}`} title={b.description}>
                <span className="badge-icon">
                  <Icon name={b.icon} size={20} />
                </span>
                <strong>{b.title}</strong>
                <span className="small muted">{b.description}</span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function combine(self: Record<AxisId, number> | null, earned: Record<AxisId, number>) {
  const out = {} as Record<AxisId, number>;
  for (const a of AXES) out[a.id] = Math.max(self?.[a.id] ?? 0, earned[a.id]);
  return out;
}

function Assessment({ onDone }: { onDone: () => void }) {
  const L = useLearning();
  const [answers, setAnswers] = useState<Record<string, number>>(L.state.assessment?.answers ?? {});
  const [i, setI] = useState(0);
  const q = ASSESSMENT[i];
  const perm = order(i);
  const answered = Object.keys(answers).length;
  const last = i === ASSESSMENT.length - 1;

  function pick(score: number) {
    const next = { ...answers, [q.id]: score };
    setAnswers(next);
    if (!last) setTimeout(() => setI((x) => Math.min(ASSESSMENT.length - 1, x + 1)), 180);
  }

  return (
    <div className="page narrow">
      <button type="button" className="back-link as-button" onClick={onDone}>
        <Icon name="arrowLeft" size={14} /> Pusulama dön
      </button>
      <h1>Pusulanı ayarla</h1>
      <p className="lead">Her soruda sana en yakın davranışı seç. Doğru ya da yanlış yok; sonuç yalnızca bu cihazda kalır.</p>
      <div className="assess-progress">
        <ProgressBar value={(answered / ASSESSMENT.length) * 100} label="Değerlendirme ilerlemesi" />
        <span className="small muted">
          Soru {i + 1}/{ASSESSMENT.length} · {AXIS_BY_ID[q.axis].label}
        </span>
      </div>
      <div className="card wizard-card">
        <fieldset>
          <legend>{q.question}</legend>
          <div className="option-list">
            {perm.map((score) => (
              <button type="button" key={score} className={`option ${answers[q.id] === score ? 'selected' : ''}`} aria-pressed={answers[q.id] === score} onClick={() => pick(score)}>
                <span className="option-text">{q.options[score]}</span>
              </button>
            ))}
          </div>
        </fieldset>
        <div className="wizard-actions">
          <button type="button" className="btn btn-ghost" disabled={i === 0} onClick={() => setI(i - 1)}>
            <Icon name="arrowLeft" size={14} /> Geri
          </button>
          {last ? (
            <button
              type="button"
              className="btn btn-primary"
              disabled={answered < ASSESSMENT.length}
              onClick={() => {
                saveAssessment(answers);
                onDone();
              }}
            >
              Pusulamı göster <Icon name="arrowRight" size={14} />
            </button>
          ) : (
            <button type="button" className="btn btn-primary" disabled={answers[q.id] === undefined} onClick={() => setI(i + 1)}>
              İleri <Icon name="arrowRight" size={14} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
