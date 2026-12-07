import { Icon } from '../components/Icon';
import { Empty, ProgressBar } from '../components/ui';
import { MODULE_BY_ID } from '../data/modules';
import { ROLE_BY_ID } from '../data/roles';
import { BADGES, useLearning } from '../lib/progress';
import { formatMinutes } from '../lib/route';
import { href } from '../lib/router';

/** Yazdırılabilir kişisel öğrenme özeti. Resmi sertifika değildir. */
export function Certificate() {
  const L = useLearning();
  const { profile, completed, quizResults } = L.state;

  if (!profile || !L.route) {
    return (
      <div className="page narrow">
        <Empty icon="route" title="Önce rotanı oluştur">
          <a className="btn btn-primary" href={href('/sihirbaz')}>
            Rotamı oluştur
          </a>
        </Empty>
      </div>
    );
  }

  const done = completed.map((id) => MODULE_BY_ID[id]).filter(Boolean);
  const minutes = done.reduce((s, m) => s + m.durationMin, 0);
  const passed = Object.values(quizResults).filter((r) => r.score >= 2).length;
  const finished = L.requiredCount > 0 && L.requiredDone === L.requiredCount;
  const today = new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="page narrow">
      <div className="no-print">
        <a className="back-link" href={href('/pusulam')}>
          <Icon name="arrowLeft" size={14} /> Pusulam
        </a>
      </div>

      {!finished && (
        <div className="notice no-print">
          <Icon name="alert" size={16} />
          <span>
            Rotandaki zorunlu modüllerin {L.requiredDone}/{L.requiredCount} tanesi tamam. Belge rota bitince “tamamlandı” olarak görünür; şimdilik ara özet olarak yazdırabilirsin.
          </span>
        </div>
      )}

      <article className={`certificate ${finished ? 'is-complete' : ''}`}>
        <div className="cert-mark" aria-hidden="true">
          <Icon name="compass" size={34} />
        </div>
        <span className="cert-eyebrow">AI Yetkinlik Pusulası · Öğrenme kaydı</span>
        <h1>{profile.name || 'Katılımcı'}</h1>
        <p className="cert-role">{ROLE_BY_ID[profile.role].title} rotası</p>
        <p className="cert-status">{finished ? 'Kişisel öğrenme rotasını tamamladı.' : 'Kişisel öğrenme rotasında ilerliyor.'}</p>
        {!finished && <ProgressBar value={(L.requiredDone / Math.max(1, L.requiredCount)) * 100} />}
        <dl className="cert-stats">
          <div>
            <dt>Tamamlanan modül</dt>
            <dd>{done.length}</dd>
          </div>
          <div>
            <dt>Öğrenme süresi</dt>
            <dd>{formatMinutes(minutes)}</dd>
          </div>
          <div>
            <dt>Geçilen test</dt>
            <dd>{passed}</dd>
          </div>
          <div>
            <dt>Rozet</dt>
            <dd>
              {L.badges.size}/{BADGES.length}
            </dd>
          </div>
        </dl>
        {done.length > 0 && (
          <div className="cert-modules">
            <h2>Tamamlanan modüller</h2>
            <ul>
              {done.map((m) => (
                <li key={m.id}>
                  {m.title}
                  {quizResults[m.id] && (
                    <span className="muted">
                      {' '}
                      · test {quizResults[m.id].score}/{quizResults[m.id].total}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
        <footer className="cert-footer">
          <span>{today}</span>
          <span>Bu belge kişinin kendi cihazında tuttuğu öğrenme kaydının özetidir; resmi bir sertifika değildir.</span>
        </footer>
      </article>

      <div className="actions-row no-print">
        <button type="button" className="btn btn-primary" onClick={() => window.print()}>
          <Icon name="download" size={16} /> Yazdır / PDF olarak kaydet
        </button>
      </div>
    </div>
  );
}
