import { ArrowLeft, ArrowRight, Printer } from 'lucide-react';
import { CompassDial } from '../components/CompassDial';
import { PageHead } from '../components/PageHead';
import { MODULE_BY_ID } from '../data/modules';
import { ROLE_BY_ID } from '../data/roles';
import { shortTitle } from '../data/visuals';
import { useLearning } from '../lib/progress';
import { formatMinutes } from '../lib/route';
import { href } from '../lib/router';
import { AXES } from '../data/competency';

/** Yazdırılabilir kişisel öğrenme kaydı. Resmi sertifika değildir. */
export function Certificate() {
  const L = useLearning();
  const { profile, completed } = L.state;
  if (!profile || !L.route)
    return (
      <PageHead title="Belge için önce bir rota" text="Yürüdüğün yol burada belgeye dönüşür.">
        <a className="b main big" href={href('/sihirbaz')}>
          Rotamı çiz <ArrowRight size={20} aria-hidden />
        </a>
      </PageHead>
    );

  const done = completed.map((id) => MODULE_BY_ID[id]).filter(Boolean);
  const finished = L.requiredCount > 0 && L.requiredDone === L.requiredCount;
  const best = [...AXES].sort((a, b) => L.earned[b.id] - L.earned[a.id])[0].id;

  return (
    <div className="cert-page">
      <div className="row no-print">
        <a className="b" href={href('/pusulam')}>
          <ArrowLeft size={18} aria-hidden /> Pusulam
        </a>
        <span className="grow" />
        <button type="button" className="b main" onClick={() => window.print()}>
          <Printer size={18} aria-hidden /> Yazdır
        </button>
      </div>
      <article className="cert">
        <div className="cert-left">
          <p>AI Yetkinlik Pusulası</p>
          <div>
            <h1>{profile.name || 'Yolcu'}</h1>
            <p className="cert-line">
              {ROLE_BY_ID[profile.role].title} rotasını {finished ? 'tamamladı.' : 'yürüyor.'}
            </p>
          </div>
          <dl>
            <div>
              <dt>durak</dt>
              <dd>{done.length}</dd>
            </div>
            <div>
              <dt>öğrenme</dt>
              <dd>{formatMinutes(done.reduce((s, m) => s + m.durationMin, 0))}</dd>
            </div>
            <div>
              <dt>zımba</dt>
              <dd>{L.badges.size}</dd>
            </div>
          </dl>
          <p className="small">{new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}. Kişisel öğrenme kaydı, resmi sertifika değildir.</p>
        </div>
        <div className="cert-right">
          <CompassDial self={null} earned={L.earned} point={best} />
          {done.length > 0 && <p>{done.slice(0, 8).map(shortTitle).join(', ')}{done.length > 8 ? ` ve ${done.length - 8} durak daha` : ''}</p>}
        </div>
      </article>
    </div>
  );
}
