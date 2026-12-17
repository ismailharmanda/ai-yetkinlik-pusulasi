import { ArrowRight, Check, Download, FileUp, LogIn, Plus, Send } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { PageHead } from '../components/PageHead';
import { CopyButton, downloadFile } from '../components/parts';
import { kindColor, WorkshopCard } from '../components/WorkshopCard';
import { ROLES } from '../data/roles';
import { href } from '../lib/router';
import { removeWorkshopItem, saveWorkshopItem, useAppState } from '../lib/store';
import { KINDS, messageFor } from '../lib/workshop';
import { emptyDraft, keepDraft, readDraft, type Draft } from '../lib/workshopDraft';
import { hasCommand, hasFile, itemFile, problems, slug, type Kind, type WorkshopItem } from '../lib/workshopItem';
import { services } from '../services';
import { submitItem, useSession, useWorkshop } from '../services/live';
import { libraryTabs } from './Catalog';

/** Boş alanları atar; dosyada yalnızca dolu olanlar kalır. */
function finish(d: Draft, id: string): WorkshopItem {
  const t = (s?: string) => s?.trim() || undefined;
  const command = hasCommand(d.kind);
  return JSON.parse(
    JSON.stringify({
      id,
      kind: d.kind,
      title: d.title.trim(),
      does: d.does.trim(),
      roles: d.roles,
      body: command ? undefined : t(d.body),
      install: command ? t(d.install) : undefined,
      access: d.kind === 'prompt' ? undefined : t(d.access),
      tryWith: d.kind === 'prompt' ? undefined : t(d.tryWith),
      by: d.by.trim(),
      link: t(d.link),
      added: new Date().toISOString().slice(0, 10),
    }),
  ) as WorkshopItem;
}

const FILE_HINT: Record<'skill' | 'agent', string> = {
  skill: '---\nname: toplanti-ozeti\ndescription: Ne yapar, ne zaman kullanılır?\n---\n\nAdımlar…',
  agent: '---\nname: test-yazari\ndescription: Ne yapar, ne zaman çağrılır?\ntools: Read, Grep, Glob\n---\n\nSen…',
};

