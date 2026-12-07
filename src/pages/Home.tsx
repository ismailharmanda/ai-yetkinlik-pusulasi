import { useMemo, useState } from 'react';
import { Radar } from '../components/Radar';
import { Icon } from '../components/Icon';
import { ProgressBar, SectionTitle } from '../components/ui';
import { DEMO_PERSONAS } from '../data/demo';
import { EXPERTS } from '../data/experts';
import { GLOSSARY } from '../data/glossary';
import { QUIZ_COUNT } from '../data/quizzes';
import { MODULES } from '../data/modules';
import { ROLES, ROLE_BY_ID } from '../data/roles';
import { BADGES, useLearning } from '../lib/progress';
import { formatMinutes } from '../lib/route';
import { href, navigate } from '../lib/router';

export function Home() {
  const L = useLearning();
  const { profile, completed } = L.state;
  const [q, setQ] = useState('');

  const progress = useMemo(() => {
    if (!profile || !L.route) return null;
    const required = L.route.phases.flatMap((p) => p.items).filter((i) => i.required);
    const done = required.filter((i) => completed.includes(i.module.id)).length;
    const next = required.find((i) => !completed.includes(i.module.id));
    return { pct: required.length ? (done / required.length) * 100 : 0, done, total: required.length, next };
  }, [profile, completed, L.route]);

  const totalMinutes = MODULES.reduce((s, m) => s + m.durationMin, 0);

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-text">
          <span className="eyebrow">
            <Icon name="compass" size={14} /> AI Yetkinlik Pusulası
          </span>
          <h1>Rolüne göre AI öğren. Takıldığında kime soracağını bil.</h1>
          <p className="lead">
            Yeni başlayanlar ve rol değiştirenler için: rolüne, seviyene ve hedefine göre kişisel bir öğrenme rotası ve her konuda doğru uzmanı bulan bir “Kime sorayım?” rehberi. Tüm içerik bu cihazda, internetsiz çalışır.
          </p>
          <div className="hero-actions">
            {profile ? (
              <a className="btn btn-primary btn-lg" href={href('/rotam')}>
                Rotama devam et <Icon name="arrowRight" size={16} />
              </a>
            ) : (
              <a className="btn btn-primary btn-lg" href={href('/sihirbaz')}>
                Rotamı oluştur <Icon name="arrowRight" size={16} />
              </a>
            )}
            <a className="btn btn-ghost btn-lg" href={href('/topluluk')}>
              Hoş geldin rehberi
            </a>
          </div>
        </div>

        <form
          className="ask-box"
          onSubmit={(e) => {
            e.preventDefault();
            navigate(href('/uzmanlar', { q: q.trim() || undefined }));
          }}
        >
          <label htmlFor="home-ask">
            <Icon name="users" size={18} /> Kime sorayım?
          </label>
          <p className="muted small">Takıldığın konuyu kendi cümlelerinle yaz.</p>
          <div className="search-row">
            <input id="home-ask" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="ör. Terraform kodunu AI ile yazdırmak istiyorum" autoComplete="off" />
            <button className="btn btn-primary" type="submit">
              <Icon name="search" size={16} /> Bul
            </button>
          </div>
          <div className="suggestions">
            {['RAG için vektör veritabanı seçimi', 'Müşteri verisini AI aracına verebilir miyim?', 'Sprint raporunu AI ile hazırlamak'].map((s) => (
              <a key={s} href={href('/uzmanlar', { q: s })} className="suggestion">
                {s}
              </a>
            ))}
          </div>
        </form>
      </section>

      {profile && progress && (
        <section className="card progress-card">
          <div>
            <span className="muted small">
              {profile.name ? `${profile.name}, ` : ''}
              {ROLE_BY_ID[profile.role].title} rotan
            </span>
            <h2>
              %{Math.round(progress.pct)} tamamlandı <span className="muted">· {progress.done}/{progress.total} modül</span>
            </h2>
            <ProgressBar value={progress.pct} />
          </div>
          <a className="home-compass" href={href('/pusulam')} title="Yetkinlik pusulam">
            <Radar compact size={120} series={[...(L.selfScores ? [{ label: 'Öz değerlendirme', values: L.selfScores, kind: 'self' as const }] : []), { label: 'Rotadaki ilerleme', values: L.earned, kind: 'earned' as const }]} />
            <span className="small muted">{L.badges.size}/{BADGES.length} rozet</span>
          </a>
          {progress.next ? (
            <a className="next-up" href={href(`/modul/${progress.next.module.id}`)}>
              <span className="muted small">Sıradaki</span>
              <strong>{progress.next.module.title}</strong>
              <span className="meta-item">
                <Icon name="clock" size={14} /> {formatMinutes(progress.next.module.durationMin)}
              </span>
            </a>
          ) : (
            <div className="next-up done">
              <strong>Zorunlu modüllerin hepsi tamam.</strong>
              <span className="muted small">“Sonraki adım” bölümüyle derinleşebilirsin.</span>
            </div>
          )}
        </section>
      )}

      <section>
        <SectionTitle>Demo senaryoları</SectionTitle>
        <p className="muted section-lead">Üç farklı rol için rota ve doğru uzman önerisini tek tıkla göster.</p>
        <details className="demo-script">
          <summary>Sunum akışı (yaklaşık 4 dakika)</summary>
          <ol>
            <li><strong>Problem:</strong> “Kime soracağımı bilmiyorum; AI’ı rolüme göre nereden öğreneceğim belli değil.”</li>
            <li><strong>Elif → Rotasını gör:</strong> Frontend, yeni başlayan; Ortak Temel + rolüne özel modüller, haftalık plan.</li>
            <li><strong>Bir modül aç:</strong> ders, örnek prompt’u kopyala, “Kendini sına”yı çöz → modül tamamlanır, rozet gelir.</li>
            <li><strong>Burak → Sorusunu sor:</strong> “Playwright testlerini AI ile…” → Selin Kaya, gerekçesiyle; “Soru taslağı hazırla”.</li>
            <li><strong>Zeynep:</strong> İş analisti rotası ve Mert Yıldız önerisi; üç rol, üç doğru uzman.</li>
            <li><strong>Pusulam:</strong> değerlendirme → radar; güçlü olunan konular rotada “Biliyorsun”a düşer.</li>
            <li><strong>Kapanış:</strong> Wi-Fi’ı kapat, sayfayı yenile: her şey çalışmaya devam eder.</li>
          </ol>
        </details>
        <div className="grid grid-3">
          {DEMO_PERSONAS.map((p) => (
            <article key={p.id} className="card persona">
              <div className="persona-head">
                <span className="persona-avatar" aria-hidden="true">
                  {p.name[0]}
                </span>
                <div>
                  <strong>{p.name}</strong>
                  <div className="muted small">{ROLE_BY_ID[p.role].title}</div>
                </div>
              </div>
              <p>{p.story}</p>
              <blockquote>“{p.question}”</blockquote>
              <div className="persona-actions">
                <a className="btn btn-primary btn-sm" href={href(`/demo/${p.id}`, { hedef: 'rota' })}>
                  <Icon name="route" size={14} /> Rotasını gör
                </a>
                <a className="btn btn-ghost btn-sm" href={href(`/demo/${p.id}`, { hedef: 'uzman' })}>
                  <Icon name="users" size={14} /> Sorusunu sor
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="stats">
        <div>
          <strong>{ROLES.length}</strong>
          <span>rol</span>
        </div>
        <div>
          <strong>{MODULES.length}</strong>
          <span>modül</span>
        </div>
        <div>
          <strong>{Math.round(totalMinutes / 60)} sa</strong>
          <span>içerik</span>
        </div>
        <div>
          <strong>{QUIZ_COUNT}</strong>
          <span>test sorusu</span>
        </div>
        <div>
          <strong>{GLOSSARY.length}</strong>
          <span>sözlük terimi</span>
        </div>
        <div>
          <strong>{EXPERTS.length}</strong>
          <span>uzman kartı (sentetik)</span>
        </div>
      </section>

      <section className="grid grid-3 explore">
        <a className="card explore-card" href={href('/pusulam')}>
          <span className="explore-icon">
            <Icon name="compass" size={20} />
          </span>
          <strong>Yetkinlik pusulam</strong>
          <span className="muted small">12 senaryo sorusuyla altı eksende nerede olduğunu gör; bildiğin konulardaki başlangıç modülleri rotanda opsiyonele düşsün.</span>
        </a>
        <a className="card explore-card" href={href('/prompt')}>
          <span className="explore-icon">
            <Icon name="bulb" size={20} />
          </span>
          <strong>Prompt kütüphanesi</strong>
          <span className="muted small">Rollere göre örnek prompt’lar ve adım adım prompt oluşturucu. Kendi şablonlarını kaydet.</span>
        </a>
        <a className="card explore-card" href={href('/sozluk')}>
          <span className="explore-icon">
            <Icon name="layers" size={20} />
          </span>
          <strong>AI sözlüğü</strong>
          <span className="muted small">Token’dan RAG’e, halüsinasyondan eval’a: sade Türkçe tanımlar ve ilgili modüller.</span>
        </a>
      </section>

      <section>
        <SectionTitle action={<a href={href('/mufredat')} className="link">Tüm müfredat <Icon name="arrowRight" size={14} /></a>}>Rollere göre müfredat</SectionTitle>
        <div className="grid grid-3 roles-grid">
          {ROLES.map((r) => {
            const count = MODULES.filter((m) => m.track === r.id).length;
            return (
              <a key={r.id} className="card role-link" href={href(`/mufredat/${r.id}`)}>
                <strong>{r.title}</strong>
                <span className="muted small">{r.description}</span>
                <span className="meta-item small">{count} modül</span>
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}
