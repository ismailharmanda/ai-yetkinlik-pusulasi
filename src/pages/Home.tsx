import { ArrowRight, MessagesSquare, Plus, Route, Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Today } from '../components/Today';
import { Face } from '../components/Face';
import { Film } from '../components/Film';
import { calm, Landscape } from '../components/Landscape';
import { WorkshopCard } from '../components/WorkshopCard';
import { DEMO_PERSONAS } from '../data/demo';
import { MODULES } from '../data/modules';
import { QUIZ_COUNT } from '../data/quizzes';
import { ROLES, ROLE_BY_ID } from '../data/roles';
import type { RoleId } from '../data/types';
import { useLearning } from '../lib/progress';
import { href, navigate } from '../lib/router';
import { browse } from '../lib/workshop';
import { useExperts, useWorkshop } from '../services/live';

export function Home() {
  const L = useLearning();
  const experts = useExperts();
  const { profile, completed } = L.state;
  const next = L.route?.phases.flatMap((p) => p.items).find((i) => i.required && !completed.includes(i.module.id));
  const back = !!profile && !profile.demo;
  const progress = L.route ? L.requiredDone / Math.max(1, L.requiredCount) : undefined;

  return (
    <>
      <section className="poster">
        <div className="poster-text">
          {profile ? (
            <>
              <h1>{profile.name ? `${profile.name}, ` : ''}{next ? 'yola devam.' : 'zirvedesin.'}</h1>
              <p>
                {ROLE_BY_ID[profile.role].title} rotası: {L.requiredDone === 0 ? `${L.requiredCount} durak seni bekliyor.` : `${L.requiredCount} duraktan ${L.requiredDone} tanesi tamam.`}
              </p>
              <a className="b main big" href={href(next ? `/modul/${next.module.id}` : '/pusulam')}>
                {next ? 'Sıradaki durak' : 'Pusulana bak'} <ArrowRight size={20} aria-hidden />
              </a>
            </>
          ) : (
            <>
              <h1>AI’ı rolüne göre öğren.</h1>
              <p>Rotanı çiz, durak durak yürü. Takılırsan doğru kişiye sor.</p>
              <a className="b main big" href={href('/sihirbaz')}>
                Rotamı çiz <ArrowRight size={20} aria-hidden />
              </a>
            </>
          )}
        </div>
        <Landscape progress={progress} />
      </section>

      {profile && <Today L={L} />}

      <WorkshopBand role={back ? profile.role : undefined} />

      {!back && (
        <section className="how">
          <div className="wrap band">
            <h2>Nasıl çalışır?</h2>
            <Film />
          </div>
        </section>
      )}

      <AskBand />

      {!back && <People />}
      {back && (
        <details className="how again">
          <summary className="wrap">Nasıl çalışıyordu?</summary>
          <div className="wrap band">
            <Film />
          </div>
        </details>
      )}

      <footer className="foot-band">
        <div className="wrap">
          <span>
            {ROLES.length} rol, {MODULES.length} modül, {QUIZ_COUNT} soru. Hepsi cihazında, internetsiz de açılır.
          </span>
          <span>{experts.some((e) => e.synthetic) && 'Uzman kartları kurgusaldır. '}Tokenizer, AI Community</span>
        </div>
      </footer>
    </>
  );
}

/** Atölye vitrini: role uyan dört öğe, dört farklı tür. */
function WorkshopBand({ role }: { role?: RoleId }) {
  const { items } = useWorkshop();
  const list = browse(items.filter((i) => !i.mine && !i.pending), { prefer: role }).slice(0, 4);
  return (
    <section className="atolye-band">
      <div className="wrap band">
        <div className="title-line">
          <div>
            <h2>Sıfırdan yazma, hazırını al.</h2>
            <p>Atölye’de {items.length} prompt, skill, agent ve araç var.</p>
          </div>
          <div className="row">
            <a className="b dark big" href={href('/atolye')}>
              Atölye’ye gir <ArrowRight size={19} aria-hidden />
            </a>
            <a className="b ghost big" href={href('/atolye/ekle')}>
              <Plus size={19} aria-hidden /> Seninkini ekle
            </a>
          </div>
        </div>
        <div className="wcards">
          {list.map((i) => (
            <WorkshopCard key={i.id} item={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function People() {
  return (
      <section className="wrap band people">
        <h2>Üç kişi, üç rota</h2>
        <div className="trio">
          {DEMO_PERSONAS.map((p, i) => (
            <article key={p.id} style={{ background: ['var(--land-ask)', 'var(--land-library)', 'var(--land-me)'][i] }}>
              <Face id={p.id} size={112} />
              <div>
                <h3>{p.name}</h3>
                <p>{ROLE_BY_ID[p.role].title}</p>
              </div>
              <blockquote>{p.question}</blockquote>
              <div className="row">
                <a className="b dark" href={href(`/demo/${p.id}`, { hedef: 'rota' })}>
                  <Route size={18} aria-hidden /> Rotası
                </a>
                <a className="b ghost" href={href(`/demo/${p.id}`, { hedef: 'uzman' })}>
                  <MessagesSquare size={18} aria-hidden /> Kime sorsun?
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
  );
}

const ASKS = ['RAG için hangi veritabanı?', 'Müşteri verisini AI’a verebilir miyim?', 'Sprint raporunu AI ile nasıl yazarım?', 'Terraform kodunu AI yazabilir mi?'];

/** Kendi kendine yazan örnek sorular; tıklayınca gerçek aramaya dönüşür. */
function AskBand() {
  const [q, setQ] = useState('');
  const [n, setN] = useState(0);
  const [len, setLen] = useState(() => (calm() ? ASKS[0].length : 0));

  useEffect(() => {
    if (calm() || q) return;
    const full = ASKS[n].length;
    const t = setTimeout(
      () => {
        if (len < full) setLen(len + 1);
        else {
          setLen(0);
          setN((n + 1) % ASKS.length);
        }
      },
      len < full ? 55 : 2200,
    );
    return () => clearTimeout(t);
  }, [len, n, q]);

  return (
    <section className="ask-band">
      <div className="wrap band">
        <h2>Takıldın mı? Sor.</h2>
        <form
          className="ask-line"
          onSubmit={(e) => {
            e.preventDefault();
            navigate(href('/uzmanlar', { q: q.trim() || ASKS[n] }));
          }}
        >
          <input id="home-ask" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={ASKS[n].slice(0, len) || ' '} aria-label="Sorunu yaz" autoComplete="off" />
          <button className="b main big" type="submit" aria-label="Doğru kişiyi bul">
            <Search size={20} aria-hidden /> <span>Bul</span>
          </button>
        </form>
        <div className="crowd" aria-hidden="true">
          {['selin-kaya', 'ece-demir', 'mert-yildiz', 'ayse-arslan', 'emre-sahin', 'nazli-gunes', 'deniz-aksoy', 'okan-celik'].map((id, i) => (
            <span key={id} style={{ animationDelay: `${i * -0.7}s` }}>
              <Face id={id} size={74} />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