export function WorkshopAdd({ kind, edit }: { kind?: string; edit?: string }) {
  const { profile, workshop: mine } = useAppState();
  const { user } = useSession();
  const { items } = useWorkshop();
  const name = user?.name ?? (profile?.demo ? '' : (profile?.name ?? ''));
  const [d, setD] = useState<Draft>(() => {
    const old = mine.find((i) => i.id === edit);
    if (old) return { ...emptyDraft(), ...old };
    const kept = readDraft();
    const wanted = KINDS.find((k) => k.id === kind)?.id;
    return kept ? { ...kept, kind: wanted ?? kept.kind, by: kept.by || name } : emptyDraft(wanted, name);
  });
  const [ok, setOk] = useState(false);
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [made, setMade] = useState<WorkshopItem | null>(null);
  const online = !!services.workshop.submit;
  const set = (p: Partial<Draft>) => setD((old) => ({ ...old, ...p }));
  useEffect(() => {
    if (!edit && !made) keepDraft(d);
  }, [d, edit, made]);
  // Oturum sonradan açılırsa ad kendiliğinden dolar
  useEffect(() => {
    if (name) setD((old) => (old.by ? old : { ...old, by: name }));
  }, [name]);

  const base = slug(d.title);
  const taken = (id: string) => id !== edit && items.some((i) => i.id === id);
  let id = base;
  for (let n = 2; id && taken(id); n++) id = `${base}-${n}`;
  const item = finish(d, id);
  const missing = [...problems(item), ...(ok ? [] : ['Müşteri bilgisi içermediğini onayla.'])];

  async function submit(e: FormEvent) {
    e.preventDefault();
    setTried(true);
    setError('');
    if (missing.length) return;
    try {
      setBusy(true);
      const saved = online ? await submitItem(item) : item;
      if (!online) saveWorkshopItem(item);
      if (edit && (online || edit !== item.id)) removeWorkshopItem(edit);
      keepDraft(null);
      setMade(saved);
      window.scrollTo({ top: 0 });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gönderilemedi.');
    } finally {
      setBusy(false);
    }
  }

  async function readFile(f?: File) {
    if (!f) return;
    const text = (await f.text()).replace(/\r\n/g, '\n');
    const field = (k: string) => new RegExp(`^${k}:\\s*(.+)$`, 'm').exec(text.split('\n---')[0])?.[1].replace(/^["']|["']$/g, '').trim() ?? '';
    set({ body: text, title: d.title || field('name').replace(/-/g, ' '), does: d.does || field('description').split(/(?<=\.)\s/)[0].slice(0, 140) });
  }

  if (made) {
    return (
      <>
        <PageHead title={online ? 'Onaya gitti' : 'Hazır. Şimdi ekibe gönder.'} text={online ? 'Onaylanınca herkes görür.' : 'Onaylanınca herkes görür. O zamana kadar yalnızca sende durur.'} tabs={libraryTabs('atolye')} />
        <div className="wrap band item">
          <div className="stack">
            {!online && (
              <ol className="steps3">
                <li>
                  <strong>Dosyayı indir</strong>
                  <button type="button" className="b main" onClick={() => downloadFile(`${made.id}.json`, itemFile(made))}>
                    <Download size={18} aria-hidden /> {made.id}.json
                  </button>
                </li>
                <li>
                  <strong>Bu mesajla birlikte Teams’ten gönder</strong>
                  <p className="say pre">{messageFor(made)}</p>
                  <CopyButton text={messageFor(made)} label="Mesajı kopyala" />
                </li>
              </ol>
            )}
            <div className="row">
              <a className="b" href={href(`/atolye/${made.id}`)}>
                Öğeyi gör <ArrowRight size={17} aria-hidden />
              </a>
              <button
                type="button"
                className="b"
                onClick={() => {
                  setD(emptyDraft(made.kind, made.by));
                  setOk(false);
                  setTried(false);
                  setMade(null);
                }}
              >
                <Plus size={18} aria-hidden /> Bir tane daha ekle
              </button>
            </div>
          </div>
          <WorkshopCard item={{ ...made, mine: true }} still />
        </div>
      </>
    );
  }

  return (
    <>
      <PageHead title={edit ? 'Düzenle' : 'Seninkini ekle'} text="İşine yarayanı paylaş, ekip de kullansın." tabs={libraryTabs('atolye')} />
      <form className="wrap band item add" onSubmit={submit} noValidate>
        <div className="stack">
          <fieldset className="shelf kinds">
            <legend>Ne ekliyorsun?</legend>
            {KINDS.map((k) => (
              <button type="button" key={k.id} style={kindColor(k.color)} aria-pressed={d.kind === k.id} onClick={() => set({ kind: k.id as Kind })}>
                <k.icon size={24} aria-hidden />
                <strong>{k.name}</strong>
              </button>
            ))}
          </fieldset>

          {d.kind === 'prompt' && (
            <label className="field">
              Prompt
              <textarea id="a-metin" rows={7} value={d.body} onChange={(e) => set({ body: e.target.value })} placeholder="[Konu] hakkında [kime] bir e-posta yaz…" />
              <small className="soft">Her seferinde değişecek yeri köşeli parantez içine yaz: [müşteri türü]</small>
            </label>
          )}
          {hasFile(d.kind) && (
            <div className="field">
              <label htmlFor="a-dosya">{d.kind === 'skill' ? 'SKILL.md' : 'Agent dosyası'}</label>
              <textarea id="a-dosya" className="mono" rows={10} spellCheck={false} value={d.body} onChange={(e) => set({ body: e.target.value })} placeholder={FILE_HINT[d.kind as 'skill' | 'agent']} />
              <label className="b upload">
                <FileUp size={18} aria-hidden /> Dosyadan al
                <input type="file" accept=".md,text/markdown,text/plain" onChange={(e) => (readFile(e.target.files?.[0]), (e.target.value = ''))} />
              </label>
            </div>
          )}
          {hasCommand(d.kind) && (
            <>
              <label className="field">
                Kurulum komutu
                <input id="a-komut" className="mono" spellCheck={false} autoCapitalize="off" value={d.install} onChange={(e) => set({ install: e.target.value })} placeholder={d.kind === 'mcp' ? 'claude mcp add …' : '/plugin install …'} />
              </label>
              <label className="field">
                Kaynağı
                <input id="a-kaynak" type="url" value={d.link} onChange={(e) => set({ link: e.target.value })} placeholder="https://…" />
              </label>
            </>
          )}
          <label className="field">
            Adı
            <input id="a-ad" value={d.title} maxLength={60} onChange={(e) => set({ title: e.target.value })} placeholder={hasCommand(d.kind) ? 'Playwright' : 'Toplantıdan karar listesi'} />
          </label>
          <label className="field">
            Ne işe yarar?
            <input id="a-ise" value={d.does} maxLength={140} onChange={(e) => set({ does: e.target.value })} placeholder="Tek cümle: kime, ne kazandırır?" />
          </label>
          {d.kind !== 'prompt' && (
            <div className="two">
              <label className="field">
                Neye erişir, neyi değiştirir?
                <input id="a-erisim" value={d.access} onChange={(e) => set({ access: e.target.value })} placeholder="Proje dosyalarını okur, değiştirmez" />
              </label>
              <label className="field">
                Denemek için ne yazılır?
                <input id="a-dene" value={d.tryWith} onChange={(e) => set({ tryWith: e.target.value })} placeholder="İsteğe bağlı" />
              </label>
            </div>
          )}
          <fieldset className="choice">
            <legend>Kime yarar?</legend>
            <button type="button" className={`tag ${d.roles.length === 0 ? 'on' : ''}`} aria-pressed={d.roles.length === 0} onClick={() => set({ roles: [] })}>
              Herkes
            </button>
            {ROLES.map((r) => {
              const on = d.roles.includes(r.id);
              return (
                <button type="button" key={r.id} className={`tag ${on ? 'on' : ''}`} aria-pressed={on} onClick={() => set({ roles: on ? d.roles.filter((x) => x !== r.id) : [...d.roles, r.id] })}>
                  {r.short}
                </button>
              );
            })}
          </fieldset>
          {!user && (
            <label className="field">
              Adın
              <input id="a-kim" value={d.by} maxLength={60} autoComplete="name" onChange={(e) => set({ by: e.target.value })} />
            </label>
          )}
          <label className="agree">
            <input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} />
            <span>Müşteri bilgisi, parola ya da kişisel veri yok. Paylaşma iznim var.</span>
          </label>
          {tried && missing.length > 0 && (
            <ul className="missing" role="alert">
              {missing.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          )}
          {error && (
            <p className="risk" role="alert">
              {error} Yazdıkların duruyor.
            </p>
          )}
          <SubmitButton online={online} busy={busy} />
        </div>
        <aside className="preview">
          <h2>Böyle görünecek</h2>
          <WorkshopCard item={{ ...d, id: id || 'onizleme', added: '' }} still />
        </aside>
      </form>
    </>
  );
}

function SubmitButton({ online, busy }: { online: boolean; busy: boolean }) {
  const { user, signInUrl } = useSession();
  if (online && !user && signInUrl) {
    return (
      <a className="b main big" href={signInUrl}>
        <LogIn size={19} aria-hidden /> Eklemek için giriş yap
      </a>
    );
  }
  return (
    <button type="submit" className="b main big" disabled={busy}>
      {online ? <Send size={19} aria-hidden /> : <Check size={20} aria-hidden />} {busy ? 'Gönderiliyor' : online ? 'Onaya gönder' : 'Hazırla'}
    </button>
  );
}
