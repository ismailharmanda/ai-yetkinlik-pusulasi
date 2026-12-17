import { ArrowRight, BadgeCheck, Brain, CalendarDays, Check, Download, Flag, HandHeart, MessageCircleQuestion, PenLine, Rocket, Share2, ShieldCheck, Trash2, Users, VenetianMask, type LucideIcon } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Face } from '../components/Face';
import { PageHead } from '../components/PageHead';
import { CopyButton, downloadFile } from '../components/parts';
import { MENTOR_DURATIONS, MENTOR_FORMATS, STUDY_GROUP } from '../data/community';
import { ROLES, ROLE_BY_ID } from '../data/roles';
import type { RoleId } from '../data/types';
import { findExpertsSync } from '../lib/matcher';
import { href } from '../lib/router';
import { addMentorRequest, removeMentorRequest, useAppState, type MentorRequest } from '../lib/store';
import { askTabs } from './Experts';
import type { Expert } from '../data/types';
import { useExperts } from '../services/live';

const WEEK_ICON: LucideIcon[] = [Brain, PenLine, ShieldCheck, Users, Rocket, Flag];
const RULES: [LucideIcon, string][] = [
  [VenetianMask, 'Müşteri verisini paylaşma, maskele'],
  [MessageCircleQuestion, 'Ne denediğini yaz'],
  [Share2, 'İşe yarayan prompt’u paylaş'],
  [BadgeCheck, 'Doğruladın mı, söyle'],
];

