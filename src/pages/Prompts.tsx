import { useMemo, useState } from 'react';
import { Icon } from '../components/Icon';
import { LibraryTabs } from '../components/LibraryTabs';
import { Chip, CopyButton, Empty } from '../components/ui';
import { MODULES } from '../data/modules';
import { ROLES, ROLE_BY_ID } from '../data/roles';
import type { TrackId } from '../data/types';
import { href } from '../lib/router';
import { removeSavedPrompt, savePrompt, useAppState } from '../lib/store';
import { contentTokens } from '../lib/text';

interface Entry {
  key: string;
  title: string;
  prompt: string;
  tip?: string;
  moduleId: string;
  moduleTitle: string;
  track: TrackId;
}

const ENTRIES: Entry[] = MODULES.flatMap((m) =>
  m.prompts.map((p, i) => ({ key: `${m.id}-${i}`, title: p.title, prompt: p.prompt, tip: p.tip, moduleId: m.id, moduleTitle: m.title, track: m.track })),
);

const TRACKS: { id: TrackId | 'all' | 'saved'; label: string }[] = [
  { id: 'all', label: 'Tümü' },
  { id: 'saved', label: 'Kaydettiklerim' },
  { id: 'core', label: 'Ortak' },
  ...ROLES.map((r) => ({ id: r.id as TrackId, label: r.short })),
];

