import { useState } from 'react';
import { Icon } from '../components/Icon';
import { Chip, CopyButton, downloadFile, ExpertCard, SectionTitle } from '../components/ui';
import { COMMUNITY_RULES, MENTOR_DURATIONS, MENTOR_FORMATS, STUDY_GROUP, WELCOME_GUIDE } from '../data/community';
import { EXPERTS, EXPERT_BY_ID } from '../data/experts';
import { MODULE_BY_ID } from '../data/modules';
import { ROLES, ROLE_BY_ID } from '../data/roles';
import type { RoleId } from '../data/types';
import { findExpertsSync } from '../lib/matcher';
import { href } from '../lib/router';
import { addMentorRequest, removeMentorRequest, useAppState, type MentorRequest } from '../lib/store';

export function Community() {
  return (
    <div className="page">
      <h1>Topluluk</h1>
      <p className="lead">AI Community: birlikte öğrenmek, soru sormak ve mentorla eşleşmek için.</p>

      <section>
        <SectionTitle>Hoş geldin rehberi</SectionTitle>
        <ol className="welcome">
          {WELCOME_GUIDE.map((s) => (
            <li key={s.title} className="card">
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              {s.link && (
                <a className="link" href={s.link.to}>
                  {s.link.label} <Icon name="arrowRight" size={13} />
                </a>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section>
        <SectionTitle>{STUDY_GROUP.name}</SectionTitle>
        <div className="card">
          <p>{STUDY_GROUP.description}</p>
          <p className="meta-item">
            <Icon name="calendar" size={14} /> {STUDY_GROUP.format} · Oturum tarihleri topluluk kanalında duyurulur.
          </p>
          <div className="sessions">
            {STUDY_GROUP.sessions.map((s) => (
              <div key={s.week} className="session">
                <span className="session-week">
                  Hafta
                  <strong>{s.week}</strong>
                </span>
                <div>
                  <h3>{s.title}</h3>
                  <p className="muted small">{s.goal}</p>
                  <p className="small">
                    <strong>Hazırlık:</strong> {s.prep}
                  </p>
                  {s.moduleIds.length > 0 && (
                    <div className="chips">
                      {s.moduleIds.map((id) =>
                        MODULE_BY_ID[id] ? (
                          <a key={id} className="chip chip-primary" href={href(`/modul/${id}`)}>
                            {MODULE_BY_ID[id].title}
                          </a>
                        ) : null,
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="grid grid-2">
        <section className="card">
          <h2 className="h-section">Topluluk kuralları</h2>
          <ul className="check-list">
            {COMMUNITY_RULES.map((r) => (
              <li key={r}>
                <Icon name="check" size={15} /> {r}
              </li>
            ))}
          </ul>
        </section>
        <section className="card mentor-cta">
          <h2 className="h-section">Mentor eşleştirme</h2>
          <p>Rol değiştiriyorsan ya da bir konuda derinleşmek istiyorsan, hedefini yaz; Pusula sana uygun mentor adaylarını önersin.</p>
          <a className="btn btn-primary" href={href('/topluluk/mentor')}>
            Mentor formunu doldur <Icon name="arrowRight" size={14} />
          </a>
        </section>
      </div>
    </div>
  );
}

function requestText(r: MentorRequest): string {
  const mentors = r.suggestedMentorIds.map((id) => EXPERT_BY_ID[id]?.name).filter(Boolean).join(', ');
  return [
    'Mentor eşleştirme talebi — AI Yetkinlik Pusulası',
    `Ad: ${r.name}`,
    `Rol: ${ROLE_BY_ID[r.role].title}`,
    `Konu: ${r.topic}`,
    `Hedef: ${r.goal}`,
    `Tercih edilen format: ${r.format}`,
    `Süre: ${r.duration}`,
    `Önerilen mentor adayları: ${mentors || '—'} (sentetik veri)`,
    `Tarih: ${new Date(r.createdAt).toLocaleDateString('tr-TR')}`,
  ].join('\n');
}

export function MentorForm() {
  const { profile, mentorRequests } = useAppState();
  const [name, setName] = useState(profile?.name ?? '');
  const [role, setRole] = useState<RoleId>(profile?.role ?? 'backend');
  const [topic, setTopic] = useState('');
  const [goal, setGoal] = useState('');
  const [format, setFormat] = useState(MENTOR_FORMATS[0]);
  const [duration, setDuration] = useState(MENTOR_DURATIONS[1]);
  const [created, setCreated] = useState<MentorRequest | null>(null);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const result = findExpertsSync(EXPERTS, `${topic} ${goal}`, { role, mentorsOnly: true, limit: 3 });
    const req: MentorRequest = {
      id: `m-${Date.now().toString(36)}`,
      createdAt: new Date().toISOString(),
      name: name.trim(),
      role,
      topic: topic.trim(),
      goal: goal.trim(),
      format,
      duration,
      suggestedMentorIds: result.matches.map((m) => m.expert.id),
    };
    addMentorRequest(req);
    setCreated(req);
  }

  return (
    <div className="page narrow">
      <a className="back-link" href={href('/topluluk')}>
        <Icon name="arrowLeft" size={14} /> Topluluk
      </a>
      <h1>Mentor eşleştirme formu</h1>
      <p className="lead">Talebin bu cihazda saklanır. Çevrimdışı çalıştığımız için gönderim yok: talebi kopyalayıp ya da dosya olarak indirip AI Community ekibine iletebilirsin.</p>

      {!created ? (
        <form className="card form" onSubmit={submit}>
          <label className="field">
            <span>Adın</span>
            <input required value={name} onChange={(e) => setName(e.target.value)} maxLength={60} />
          </label>
          <label className="field">
            <span>Rolün (ya da geçmek istediğin rol)</span>
            <select value={role} onChange={(e) => setRole(e.target.value as RoleId)}>
              {ROLES.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Hangi konuda mentor arıyorsun?</span>
            <input required value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="ör. Test otomasyonu ve Playwright" maxLength={120} />
          </label>
          <label className="field">
            <span>Hedefin ne? Mentorluk sonunda ne değişmiş olsun?</span>
            <textarea required rows={3} value={goal} onChange={(e) => setGoal(e.target.value)} placeholder="ör. Üç ay içinde projemdeki regresyon testlerini otomasyona taşımak" maxLength={500} />
          </label>
          <div className="field-row">
            <label className="field">
              <span>Format</span>
              <select value={format} onChange={(e) => setFormat(e.target.value)}>
                {MENTOR_FORMATS.map((f) => (
                  <option key={f}>{f}</option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>Süre</span>
              <select value={duration} onChange={(e) => setDuration(e.target.value)}>
                {MENTOR_DURATIONS.map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </label>
          </div>
          <button type="submit" className="btn btn-primary">
            Mentor adaylarını göster <Icon name="arrowRight" size={14} />
          </button>
        </form>
      ) : (
        <section className="card">
          <h2 className="h-section">
            <Icon name="check" size={18} /> Talebin kaydedildi
          </h2>
          {created.suggestedMentorIds.length > 0 ? (
            <>
              <p className="muted">Hedefine göre önerilen mentor adayları:</p>
              <div className="expert-list">
                {created.suggestedMentorIds.map((id) => (
                  <ExpertCard key={id} expert={EXPERT_BY_ID[id]} compact />
                ))}
              </div>
            </>
          ) : (
            <p className="muted">Konuna uyan mentor adayı bulamadım. Talebini topluluk ekibine iletirsen manuel eşleştirme yapılır.</p>
          )}
          <div className="actions-row">
            <CopyButton text={requestText(created)} label="Talebi kopyala" />
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => downloadFile(`mentor-talebi-${created.id}.json`, JSON.stringify(created, null, 2))}>
              <Icon name="download" size={14} /> JSON indir
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setCreated(null)}>
              Yeni talep
            </button>
          </div>
        </section>
      )}

      {mentorRequests.length > 0 && (
        <section>
          <SectionTitle>Kayıtlı taleplerin</SectionTitle>
          <ul className="request-list">
            {mentorRequests.map((r) => (
              <li key={r.id} className="card">
                <div>
                  <strong>{r.topic}</strong>
                  <div className="muted small">
                    {new Date(r.createdAt).toLocaleDateString('tr-TR')} · {r.format} · {r.duration}
                  </div>
                  <div className="chips">
                    {r.suggestedMentorIds.map((id) => (
                      <Chip key={id}>{EXPERT_BY_ID[id]?.name ?? id}</Chip>
                    ))}
                  </div>
                </div>
                <div className="actions-row">
                  <CopyButton text={requestText(r)} />
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => removeMentorRequest(r.id)} aria-label="Talebi sil">
                    <Icon name="trash" size={14} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
