import { ArrowLeft, ArrowRight, Briefcase, Check, Coffee, Footprints, Gauge, Mountain, Rocket, ShieldCheck, Sprout, TestTubeDiagonal, Timer, TreePine, type LucideIcon } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CourseMap } from '../components/CourseMap';
import { MODULES } from '../data/modules';
import { ROLES } from '../data/roles';
import type { GoalId, Level, RoleId } from '../data/types';
import { ROLE_ICON } from '../data/visuals';
import { scoreAssessment } from '../data/competency';
import { shortTitle } from '../data/visuals';
import { buildRoute, lessonMinutes } from '../lib/route';
import { href, navigate } from '../lib/router';
import { exitDemo, saveProfile, useAppState } from '../lib/store';

// Dört ekran, ekran başına tek soru. Sağdaki harita her cevapla yeniden çizilir:
// kullanıcı "bu soru neden soruluyor?" sorusunun cevabını görür.

const EXPERIENCE: [Level, LucideIcon, string, string][] = [
  [1, Sprout, 'Yeni başlıyorum', 'Hiç ya da çok az kullandım'],
  [2, TreePine, 'Ara sıra', 'Denedim, düzenli değil'],
  [3, Mountain, 'Her gün', 'Derinleşmek istiyorum'],
];
const GOALS: [GoalId, LucideIcon, string][] = [
  ['productivity', Gauge, 'İşimde hızlanmak'],
  ['build-ai-features', Rocket, 'Ürüne AI eklemek'],
  ['quality', TestTubeDiagonal, 'Kaliteyi artırmak'],
  ['lead-ai-projects', Briefcase, 'AI projesi yönetmek'],
  ['responsible-ai', ShieldCheck, 'Güvenli kullanmak'],
];
const HOURS: [number, LucideIcon, string, string][] = [
  [2, Coffee, '1–2 saat', 'Kahve molası'],
  [4, Footprints, '3–5 saat', 'Düzenli yürüyüş'],
  [8, Timer, '5+ saat', 'Tempolu koşu'],
];
const ASKS = ['Rolün ne?', 'AI’ı ne kadar kullanıyorsun?', 'Ne istiyorsun?', 'Haftada ne kadar vaktin var?'];