export function Prompts() {
  const { profile, savedPrompts } = useAppState();
  const [track, setTrack] = useState<TrackId | 'all' | 'saved'>('all');
  const [q, setQ] = useState('');

  const list = useMemo(() => {
    const words = contentTokens(q);
    return ENTRIES.filter((e) => track === 'all' || e.track === track)
      .filter((e) => {
        if (words.length === 0) return true;
        const hay = contentTokens(`${e.title} ${e.prompt} ${e.moduleTitle}`);
        return words.every((w) => hay.some((h) => h.startsWith(w) || (w.length >= 5 && h.startsWith(w.slice(0, -1)))));
      })
      .sort((a, b) => Number(b.track === profile?.role) - Number(a.track === profile?.role));
  }, [q, track, profile?.role]);

  return (
    <div className="page">
      <LibraryTabs active="prompt" />
      <h1>Prompt kütüphanesi</h1>
      <p className="lead">Modüllerdeki {ENTRIES.length} örnek prompt tek yerde. Köşeli parantezleri kendi işine göre doldur; müşteri verisini yalnızca onaylı araçlara ver.</p>

      <PromptBuilder />

      <div className="search-row catalog-search">
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Prompt’larda ara: ör. kabul kriteri, log, e-posta" aria-label="Prompt’larda ara" />
      </div>
      <div className="track-tabs" role="tablist" aria-label="Role göre filtrele">
        {TRACKS.map((t) => (
          <button type="button" role="tab" key={t.id} aria-selected={track === t.id} className={track === t.id ? 'active' : ''} onClick={() => setTrack(t.id)}>
            {t.label}
            {t.id === 'saved' && savedPrompts.length > 0 && <span className="tab-count">{savedPrompts.length}</span>}
          </button>
        ))}
      </div>

      {track === 'saved' ? (
        savedPrompts.length === 0 ? (
          <Empty icon="bulb" title="Henüz kaydettiğin şablon yok">
            <p className="muted">Yukarıdaki prompt oluşturucuyla kendi şablonunu hazırlayıp kaydedebilirsin.</p>
          </Empty>
        ) : (
          <div className="prompt-grid">
            {savedPrompts.map((p) => (
              <div key={p.id} className="prompt-block">
                <div className="prompt-head">
                  <strong>{p.title}</strong>
                  <span className="actions-row">
                    <CopyButton text={p.text} />
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => removeSavedPrompt(p.id)} aria-label={`${p.title} şablonunu sil`}>
                      <Icon name="trash" size={14} />
                    </button>
                  </span>
                </div>
                <pre>{p.text}</pre>
              </div>
            ))}
          </div>
        )
      ) : list.length === 0 ? (
        <Empty icon="search" title="Sonuç yok" />
      ) : (
        <div className="prompt-grid">
          {list.map((e) => (
            <div key={e.key} className="prompt-block">
              <div className="prompt-head">
                <span>
                  <strong>{e.title}</strong>
                  <span className="prompt-source">
                    <Chip>{e.track === 'core' ? 'Ortak' : ROLE_BY_ID[e.track].short}</Chip>
                    <a href={href(`/modul/${e.moduleId}`)} className="small muted">
                      {e.moduleTitle}
                    </a>
                  </span>
                </span>
                <CopyButton text={e.prompt} />
              </div>
              <pre>{e.prompt}</pre>
              {e.tip && (
                <p className="muted small">
                  <Icon name="bulb" size={13} /> {e.tip}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const FORMATS = ['Madde madde', 'Tablo', 'Kısa paragraf', 'Adım adım', 'JSON', 'E-posta'];

function PromptBuilder() {
  const [open, setOpen] = useState(true);
  const [role, setRole] = useState('');
  const [context, setContext] = useState('');
  const [task, setTask] = useState('');
  const [format, setFormat] = useState('Madde madde');
  const [limit, setLimit] = useState('');
  const [example, setExample] = useState('');
  const [askFirst, setAskFirst] = useState(true);
  const [noInvent, setNoInvent] = useState(true);
  const [title, setTitle] = useState('');
  const [savedMsg, setSavedMsg] = useState(false);

  const text = [
    role && `Rol: Sen ${role} olarak davranıyorsun.`,
    context && `Bağlam: ${context}`,
    task && `Görev: ${task}`,
    `Format: ${format}${limit ? `, en fazla ${limit}` : ''}.`,
    example && `Örnek çıktı:\n${example}`,
    noInvent && 'Verilen bilgide olmayan bir şeyi uydurma; emin olmadığın yerleri ayrıca belirt.',
    askFirst && 'Başlamadan önce eksik bilgi varsa bana en fazla 3 soru sor.',
  ]
    .filter(Boolean)
    .join('\n');

  const checks = [
    { ok: !!role.trim(), label: 'Rol' },
    { ok: context.trim().length >= 20, label: 'Yeterli bağlam' },
    { ok: /^\S+/.test(task.trim()) && task.trim().length >= 10, label: 'Net görev' },
    { ok: !!format, label: 'Format' },
    { ok: !!example.trim(), label: 'Örnek (opsiyonel)' },
  ];
  const risky = /\b\d{11}\b|@[a-z0-9-]+\.(com|net|org|tr)|\bTR\d{2}[0-9 ]{10,}|şifre|password|api[_ -]?key|token\s*[:=]/i.test(`${context} ${example} ${task}`);

  return (
    <section className={`card builder ${open ? '' : 'collapsed'}`}>
      <button type="button" className="builder-toggle" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span>
          <Icon name="sparkle" size={16} /> <strong>Prompt oluşturucu</strong>
          <span className="muted small"> · Rol + bağlam + görev + format</span>
        </span>
        <Icon name={open ? 'x' : 'arrowRight'} size={16} />
      </button>
      {open && (
        <div className="builder-body">
          <div className="builder-form">
            <label className="field">
              <span>Rol — model kimin gözünden baksın?</span>
              <input value={role} onChange={(e) => setRole(e.target.value)} placeholder="ör. kıdemli bir iş analisti" />
            </label>
            <label className="field">
              <span>Bağlam — arka plan, hedef kitle, kısıtlar</span>
              <textarea rows={3} value={context} onChange={(e) => setContext(e.target.value)} placeholder="ör. Kamu müşterisi için başvuru takip sistemi; okuyucu teknik olmayan bir yönetici." />
            </label>
            <label className="field">
              <span>Görev — tek ve net bir fiille</span>
              <input value={task} onChange={(e) => setTask(e.target.value)} placeholder="ör. Toplantı notlarından açık soruları listele" />
            </label>
            <div className="field-row">
              <label className="field">
                <span>Format</span>
                <select value={format} onChange={(e) => setFormat(e.target.value)}>
                  {FORMATS.map((f) => (
                    <option key={f}>{f}</option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>Sınır (opsiyonel)</span>
                <input value={limit} onChange={(e) => setLimit(e.target.value)} placeholder="ör. 5 madde / 120 kelime" />
              </label>
            </div>
            <label className="field">
              <span>Örnek çıktı (opsiyonel, few-shot)</span>
              <textarea rows={2} value={example} onChange={(e) => setExample(e.target.value)} placeholder="İstediğin kalıba bir örnek" />
            </label>
            <label className="toggle">
              <input type="checkbox" checked={noInvent} onChange={(e) => setNoInvent(e.target.checked)} /> <span>Uydurmasın, belirsizliği belirtsin</span>
            </label>
            <label className="toggle">
              <input type="checkbox" checked={askFirst} onChange={(e) => setAskFirst(e.target.checked)} /> <span>Önce eksik bilgiyi sorsun</span>
            </label>
          </div>
          <div className="builder-preview">
            <div className="builder-checks">
              {checks.map((c) => (
                <span key={c.label} className={`check-pill ${c.ok ? 'ok' : ''}`}>
                  <Icon name={c.ok ? 'check' : 'x'} size={12} /> {c.label}
                </span>
              ))}
            </div>
            {risky && (
              <div className="notice">
                <Icon name="alert" size={16} />
                <span>Metinde kişisel veri, e-posta, IBAN ya da gizli anahtar olabilecek bir şey görünüyor. Onaylı olmayan bir araca göndermeden önce maskele.</span>
              </div>
            )}
            <pre className="builder-output" aria-live="polite">
              {text || 'Alanları doldurdukça prompt’un burada oluşur.'}
            </pre>
            <div className="actions-row">
              <CopyButton text={text} label="Prompt’u kopyala" />
              <input className="builder-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Şablon adı" aria-label="Şablon adı" />
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                disabled={!task.trim()}
                onClick={() => {
                  savePrompt(title || task.slice(0, 48), text);
                  setSavedMsg(true);
                  setTimeout(() => setSavedMsg(false), 1800);
                }}
              >
                <Icon name="download" size={14} /> {savedMsg ? 'Kaydedildi' : 'Şablon olarak kaydet'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

