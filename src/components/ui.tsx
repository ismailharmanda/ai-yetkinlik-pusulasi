import { useEffect, useState, type ReactNode } from 'react';
import { ROLE_BY_ID, LEVEL_LABEL } from '../data/roles';
import { TAG_BY_ID } from '../data/tags';
import type { Expert, Module } from '../data/types';
import type { ExpertMatch } from '../lib/matcher';
import { formatMinutes } from '../lib/route';
import { href } from '../lib/router';
import { toggleCompleted, type QuizResult } from '../lib/store';
import { Icon } from './Icon';

export function Chip({ children, tone = 'neutral', title }: { children: ReactNode; tone?: 'neutral' | 'accent' | 'primary' | 'success' | 'warn'; title?: string }) {
  return (
    <span className={`chip chip-${tone}`} title={title}>
      {children}
    </span>
  );
}

export function LevelChip({ level }: { level: 1 | 2 | 3 }) {
  return (
    <span className={`level level-${level}`} title={`Seviye: ${LEVEL_LABEL[level]}`}>
      <span className="level-dots" aria-hidden="true">
        {[1, 2, 3].map((i) => (
          <i key={i} className={i <= level ? 'on' : ''} />
        ))}
      </span>
      {LEVEL_LABEL[level]}
    </span>
  );
}

export function ProgressBar({ value, label }: { value: number; label?: string }) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={label ?? 'İlerleme'}>
      <div className="progress-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}

export function SectionTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="section-title">
      <h2>{children}</h2>
      {action}
    </div>
  );
}

export function ModuleCard({ module, done, note, goalMatch, required, quiz, known }: { module: Module; done?: boolean; note?: string; goalMatch?: boolean; required?: boolean; quiz?: QuizResult; known?: boolean }) {
  return (
    <div className={`module-card ${done ? 'is-done' : ''}`}>
      <button
        type="button"
        className={`check ${done ? 'on' : ''}`}
        onClick={() => toggleCompleted(module.id)}
        aria-pressed={!!done}
        aria-label={done ? `${module.title}: tamamlandı, geri al` : `${module.title}: tamamlandı olarak işaretle`}
        title={done ? 'Tamamlandı — geri almak için tıkla' : 'Tamamlandı olarak işaretle'}
      >
        {done && <Icon name="check" size={14} />}
      </button>
      <a className="module-card-body" href={href(`/modul/${module.id}`)}>
        <div className="module-meta">
          <LevelChip level={module.level} />
          <span className="meta-item">
            <Icon name="clock" size={14} /> {formatMinutes(module.durationMin)}
          </span>
          {module.track !== 'core' && <span className="meta-item muted">{ROLE_BY_ID[module.track]?.short}</span>}
          {required === false && <Chip>{known ? 'Biliyorsun' : 'Opsiyonel'}</Chip>}
          {goalMatch && <Chip tone="accent">Hedefinle uyumlu</Chip>}
          {quiz && (
            <Chip tone={quiz.score >= 2 ? 'success' : 'warn'} title="En iyi test sonucun">
              Test {quiz.score}/{quiz.total}
            </Chip>
          )}
        </div>
        <h3>{module.title}</h3>
        <p>{module.summary}</p>
        {note && <p className="module-note">{note}</p>}
      </a>
    </div>
  );
}

const AVATAR_TONES = ['#2F5D8A', '#7A5C2E', '#3E7A5E', '#7B4B6E', '#4E5D99', '#8A4B3C', '#2E6F73', '#6B6B2E'];

export function Avatar({ name, size = 44 }: { name: string; size?: number }) {
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toLocaleUpperCase('tr');
  const tone = AVATAR_TONES[[...name].reduce((s, c) => s + c.charCodeAt(0), 0) % AVATAR_TONES.length];
  return (
    <span className="avatar" style={{ width: size, height: size, background: tone, fontSize: size * 0.38 }} aria-hidden="true">
      {initials}
    </span>
  );
}

export function SyntheticBadge() {
  return (
    <Chip tone="warn" title="MVP kapsamında uzmanlar kurgusaldır; gerçek çalışan dizini kapsam dışı.">
      Sentetik
    </Chip>
  );
}

