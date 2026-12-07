import { useEffect, useMemo, useState } from 'react';
import { Icon } from '../components/Icon';
import { Chip, Empty, ExpertCard, ModuleCard, SectionTitle } from '../components/ui';
import { DEMO_PERSONAS } from '../data/demo';
import { EXPERTS, EXPERT_BY_ID } from '../data/experts';
import { MODULES } from '../data/modules';
import { ROLES, ROLE_BY_ID } from '../data/roles';
import { TAG_BY_ID } from '../data/tags';
import type { RoleId } from '../data/types';
import { modulesForQuery, type FindResult } from '../lib/matcher';
import { href, navigate } from '../lib/router';
import { rememberQuery, useAppState } from '../lib/store';
import { expertFinder } from '../services/expertFinder';

const EXTRA_SUGGESTIONS = [
  'Prompt injection’a karşı nasıl korunurum?',
  'Terraform kodunu AI ile yazdırmak',
  'Müşteri verisini AI aracına verebilir miyim?',
  'Fine-tuning gerçekten gerekli mi?',
  'Nereden başlamalıyım?',
];

export function Experts({ query }: { query: string }) {
  const { profile, completed, recentQueries } = useAppState();
  const [text, setText] = useState(query);
  const [role, setRole] = useState<RoleId | ''>(profile?.role ?? '');
  const [mentorsOnly, setMentorsOnly] = useState(false);
  const [result, setResult] = useState<FindResult | null>(null);

  useEffect(() => setText(query), [query]);

  useEffect(() => {
    let alive = true;
    if (!query.trim()) {
      setResult(null);
      return;
    }
    rememberQuery(query);
    expertFinder.findExperts(query, { role: role || undefined, mentorsOnly, limit: 5 }).then((r) => alive && setResult(r));
    return () => {
      alive = false;
    };
  }, [query, role, mentorsOnly]);

  const related = useMemo(() => (query.trim() ? modulesForQuery(MODULES, query, 3) : []), [query]);
  const suggestions = [...DEMO_PERSONAS.map((p) => p.question), ...EXTRA_SUGGESTIONS];

  return (
    <div className="page">
      <h1>Kime sorayım?</h1>
      <p className="lead">Takıldığın konuyu kendi cümlelerinle yaz. Pusula konuyu tanır, o alanda deneyimli kişileri neden önerdiğini göstererek sıralar.</p>

      <form
        className="card finder"
        onSubmit={(e) => {
          e.preventDefault();
          navigate(href('/uzmanlar', { q: text.trim() || undefined }));
        }}
      >
        <div className="search-row">
          <input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder="ör. RAG için hangi vektör veritabanını seçmeliyim?" aria-label="Sorun ya da konu" autoComplete="off" autoFocus={!query} />
          <button className="btn btn-primary" type="submit">
            <Icon name="search" size={16} /> Bul
          </button>
        </div>
        <div className="finder-filters">
          <label className="inline-field">
            <span>Rolüm</span>
            <select value={role} onChange={(e) => setRole(e.target.value as RoleId | '')}>
              <option value="">Fark etmez</option>
              {ROLES.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title}
                </option>
              ))}
            </select>
          </label>
          <label className="toggle">
            <input type="checkbox" checked={mentorsOnly} onChange={(e) => setMentorsOnly(e.target.checked)} />
            <span>Yalnızca mentorluk verenler</span>
          </label>
        </div>
        {!query && (
          <div className="suggestions">
            {(recentQueries.length ? recentQueries : suggestions).map((s) => (
              <a key={s} className="suggestion" href={href('/uzmanlar', { q: s })}>
                {s}
              </a>
            ))}
          </div>
        )}
      </form>

      {query && result && (
        <>
          {result.tags.length > 0 ? (
            <div className="detected">
              <span className="muted small">Tanınan konular:</span>
              {result.tags.map((t) => (
                <Chip key={t.tag} tone="primary" title={`“${t.matched}” ifadesinden`}>
                  {t.label}
                </Chip>
              ))}
            </div>
          ) : (
            <div className="notice">
              <Icon name="alert" size={16} />
              <span>Bu soruda bilinen bir konu başlığı tanıyamadım; profillerde geçen kelimelere göre arıyorum. Daha belirgin bir ifade dene (ör. “test otomasyonu”, “RAG”, “KVKK”).</span>
            </div>
          )}

          {result.matches.length > 0 ? (
            <div className="expert-list">
              {result.matches.map((m, i) => {
                const isTop = i === 0 && !m.relatedOnly;
                const firstAlt = m.relatedOnly && (i === 0 || !result.matches[i - 1].relatedOnly);
                return (
                  <div key={m.expert.id} className={isTop ? 'top-match' : ''}>
                    {isTop && (
                      <span className="top-label">
                        <Icon name="sparkle" size={13} /> En uygun kişi
                      </span>
                    )}
                    {firstAlt && <p className="alt-label">Yakın konularda deneyimli kişiler</p>}
                    <ExpertCard expert={m.expert} match={m} query={query} />
                  </div>
                );
              })}
            </div>
          ) : (
            <Empty icon="users" title="Uygun uzman bulunamadı">
              <p className="muted">Sorunu AI Community kanalına yaz ya da nereden başlayacağını bilmiyorsan topluluk liderine danış.</p>
              <ExpertCard expert={EXPERT_BY_ID['nazli-gunes']} compact />
            </Empty>
          )}

          {related.length > 0 && (
            <section>
              <SectionTitle>Bu konuda öğrenme modülleri</SectionTitle>
              <div className="module-list">
                {related.map((m) => (
                  <ModuleCard key={m.id} module={m} done={completed.includes(m.id)} />
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {!query && <AllExperts />}
    </div>
  );
}

function AllExperts() {
  const [tag, setTag] = useState<string>('');
  const tags = useMemo(() => [...new Set(EXPERTS.flatMap((e) => e.skills.map((s) => s.tag)))].sort((a, b) => (TAG_BY_ID[a]?.label ?? a).localeCompare(TAG_BY_ID[b]?.label ?? b, 'tr')), []);
  const list = tag ? EXPERTS.filter((e) => e.skills.some((s) => s.tag === tag)).sort((a, b) => (b.skills.find((s) => s.tag === tag)?.level ?? 0) - (a.skills.find((s) => s.tag === tag)?.level ?? 0)) : EXPERTS;

  return (
    <section>
      <SectionTitle>Tüm uzmanlar ({list.length})</SectionTitle>
      <div className="notice subtle">
        <Icon name="alert" size={16} />
        <span>MVP sürümünde uzman kartları sentetiktir (kurgusal kişiler). Gerçek çalışan dizini bu sürümün kapsamı dışında.</span>
      </div>
      <div className="filter-chips" role="group" aria-label="Konuya göre filtrele">
        <button type="button" className={`chip ${tag === '' ? 'chip-primary' : 'chip-neutral'}`} onClick={() => setTag('')}>
          Hepsi
        </button>
        {tags.map((t) => (
          <button type="button" key={t} className={`chip ${tag === t ? 'chip-primary' : 'chip-neutral'}`} onClick={() => setTag(t)}>
            {TAG_BY_ID[t]?.label ?? t}
          </button>
        ))}
      </div>
      <div className="grid grid-2">
        {list.map((e) => (
          <ExpertCard key={e.id} expert={e} />
        ))}
      </div>
    </section>
  );
}

export function ExpertDetail({ id }: { id?: string }) {
  const { completed } = useAppState();
  const expert = id ? EXPERT_BY_ID[id] : undefined;
  if (!expert) {
    return (
      <div className="page narrow">
        <Empty title="Uzman bulunamadı">
          <a className="btn btn-primary" href={href('/uzmanlar')}>
            Uzmanlara dön
          </a>
        </Empty>
      </div>
    );
  }
  const skillTags = new Set(expert.skills.filter((s) => s.level >= 2).map((s) => s.tag));
  const modules = MODULES.filter((m) => skillTags.has(m.tags[0])).sort((a, b) => a.level - b.level).slice(0, 6);

  return (
    <div className="page narrow">
      <a className="back-link" href={href('/uzmanlar')}>
        <Icon name="arrowLeft" size={14} /> Uzmanlar
      </a>
      <ExpertCard expert={expert} />
      <div className="card">
        <h2 className="h-section">Hakkında</h2>
        <p>{expert.bio}</p>
        <dl className="facts">
          <div>
            <dt>Yardımcı olduğu roller</dt>
            <dd>{expert.roles.map((r) => ROLE_BY_ID[r].short).join(', ')}</dd>
          </div>
          <div>
            <dt>Diller</dt>
            <dd>{expert.languages.join(', ')}</dd>
          </div>
          <div>
            <dt>Mentorluk</dt>
            <dd>{expert.mentoring ? 'Yeni mentee kabul ediyor' : 'Şu an mentee kabul etmiyor; sorularına açık'}</dd>
          </div>
        </dl>
      </div>
      {modules.length > 0 && (
        <section>
          <SectionTitle>Konularıyla ilgili modüller</SectionTitle>
          <div className="module-list">
            {modules.map((m) => (
              <ModuleCard key={m.id} module={m} done={completed.includes(m.id)} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
