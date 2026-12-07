import { useMemo } from 'react';
import { Icon } from '../components/Icon';
import { ModuleNotes, ModuleQuiz, ModuleTerms } from '../components/ModuleExtras';
import { Chip, CopyButton, Empty, ExpertCard, LevelChip } from '../components/ui';
import { termsInModule } from '../lib/glossary';
import { EXPERTS } from '../data/experts';
import { MODULE_BY_ID, modulesOfTrack } from '../data/modules';
import { GOAL_BY_ID, ROLE_BY_ID } from '../data/roles';
import { TAG_BY_ID } from '../data/tags';
import type { Module, ResourceType } from '../data/types';
import { expertsForModule } from '../lib/matcher';
import { useLearning } from '../lib/progress';
import { formatMinutes } from '../lib/route';
import { href } from '../lib/router';
import { toggleCompleted } from '../lib/store';

const RESOURCE_LABEL: Record<ResourceType, string> = {
  okuma: 'Okuma',
  video: 'Video',
  kurs: 'Kurs',
  araç: 'Araç',
  'iç-kaynak': 'İç kaynak',
};

export function ModuleDetail({ id }: { id?: string }) {
  const L = useLearning();
  const { profile, completed } = L.state;
  const module = id ? MODULE_BY_ID[id] : undefined;

  const sequence = useMemo<Module[]>(() => {
    if (!module) return [];
    if (L.route) {
      const ordered = L.route.phases.flatMap((p) => p.items.map((i) => i.module));
      if (ordered.some((m) => m.id === module.id)) return ordered;
    }
    return modulesOfTrack(module.track);
  }, [module, L.route]);

  if (!module) {
    return (
      <div className="page narrow">
        <Empty title="Modül bulunamadı">
          <a className="btn btn-primary" href={href('/mufredat')}>
            Müfredata dön
          </a>
        </Empty>
      </div>
    );
  }

  const done = completed.includes(module.id);
  const experts = expertsForModule(EXPERTS, module, profile?.role);
  const idx = sequence.findIndex((m) => m.id === module.id);
  const prev = idx > 0 ? sequence[idx - 1] : undefined;
  const next = idx >= 0 && idx < sequence.length - 1 ? sequence[idx + 1] : undefined;
  const trackLabel = module.track === 'core' ? 'Ortak Temel' : ROLE_BY_ID[module.track].title;

  return (
    <div className="page">
      <nav className="breadcrumb" aria-label="Konum">
        <a href={href('/mufredat')}>Müfredat</a>
        <span aria-hidden="true">/</span>
        <a href={href(`/mufredat/${module.track}`)}>{trackLabel}</a>
      </nav>

      <div className="module-layout">
        <article className="module-main">
          <header className="module-header">
            <div className="module-meta">
              <LevelChip level={module.level} />
              <span className="meta-item">
                <Icon name="clock" size={14} /> {formatMinutes(module.durationMin)}
              </span>
              {module.goals.map((g) => (
                <Chip key={g} tone="accent">
                  {GOAL_BY_ID[g].label}
                </Chip>
              ))}
            </div>
            <h1>{module.title}</h1>
            <p className="lead">{module.summary}</p>
          </header>

          <section className="card outcomes">
            <h2>
              <Icon name="target" size={18} /> Bu modülün sonunda
            </h2>
            <ul className="check-list">
              {module.outcomes.map((o) => (
                <li key={o}>
                  <Icon name="check" size={15} /> {o}
                </li>
              ))}
            </ul>
          </section>

          <section className="lesson">
            {module.lesson.map((s, i) => (
              <div key={s.heading} className="lesson-section">
                <h2>
                  <span className="lesson-num">{i + 1}</span> {s.heading}
                </h2>
                <p>{s.body}</p>
              </div>
            ))}
          </section>

          <section className="card exercise">
            <h2>
              <Icon name="bulb" size={18} /> Uygulama: {module.exercise.title}
            </h2>
            <ol>
              {module.exercise.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <p className="exercise-outcome">
              <strong>Sonuç:</strong> {module.exercise.outcome}
            </p>
          </section>

          <section>
            <h2 className="h-section">Örnek prompt’lar</h2>
            {module.prompts.map((p) => (
              <div key={p.title} className="prompt-block">
                <div className="prompt-head">
                  <strong>{p.title}</strong>
                  <CopyButton text={p.prompt} />
                </div>
                <pre>{p.prompt}</pre>
                {p.tip && (
                  <p className="muted small">
                    <Icon name="bulb" size={13} /> {p.tip}
                  </p>
                )}
              </div>
            ))}
          </section>

          <section className="card pitfalls">
            <h2>
              <Icon name="alert" size={18} /> Sık yapılan hatalar
            </h2>
            <ul>
              {module.pitfalls.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>

          <ModuleQuiz key={module.id} module={module} />

          <section>
            <h2 className="h-section">Kaynaklar</h2>
            <ul className="resources">
              {module.resources.map((r) => (
                <li key={r.title}>
                  <Chip>{RESOURCE_LABEL[r.type]}</Chip>
                  {r.url ? (
                    <a href={r.url} target="_blank" rel="noopener noreferrer">
                      {r.title} <Icon name="external" size={13} />
                    </a>
                  ) : (
                    <span>{r.title}</span>
                  )}
                  {r.note && <span className="muted small">— {r.note}</span>}
                  {r.url && <span className="muted small">(internet gerekir)</span>}
                </li>
              ))}
            </ul>
          </section>

          <nav className="pager" aria-label="Modüller arası geçiş">
            {prev ? (
              <a href={href(`/modul/${prev.id}`)} className="pager-link">
                <Icon name="arrowLeft" size={14} />
                <span>
                  <small>Önceki</small>
                  {prev.title}
                </span>
              </a>
            ) : (
              <span />
            )}
            {next && (
              <a href={href(`/modul/${next.id}`)} className="pager-link right">
                <span>
                  <small>Sonraki</small>
                  {next.title}
                </span>
                <Icon name="arrowRight" size={14} />
              </a>
            )}
          </nav>
        </article>

        <aside className="module-side">
          <div className="card side-card">
            <button type="button" className={`btn btn-block ${done ? 'btn-success' : 'btn-primary'}`} onClick={() => toggleCompleted(module.id)} aria-pressed={done}>
              <Icon name="check" size={16} /> {done ? 'Tamamlandı' : 'Tamamlandı olarak işaretle'}
            </button>
            {done && <p className="muted small center">Geri almak için tekrar tıkla.</p>}
            <div className="side-tags">
              <span className="label">Konular</span>
              <div className="chips">
                {module.tags.map((t) => (
                  <a key={t} className="chip chip-neutral" href={href('/uzmanlar', { q: TAG_BY_ID[t]?.label })}>
                    {TAG_BY_ID[t]?.label ?? t}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <ModuleNotes moduleId={module.id} />
          <ModuleTerms terms={termsInModule(module)} />

          <div className="side-experts">
            <h2 className="h-side">
              <Icon name="users" size={16} /> Bu konuda kime sorayım?
            </h2>
            {experts.length === 0 ? (
              <p className="muted small">Bu konu için kayıtlı uzman yok. AI Community kanalına sorabilirsin.</p>
            ) : (
              experts.map((m) => <ExpertCard key={m.expert.id} expert={m.expert} match={m} compact />)
            )}
            <a className="link small" href={href('/uzmanlar', { q: module.title })}>
              Daha fazla uzman <Icon name="arrowRight" size={13} />
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