export function Community() {
  return (
    <>
      <PageHead title="Çalışma grubu" text="6 hafta, haftada 1 saat, karma roller." tabs={askTabs('group')} />
      <section className="weeks-band">
        <div className="wrap band">
          <ol className="weeks2">
            {STUDY_GROUP.sessions.map((s, i) => {
              const Icon = WEEK_ICON[i];
              const body = (
                <>
                  <b>
                    <Icon size={34} strokeWidth={1.8} aria-hidden />
                  </b>
                  <small>{s.week}. hafta</small>
                  <strong>{s.title}</strong>
                  <span>{s.prep}</span>
                </>
              );
              return <li key={s.week}>{s.moduleIds[0] ? <a href={href(`/modul/${s.moduleIds[0]}`)}>{body}</a> : <div>{body}</div>}</li>;
            })}
          </ol>
          <p className="meta">
            <CalendarDays size={18} aria-hidden /> Tarihler AI Community kanalında duyurulur.
          </p>
        </div>
      </section>
      <section className="wrap band stack">
        <h2>Dört kural</h2>
        <ul className="rules">
          {RULES.map(([Icon, t]) => (
            <li key={t}>
              <Icon size={36} strokeWidth={1.7} aria-hidden />
              {t}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function asText(r: MentorRequest, experts: Expert[]): string {
  const people = experts.filter((e) => r.suggestedMentorIds.includes(e.id));
  return [
    'Mentor talebi',
    `Ad: ${r.name}`,
    `Rol: ${ROLE_BY_ID[r.role].title}`,
    `Konu: ${r.topic}`,
    `Hedef: ${r.goal}`,
    `${r.format}, ${r.duration}`,
    `Mentor adayı${people.some((e) => e.synthetic) ? ' (kurgusal)' : ''}: ${people.map((e) => e.name).join(', ') || 'yok'}`,
  ].join('\n');
}

export function MentorForm() {
  const { profile, mentorRequests } = useAppState();
  const experts = useExperts();
  const [name, setName] = useState(profile?.name ?? '');
  const [role, setRole] = useState<RoleId>(profile?.role ?? 'backend');
  const [topic, setTopic] = useState('');
  const [goal, setGoal] = useState('');
  const [format, setFormat] = useState(MENTOR_FORMATS[0]);
  const [duration, setDuration] = useState(MENTOR_DURATIONS[1]);
  const [made, setMade] = useState<MentorRequest | null>(null);
  const [chosen, setChosen] = useState<string[]>([]);
  const known = !!profile?.name;
  const [editMe, setEditMe] = useState(!known);

  // Yazdıkça adaylar belirir
  const people = topic.trim().length > 2 ? findExpertsSync(experts, `${topic} ${goal}`, { role, mentorsOnly: true, limit: 3 }).matches : [];

  const ids = people.map((m) => m.expert.id);
  const picked = chosen.filter((id) => ids.includes(id));
  const wanted = picked.length ? picked : ids;

  function submit(e: FormEvent) {
    e.preventDefault();
    const req: MentorRequest = {
      id: `m-${Date.now().toString(36)}`,
      createdAt: new Date().toISOString(),
      name: name.trim(),
      role,
      topic: topic.trim(),
      goal: goal.trim(),
      format,
      duration,
      suggestedMentorIds: wanted,
    };
    addMentorRequest(req);
    setMade(req);
    window.scrollTo({ top: 0 });
  }

  return (
    <>
      <PageHead title="Mentor iste" text="Konunu yaz, adaylar belirsin." tabs={askTabs('mentor')} />
      <div className="wrap band mentor">
        {made ? (
          <div className="stack">
            <h2>Talebin hazır</h2>
            <p>Kopyala, AI Community ekibine gönder.</p>
            <pre className="prompt-text panel">{asText(made, experts)}</pre>
            <div className="row">
              <CopyButton text={asText(made, experts)} kind="main" />
              <button type="button" className="b" onClick={() => downloadFile(`mentor-talebi-${made.id}.json`, JSON.stringify(made, null, 2))}>
                <Download size={18} aria-hidden /> Dosya
              </button>
              <button type="button" className="b" onClick={() => setMade(null)}>
                Yeni talep
              </button>
            </div>
          </div>
        ) : (
          <form className="stack" onSubmit={submit}>
            <label className="field">
              Hangi konuda?
              <input id="m-konu" required value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Test otomasyonu" maxLength={120} />
            </label>
            <label className="field">
              Sonunda ne değişsin?
              <textarea id="m-hedef" required rows={2} value={goal} onChange={(e) => setGoal(e.target.value)} placeholder="Regresyon testlerimiz kendi koşsun" maxLength={500} />
            </label>
            <fieldset className="choice">
              <legend>Nasıl?</legend>
              {MENTOR_FORMATS.map((f) => (
                <button type="button" key={f} className={`tag ${format === f ? 'on' : ''}`} aria-pressed={format === f} onClick={() => setFormat(f)}>
                  {f.replace(/\s*\(.*\)/, '')}
                </button>
              ))}
            </fieldset>
            <fieldset className="choice">
              <legend>Ne kadar?</legend>
              {MENTOR_DURATIONS.map((d) => (
                <button type="button" key={d} className={`tag ${duration === d ? 'on' : ''}`} aria-pressed={duration === d} onClick={() => setDuration(d)}>
                  {d}
                </button>
              ))}
            </fieldset>
            {!editMe ? (
              <p className="row me-line">
                <span>
                  <strong>{name}</strong>, {ROLE_BY_ID[role].title}
                </span>
                <button type="button" className="b mini" onClick={() => setEditMe(true)}>
                  Değiştir
                </button>
              </p>
            ) : (
            <div className="two">
              <label className="field">
                Adın
                <input id="m-ad" required value={name} onChange={(e) => setName(e.target.value)} maxLength={60} autoComplete="name" />
              </label>
              <label className="field">
                Rolün
                <select id="m-rol" value={role} onChange={(e) => setRole(e.target.value as RoleId)}>
                  {ROLES.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.title}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            )}
            <button type="submit" className="b main big">
              {picked.length === 1 ? `${people.find((m) => m.expert.id === picked[0])?.expert.name} için talep hazırla` : 'Talebi hazırla'} <ArrowRight size={19} aria-hidden />
            </button>
          </form>
        )}
        <aside className="candidates" aria-live="polite">
          {made
            ? experts.filter((e) => made.suggestedMentorIds.includes(e.id)).map((e) => (
                <a key={e.id} href={href(`/uzman/${e.id}`)}>
                  <Face id={e.id} name={e.name} size={92} />
                  <span>
                    <strong>{e.name}</strong>
                    <small>{e.title}</small>
                  </span>
                </a>
              ))
            : people.map(({ expert: e }) => {
                const on = picked.includes(e.id);
                return (
                  <button type="button" key={e.id} aria-pressed={on} onClick={() => setChosen(on ? picked.filter((x) => x !== e.id) : [...picked, e.id])}>
                    <Face id={e.id} name={e.name} size={84} />
                    <span>
                      <strong>{e.name}</strong>
                      <small>{e.title}</small>
                      <small>{e.availability}</small>
                    </span>
                    <i>{on && <Check size={18} strokeWidth={3.5} aria-hidden />}</i>
                  </button>
                );
              })}
          {!made && people.length > 0 && <small className="hint">{picked.length ? `${picked.length} kişi seçtin` : 'Dokunup seç. Seçmezsen üçü de önerilir.'}</small>}
          {!made && people.length === 0 && (
            <p>
              <HandHeart size={64} strokeWidth={1.4} aria-hidden />
              Mentor adayların burada görünecek
            </p>
          )}
        </aside>
      </div>
      {mentorRequests.length > 0 && !made && (
        <section className="wrap stack past-requests">
          <h2>Önceki taleplerin</h2>
          <ul>
            {mentorRequests.map((r) => (
              <li key={r.id}>
                <span>
                  <strong>{r.topic}</strong>
                  <small>{new Date(r.createdAt).toLocaleDateString('tr-TR')}</small>
                </span>
                <CopyButton text={asText(r, experts)} />
                <button type="button" className="b icon" aria-label={`${r.topic} talebini sil`} onClick={() => removeMentorRequest(r.id)}>
                  <Trash2 size={18} aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
