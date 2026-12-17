import { ArrowRight, Pencil } from 'lucide-react';
import { CourseMap } from '../components/CourseMap';
import { PageHead } from '../components/PageHead';
import { ModuleTile, Ring } from '../components/parts';
import { ROLE_BY_ID } from '../data/roles';
import { useLearning } from '../lib/progress';
import { formatMinutes } from '../lib/route';
import { href } from '../lib/router';

export function MyRoute() {
  const L = useLearning();
  const { profile, completed, quizResults } = L.state;

  if (!profile || !L.route) {
    return (
      <PageHead title="Henüz rotan yok" text="Dört soru cevapla, haritan çizilsin.">
        <a className="b main big" href={href('/sihirbaz')}>
          Rotamı çiz <ArrowRight size={20} aria-hidden />
        </a>
      </PageHead>
    );
  }

  const items = L.route.phases.flatMap((p) => p.items);
  const left = items.filter((i) => i.required && !completed.includes(i.module.id)).reduce((s, i) => s + i.module.durationMin, 0);
  const side = items.filter((i) => !i.required);

  return (
    <>
      <PageHead title={profile.name ? `${profile.name} için rota` : 'Rotam'} text={`${ROLE_BY_ID[profile.role].title}. ${left ? `${L.route.weeks.length} hafta, kalan ${formatMinutes(left)}.` : 'Zirvedesin.'}`}>
        <div className="row">
          <Ring value={L.requiredDone / Math.max(1, L.requiredCount)} label={`${L.requiredDone}/${L.requiredCount}`} />
          <a className="b ghost" href={href('/sihirbaz')}>
            <Pencil size={17} aria-hidden /> Değiştir
          </a>
        </div>
      </PageHead>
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
