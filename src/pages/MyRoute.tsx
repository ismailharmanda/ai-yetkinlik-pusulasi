import { Pencil } from 'lucide-react';
import { CourseMap } from '../components/CourseMap';
import { PageHead } from '../components/PageHead';
import { ModuleTile, Ring } from '../components/parts';
import { Summit } from '../components/Summit';
import { ROLES, ROLE_BY_ID } from '../data/roles';
import { ROLE_ICON } from '../data/visuals';
import { useLearning } from '../lib/progress';
import { href } from '../lib/router';

export function MyRoute() {
  const L = useLearning();
  const { profile, completed, quizResults } = L.state;

  if (!profile || !L.route) {
    return (
      <section className="no-route">
        <div className="wrap">
          <h1>Rotan nereden başlasın?</h1>
          <p>Rolünü seç, üç soru daha kaldı.</p>
          <ul>
            {ROLES.map((r) => {
              const Icon = ROLE_ICON[r.id];
              return (
                <li key={r.id}>
                  <a href={href('/sihirbaz', { rol: r.id })}>
                    <b>
                      <Icon size={32} aria-hidden />
                    </b>
                    {r.short}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    );
  }

  const items = L.route.phases.flatMap((p) => p.items);
  const left = items.filter((i) => i.required && !completed.includes(i.module.id)).length;
  const side = items.filter((i) => !i.required);

  return (
    <>
      {left === 0 && <Summit name={profile.name} stops={L.requiredCount} />}
      {left > 0 && <PageHead title={profile.name ? `${profile.name} için rota` : 'Rotam'} text={`${ROLE_BY_ID[profile.role].title}. ${L.route.weeks.length} haftalık plan, ${left} durak kaldı.`}>
        <div className="row">
          <Ring value={L.requiredDone / Math.max(1, L.requiredCount)} label={`${L.requiredDone}/${L.requiredCount}`} />
          <a className="b ghost" href={href('/sihirbaz')}>
            <Pencil size={17} aria-hidden /> Değiştir
          </a>
        </div>
      </PageHead>}
      <section className="course-band">
        <div className="wrap">
          <p className="legend">
            <i className="core" /> Ortak temel <i className="role" /> Rolüne özel
          </p>
          <CourseMap route={L.route} completed={completed} />
        </div>
      </section>
      {side.length > 0 && (
        <section className="wrap band stack">
          <div>
            <h2>Yan patikalar</h2>
            <p className="soft">Zorunlu değil. Merak edersen ya da derinleşmek istersen.</p>
          </div>
          <div className="tiles">
            {side.map((i) => (
              <ModuleTile key={i.module.id} module={i.module} done={completed.includes(i.module.id)} quiz={quizResults[i.module.id]} badge={i.known ? 'Biliyorsun' : undefined} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