export function ExpertCard({ expert, match, compact, query }: { expert: Expert; match?: ExpertMatch; compact?: boolean; query?: string }) {
  const [drafting, setDrafting] = useState(false);
  return (
    <article className={`expert-card ${compact ? 'compact' : ''}`}>
      <header>
        <Avatar name={expert.name} size={compact ? 38 : 48} />
        <div className="expert-head">
          <a href={href(`/uzman/${expert.id}`)} className="expert-name">
            {expert.name}
          </a>
          <div className="muted small">{expert.title}</div>
          {!compact && (
            <div className="muted small">
              {expert.unit} · {expert.location}
            </div>
          )}
        </div>
        {match && (
          <div className="confidence" title="Sorunla eşleşme oranı">
            <strong>%{match.confidence}</strong>
            <span>eşleşme</span>
          </div>
        )}
      </header>
      {match && match.reasons.length > 0 && (
        <ul className="reasons">
          {match.reasons.map((r) => (
            <li key={r}>
              <Icon name="check" size={13} /> {r}
            </li>
          ))}
        </ul>
      )}
      {!compact && (
        <>
          <div className="chips">
            {expert.skills
              .slice()
              .sort((a, b) => b.level - a.level)
              .map((s) => (
                <Chip key={s.tag} tone={match?.matchedTags.includes(s.tag) ? 'primary' : 'neutral'}>
                  {TAG_BY_ID[s.tag]?.label ?? s.tag}
                </Chip>
              ))}
          </div>
          <div className="ask-me">
            <span className="label">Bana sorabilirsin</span>
            <ul>
              {expert.askMe.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </>
      )}
      <footer>
        <span className="meta-item">
          <Icon name="calendar" size={14} /> {expert.availability}
        </span>
        <span className="meta-item">
          <Icon name="chat" size={14} /> {expert.channel}
        </span>
        <span className="footer-badges">
          {expert.mentoring && <Chip tone="success">Mentorluk veriyor</Chip>}
          <SyntheticBadge />
        </span>
      </footer>
      {!compact && (
        <div className="draft">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setDrafting(!drafting)} aria-expanded={drafting}>
            <Icon name="send" size={14} /> {drafting ? 'Taslağı kapat' : 'Soru taslağı hazırla'}
          </button>
          {drafting && <AskDraft expert={expert} match={match} query={query} />}
        </div>
      )}
    </article>
  );
}

/** Uzmana gönderilecek, bağlamı olan kısa bir mesaj taslağı. İyi soru = hızlı cevap. */
function AskDraft({ expert, match, query }: { expert: Expert; match?: ExpertMatch; query?: string }) {
  const first = expert.name.split(' ')[0];
  const topic = match?.matchedTags[0] ? TAG_BY_ID[match.matchedTags[0]]?.label : TAG_BY_ID[expert.skills[0].tag]?.label;
  const initial = [
    `Merhaba ${first},`,
    '',
    `AI Yetkinlik Pusulası “${topic}” konusunda seni önerdi.${query ? ` Sorum şu: ${query}` : ''}`,
    '',
    'Bağlam: [hangi proje/iş, ne yapmaya çalışıyorsun]',
    'Denediğim: [ne denedin, hangi araç/prompt]',
    'Takıldığım nokta: [beklediğin ve gördüğün]',
    '',
    `Uygunsan ofis saatinde (${expert.availability}) 15 dakika konuşabilir miyiz?`,
    'Teşekkürler!',
  ].join('\n');
  const [text, setText] = useState(initial);
  return (
    <div className="draft-box">
      <p className="muted small">Köşeli parantezleri doldur; müşteri adı ve kişisel veri ekleme. Mesajı Teams’e yapıştırabilirsin.</p>
      <textarea rows={9} value={text} onChange={(e) => setText(e.target.value)} aria-label={`${expert.name} için soru taslağı`} />
      <div className="actions-row">
        <CopyButton text={text} label="Taslağı kopyala" />
      </div>
    </div>
  );
}

export function CopyButton({ text, label = 'Kopyala' }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(t);
  }, [copied]);
  return (
    <button
      type="button"
      className="btn btn-ghost btn-sm"
      onClick={async () => {
        setCopied(await copyText(text));
      }}
    >
      <Icon name={copied ? 'check' : 'copy'} size={14} /> {copied ? 'Kopyalandı' : label}
    </button>
  );
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }
}

export function downloadFile(filename: string, content: string, type = 'application/json') {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function Empty({ icon = 'compass', title, children }: { icon?: Parameters<typeof Icon>[0]['name']; title: string; children?: ReactNode }) {
  return (
    <div className="empty">
      <Icon name={icon} size={28} />
      <h3>{title}</h3>
      {children}
    </div>
  );
}
