import { Icon } from '../components/Icon';
import { Radar } from '../components/Radar';
import { Chip, Empty, ModuleCard, ProgressBar } from '../components/ui';
import { EXPERIENCE_OPTIONS, GOAL_BY_ID, ROLE_BY_ID, WEEKLY_HOURS_OPTIONS } from '../data/roles';
import { BADGES, useLearning } from '../lib/progress';
import { formatMinutes } from '../lib/route';
import { href } from '../lib/router';

export function MyRoute({ view }: { view: 'phases' | 'weeks' }) {
  const L = useLearning();
  const { route } = L;
  const { profile, completed, quizResults } = L.state;

  if (!profile || !route) {
    return (
      <div className="page narrow">
        <Empty icon="route" title="Henüz bir rotan yok">
          <p className="muted">Dört kısa soruyla rolüne ve hedefine göre kişisel bir öğrenme rotası oluştur.</p>
          <a className="btn btn-primary" href={href('/sihirbaz')}>
            Rotamı oluştur <Icon name="arrowRight" size={14} />
          </a>
        </Empty>
      </div>
    );
  }

  const role = ROLE_BY_ID[profile.role];
  const required = route.phases.flatMap((p) => p.items).filter((i) => i.required);
  const doneCount = required.filter((i) => completed.includes(i.module.id)).length;
  const pct = required.length ? (doneCount / required.length) * 100 : 0;
  const remainingMin = required.filter((i) => !completed.includes(i.module.id)).reduce((s, i) => s + i.module.durationMin, 0);
  const next = required.find((i) => !completed.includes(i.module.id));
  const expLabel = EXPERIENCE_OPTIONS.find((o) => o.value === profile.experience)?.label;
  const hoursLabel = WEEKLY_HOURS_OPTIONS.find((o) => o.value === profile.weeklyHours)?.label ?? `Haftada ${profile.weeklyHours} saat`;

  return (
    <div className="page">
      <section className="route-header card">
        <div className="route-header-main">
          <span className="eyebrow">
            <Icon name="route" size={14} /> {profile.name ? `${profile.name} için` : 'Kişisel'} öğrenme rotası
          </span>
          <h1>{role.title}</h1>
          <div className="chips">
            <Chip tone="primary">{expLabel}</Chip>
            <Chip>{hoursLabel}</Chip>
            {profile.goals.map((g) => (
              <Chip key={g} tone="accent">
                {GOAL_BY_ID[g].label}
              </Chip>
            ))}
          </div>
          <a className="link small" href={href('/sihirbaz')}>
            <Icon name="edit" size={13} /> Profili düzenle
          </a>
        </div>
        <div className="route-stats">
          <div>
            <strong>%{Math.round(pct)}</strong>
            <span>tamamlandı</span>
          </div>
          <div>
            <strong>
              {doneCount}/{required.length}
            </strong>
            <span>zorunlu modül</span>
          </div>
          <div>
            <strong>{formatMinutes(remainingMin)}</strong>
            <span>kalan süre</span>
          </div>
          <div>
            <strong>{route.weeks.length} hafta</strong>
            <span>tahmini</span>
          </div>
          <ProgressBar value={pct} label="Rota ilerlemesi" />
        </div>
      </section>

      {next && (
        <a className="card next-banner" href={href(`/modul/${next.module.id}`)}>
          <Icon name="play" size={18} />
          <div>
            <span className="muted small">Sıradaki modül</span>
            <strong>{next.module.title}</strong>
          </div>
          <span className="meta-item">
            <Icon name="clock" size={14} /> {formatMinutes(next.module.durationMin)}
          </span>
          <Icon name="arrowRight" size={16} />
        </a>
      )}

      <a className="card compass-mini" href={href('/pusulam')}>
        <Radar
          compact
          size={150}
          series={[
            ...(L.selfScores ? [{ label: 'Öz değerlendirme', values: L.selfScores, kind: 'self' as const }] : []),
            { label: 'Rotadaki ilerleme', values: L.earned, kind: 'earned' as const },
          ]}
        />
        <div>
          <span className="eyebrow">
            <Icon name="compass" size={14} /> Yetkinlik pusulan
          </span>
          {L.selfScores ? (
            <p className="muted small">Güçlü olduğun konulardaki başlangıç modülleri “Biliyorsun” olarak opsiyonele alındı; orta ve ileri modüller zorunlu kalır. Modül bitirdikçe ve testleri geçtikçe pusulan dolar.</p>
          ) : (
            <p className="muted small">3 dakikalık değerlendirmeyle pusulanı ayarla; bildiğin konulardaki başlangıç modülleri rotanda opsiyonele düşsün.</p>
          )}
          <span className="chips">
            <Chip tone="primary">
              {L.badges.size}/{BADGES.length} rozet
            </Chip>
            <span className="link small">
              {L.selfScores ? 'Pusulamı aç' : 'Pusulamı ayarla'} <Icon name="arrowRight" size={13} />
            </span>
          </span>
        </div>
      </a>

      <div className="tabs" role="tablist" aria-label="Rota görünümü">
        <a role="tab" aria-selected={view === 'phases'} className={view === 'phases' ? 'active' : ''} href={href('/rotam')}>
          <Icon name="layers" size={14} /> Aşamalar
        </a>
        <a role="tab" aria-selected={view === 'weeks'} className={view === 'weeks' ? 'active' : ''} href={href('/rotam', { gorunum: 'hafta' })}>
          <Icon name="calendar" size={14} /> Haftalık plan
        </a>
      </div>

      {view === 'phases' ? (
        route.phases.map((phase, i) => {
          if (phase.items.length === 0) return null;
          const req = phase.items.filter((x) => x.required);
          const done = req.filter((x) => completed.includes(x.module.id)).length;
          return (
            <section key={phase.id} className="phase">
              <div className="phase-head">
                <span className="phase-num">{i + 1}</span>
                <div>
                  <h2>{phase.title}</h2>
                  <p className="muted small">{phase.description}</p>
                </div>
                {req.length > 0 && (
                  <span className="phase-count">
                    {done}/{req.length}
                  </span>
                )}
              </div>
              <div className="module-list">
                {phase.items.map((item) => (
                  <ModuleCard key={item.module.id} module={item.module} done={completed.includes(item.module.id)} note={item.note} goalMatch={item.goalMatch} required={item.required} known={item.known} quiz={quizResults[item.module.id]} />
                ))}
              </div>
            </section>
          );
        })
      ) : (
        <section className="weeks">
          <p className="muted">
            Zorunlu modüller, haftalık ayırdığın süreye ({hoursLabel.toLocaleLowerCase('tr')}) göre sırayla dağıtıldı. Opsiyonel modüller “Aşamalar” görünümünde.
          </p>
          {route.weeks.map((w) => {
            const allDone = w.items.every((i) => completed.includes(i.module.id));
            return (
              <div key={w.week} className={`week ${allDone ? 'is-done' : ''}`}>
                <div className="week-head">
                  <strong>Hafta {w.week}</strong>
                  <span className="muted small">{formatMinutes(w.minutes)}</span>
                  {allDone && <Chip tone="success">Tamam</Chip>}
                </div>
                <div className="module-list">
                  {w.items.map((item) => (
                    <ModuleCard key={item.module.id} module={item.module} done={completed.includes(item.module.id)} note={item.note} goalMatch={item.goalMatch} quiz={quizResults[item.module.id]} />
                  ))}
                </div>
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
}