export function Wizard({ from }: { from: string | null }) {
  const saved = useAppState();
  const { assessment, completed } = saved;
  const profile = saved.profile?.demo ? null : saved.profile;
  const start = ROLES.find((r) => r.id === from)?.id;
  const [step, setStep] = useState(start ? 1 : 0);
  const [role, setRole] = useState<RoleId | null>(start ?? profile?.role ?? null);
  const [experience, setExperience] = useState<Level | null>(profile?.experience ?? null);
  const [goals, setGoals] = useState<GoalId[]>(profile?.goals ?? []);
  const [weeklyHours, setWeeklyHours] = useState<number>(profile?.weeklyHours ?? 4);
  const [name, setName] = useState(profile?.name ?? '');

  const draft = useMemo(
    () =>
      role && buildRoute({ role, experience: experience ?? 1, goals: goals.length ? goals : ['productivity'], weeklyHours, createdAt: '' }, MODULES, assessment ? scoreAssessment(assessment.answers) : null, completed),
    [role, experience, goals, weeklyHours, assessment, completed],
  );
  const stops = draft ? draft.weeks.flatMap((w) => w.items) : [];
  const perStop = Math.round(stops.reduce((s, i) => s + lessonMinutes(i.module), 0) / Math.max(1, stops.length));
  const extra = draft ? draft.phases[2].items.filter((i) => i.goalMatch && i.module.track !== role).map((i) => i.module) : [];
  const ready = [role !== null, experience !== null, goals.length > 0, true][step];
  const go = (n: number) => setTimeout(() => setStep(n), 260);

  function finish() {
    if (!role || !experience || !goals.length) return;
    if (saved.profile?.demo) exitDemo();
    saveProfile({ role, experience, goals, weeklyHours, name: name.trim() || undefined, createdAt: new Date().toISOString() });
    navigate(href('/rotam'));
  }

  return (
    <div className="wizard">
      <section className="wizard-ask">
        <div className="wizard-bar" role="progressbar" aria-valuemin={1} aria-valuemax={4} aria-valuenow={step + 1} aria-label={`Soru ${step + 1} / 4`}>
          {ASKS.map((a, i) => (
            <i key={a} className={i <= step ? 'on' : ''} />
          ))}
        </div>
        <div className="wizard-body" key={step}>
          <h1>{ASKS[step]}</h1>
          {step === 0 && (
            <div className="picks three">
              {ROLES.map((r) => {
                const Icon = ROLE_ICON[r.id];
                return (
                  <Pick key={r.id} on={role === r.id} icon={Icon} title={r.short} onClick={() => (setRole(r.id), go(1))} />
                );
              })}
            </div>
          )}
          {step === 1 && (
            <div className="picks wide">
              {EXPERIENCE.map(([v, Icon, t, s]) => (
                <Pick key={v} on={experience === v} icon={Icon} title={t} text={s} onClick={() => (setExperience(v), go(2))} />
              ))}
            </div>
          )}
          {step === 2 && (
            <>
              <p className="soft">Birden fazla seçebilirsin.</p>
              <div className="picks two">
                {GOALS.map(([v, Icon, t]) => (
                  <Pick key={v} on={goals.includes(v)} icon={Icon} title={t} multi onClick={() => setGoals(goals.includes(v) ? goals.filter((g) => g !== v) : [...goals, v])} />
                ))}
              </div>
            </>
          )}
          {step === 3 && (
            <>
              <div className="picks wide">
                {HOURS.map(([v, Icon, t, s]) => (
                  <Pick key={v} on={weeklyHours === v} icon={Icon} title={t} text={s} onClick={() => setWeeklyHours(v)} />
                ))}
              </div>
              <label className="field">
                Adın (istersen)
                <input id="wizard-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={40} autoComplete="given-name" />
              </label>
            </>
          )}
        </div>
        <div className="wizard-nav">
          {step > 0 ? (
            <button type="button" className="b" onClick={() => setStep(step - 1)}>
              <ArrowLeft size={18} aria-hidden /> Geri
            </button>
          ) : (
            <a className="b" href={href(profile ? '/rotam' : '/')}>
              Vazgeç
            </a>
          )}
          <button type="button" className="b main" disabled={!ready} onClick={() => (step < 3 ? setStep(step + 1) : finish())}>
            {step < 3 ? 'Devam' : 'Yola çık'} <ArrowRight size={18} aria-hidden />
          </button>
        </div>
      </section>
      <aside className="wizard-map" aria-live="polite">
        {draft ? (
          <>
            <ul className="sums">
              <li>
                <strong>{stops.length}</strong> durak
              </li>
              <li>
                <strong>{draft.weeks.length}</strong> hafta
              </li>
              <li>
                <strong>{perStop} dk</strong> ders başına
              </li>
            </ul>
            <CourseMap route={draft} completed={[]} preview goals={step > 1 && goals.length > 0} />
            {step > 1 && goals.length > 0 && (
              <div className="goal-note">
                <p>
                  <i /> Hedefine en yakın duraklar
                </p>
                {extra.length > 0 && <p>Yan patikana eklendi: {extra.map(shortTitle).join(', ')}</p>}
              </div>
            )}
          </>
        ) : (
          <p className="wait">Rolünü seç, haritan burada çizilsin.</p>
        )}
      </aside>
    </div>
  );
}

function Pick({ on, icon: Icon, title, text, multi, onClick }: { on: boolean; icon: LucideIcon; title: string; text?: string; multi?: boolean; onClick: () => void }) {
  return (
    <button type="button" className="pick" aria-pressed={on} onClick={onClick}>
      <Icon size={30} strokeWidth={1.8} aria-hidden />
      <span>
        <strong>{title}</strong>
        {text && <small>{text}</small>}
      </span>
      {(multi || on) && <i className={on ? 'on' : ''}>{on && <Check size={15} strokeWidth={3.5} aria-hidden />}</i>}
    </button>
  );
}
