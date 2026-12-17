import { ArrowRight, Check, Play } from 'lucide-react';
import { AXIS_BY_ID, axisOfModule } from '../data/competency';
import { shortTitle, visualOf } from '../data/visuals';
import { BADGES, type Learning } from '../lib/progress';
import { lessonMinutes } from '../lib/route';
import { href } from '../lib/router';

/** Geri dönen kullanıcı için: bugün ne yapacağım? Tanıtım yerine sıradaki adım. */
export function Today({ L }: { L: Learning }) {
  const { completed } = L.state;
  const weeks = L.route?.weeks ?? [];
  const week = weeks.find((w) => w.items.some((i) => !completed.includes(i.module.id)));
  const next = week?.items.find((i) => !completed.includes(i.module.id))?.module;
  if (!week || !next) return null;
  const V = visualOf(next);
  const axis = AXIS_BY_ID[axisOfModule(next)];

  return (
    <section className="today">
      <div className="wrap band">
        <a className="today-next" href={href(`/modul/${next.id}`)}>
          <span>
            <h2>{shortTitle(next)}</h2>
            <ol>
              {V.steps.map(([Icon, label]) => (
                <li key={label}>
                  <Icon size={26} aria-hidden />
                  {label}
                </li>
              ))}
            </ol>
          </span>
          <b className="b main big">
            <Play size={18} fill="currentColor" aria-hidden /> {lessonMinutes(next)} dakikada öğren
          </b>
        </a>
        <div className="today-week">
          <h2>{week.week}. hafta</h2>
          <ul>
            {week.items.map(({ module: m }) => {
              const done = completed.includes(m.id);
              return (
                <li key={m.id} className={done ? 'done' : ''}>
                  <a href={href(`/modul/${m.id}`)}>
                    <i>{done && <Check size={17} strokeWidth={3.5} aria-label="Tamam" />}</i>
                    {shortTitle(m)}
                  </a>
                </li>
              );
            })}
          </ul>
          <a className="more-link" href={href('/rotam')}>
            Bütün rota <ArrowRight size={17} aria-hidden />
          </a>
        </div>
        <a className="today-me" href={href('/pusulam')}>
          <h2>{axis.short}</h2>
          <p>Bu durak bu yönde güçlendirir.</p>
          <strong>
            {L.badges.size}/{BADGES.length} zımba
          </strong>
        </a>
      </div>
    </section>
  );
}
