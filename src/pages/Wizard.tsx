import { useState } from 'react';
import { Icon } from '../components/Icon';
import { EXPERIENCE_OPTIONS, GOALS, ROLES, WEEKLY_HOURS_OPTIONS } from '../data/roles';
import type { GoalId, Level, RoleId } from '../data/types';
import { href, navigate } from '../lib/router';
import { saveProfile, useAppState } from '../lib/store';

const STEPS = ['Rol', 'Tecrübe', 'Hedef', 'Süre'];

export function Wizard() {
  const { profile } = useAppState();
  const [step, setStep] = useState(0);
  const [role, setRole] = useState<RoleId | null>(profile?.role ?? null);
  const [experience, setExperience] = useState<Level | null>(profile?.experience ?? null);
  const [goals, setGoals] = useState<GoalId[]>(profile?.goals ?? []);
  const [weeklyHours, setWeeklyHours] = useState<number>(profile?.weeklyHours ?? 4);
  const [name, setName] = useState(profile?.name ?? '');

  const canNext = [role !== null, experience !== null, goals.length > 0, weeklyHours > 0][step];

  function finish() {
    if (!role || !experience) return;
    saveProfile({ role, experience, goals, weeklyHours, name: name.trim() || undefined, createdAt: new Date().toISOString() });
    navigate(href('/rotam'));
  }

  return (
    <div className="page narrow">
      <a className="back-link" href={href(profile ? '/rotam' : '/')}>
        <Icon name="arrowLeft" size={14} /> Vazgeç
      </a>
      <h1>Rotanı oluşturalım</h1>
      <p className="lead">Dört kısa soru. Cevapların yalnızca bu cihazda saklanır.</p>

      <ol className="stepper" aria-label="Adımlar">
        {STEPS.map((s, i) => (
          <li key={s} className={i === step ? 'current' : i < step ? 'done' : ''} aria-current={i === step ? 'step' : undefined}>
            <span>{i < step ? <Icon name="check" size={12} /> : i + 1}</span>
            {s}
          </li>
        ))}
      </ol>

      <div className="card wizard-card">
        {step === 0 && (
          <fieldset>
            <legend>Rolün ne?</legend>
            <p className="muted small">Rol değiştiriyorsan geçmek istediğin rolü seç.</p>
            <div className="option-grid">
              {ROLES.map((r) => (
                <button type="button" key={r.id} className={`option ${role === r.id ? 'selected' : ''}`} aria-pressed={role === r.id} onClick={() => setRole(r.id)}>
                  <strong>{r.title}</strong>
                  <span>{r.description}</span>
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {step === 1 && (
          <fieldset>
            <legend>AI araçlarıyla ne kadar tecrüben var?</legend>
            <div className="option-list">
              {EXPERIENCE_OPTIONS.map((o) => (
                <button type="button" key={o.value} className={`option ${experience === o.value ? 'selected' : ''}`} aria-pressed={experience === o.value} onClick={() => setExperience(o.value)}>
                  <strong>{o.label}</strong>
                  <span>{o.description}</span>
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {step === 2 && (
          <fieldset>
            <legend>Ne elde etmek istiyorsun?</legend>
            <p className="muted small">Birden fazla seçebilirsin. Hedeflerine uyan modüller öne çıkar.</p>
            <div className="option-list">
              {GOALS.map((g) => {
                const on = goals.includes(g.id);
                return (
                  <button
                    type="button"
                    key={g.id}
                    className={`option option-check ${on ? 'selected' : ''}`}
                    aria-pressed={on}
                    onClick={() => setGoals(on ? goals.filter((x) => x !== g.id) : [...goals, g.id])}
                  >
                    <span className={`box ${on ? 'on' : ''}`}>{on && <Icon name="check" size={12} />}</span>
                    <span>
                      <strong>{g.label}</strong>
                      <span>{g.description}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        )}

        {step === 3 && (
          <fieldset>
            <legend>Haftada ne kadar zaman ayırabilirsin?</legend>
            <div className="option-row">
              {WEEKLY_HOURS_OPTIONS.map((o) => (
                <button type="button" key={o.value} className={`option ${weeklyHours === o.value ? 'selected' : ''}`} aria-pressed={weeklyHours === o.value} onClick={() => setWeeklyHours(o.value)}>
                  <strong>{o.label}</strong>
                </button>
              ))}
            </div>
            <label className="field">
              <span>Adın (isteğe bağlı)</span>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Rotanda selamlamak için" maxLength={40} />
            </label>
          </fieldset>
        )}

        <div className="wizard-actions">
          <button type="button" className="btn btn-ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
            <Icon name="arrowLeft" size={14} /> Geri
          </button>
          {step < STEPS.length - 1 ? (
            <button type="button" className="btn btn-primary" disabled={!canNext} onClick={() => setStep((s) => s + 1)}>
              Devam <Icon name="arrowRight" size={14} />
            </button>
          ) : (
            <button type="button" className="btn btn-primary" disabled={!canNext} onClick={finish}>
              Rotamı oluştur <Icon name="arrowRight" size={14} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
