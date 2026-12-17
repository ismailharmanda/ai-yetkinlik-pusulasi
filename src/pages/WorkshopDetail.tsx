import { ArrowLeft, ArrowRight, BadgeCheck, Download, ExternalLink, Hourglass, KeyRound, Pencil, ShieldAlert, Trash2, UserRound, UsersRound } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { FillPrompt } from '../components/FillPrompt';
import { Contours, PageHead } from '../components/PageHead';
import { CopyButton, downloadFile } from '../components/parts';
import { Signpost } from '../components/Signpost';
import { rolesText, WorkshopCard } from '../components/WorkshopCard';
import { shortTitle } from '../data/visuals';
import { href, navigate } from '../lib/router';
import { removeWorkshopItem } from '../lib/store';
import { browse, KIND, messageFor, type Shown } from '../lib/workshop';
import { filePath, hasFile, itemFile } from '../lib/workshopItem';
import { approveItem, isRemote, reloadWorkshop, takeDownItem, useSession, useWorkshop } from '../services/live';

const back = () => (history.length > 1 ? history.back() : navigate(href('/atolye')));

export function WorkshopDetail({ id }: { id: string }) {
  const { items, stale } = useWorkshop();
  const i = items.find((x) => x.id === id);
  // Bağlantı az önce eklenen bir öğeye ait olabilir: yok demeden önce sunucuya sor
  const [looked, setLooked] = useState(!isRemote || !!i);
  useEffect(() => {
    if (!looked) void reloadWorkshop().finally(() => setLooked(true));
  }, [looked]);
  if (!i) {
    if (!looked) return <PageHead title="Aranıyor…" />;
    return stale ? <PageHead title="Bu öğeye şu an ulaşılamıyor" text="Bağlantın gelince tekrar dene." /> : <Signpost title="Bu öğe atölyede yok" text="Kaldırılmış ya da adı değişmiş olabilir." />;
  }
  const K = KIND[i.kind];
  const similar = browse(items, { kind: i.kind, prefer: i.roles[0] }).filter((x) => x.id !== i.id && !x.mine).slice(0, 3);
  return (
    <>
      <header className="head item-head" style={{ background: K.color }}>
        <Contours />
        <div className="wrap">
          <div>
            <a className="item-kind" href={href('/atolye', { tur: i.kind })}>
              <K.icon size={20} aria-hidden /> {K.name}
            </a>
            <h1>{i.title}</h1>
            <p>{i.does}</p>
          </div>
          <button type="button" className="b ghost" onClick={back}>
            <ArrowLeft size={18} aria-hidden /> Geri
          </button>
        </div>
      </header>
      {i.mine && <Waiting item={i} />}
      {!i.mine && !i.module && isRemote && <Approval item={i} />}
      <div className="wrap band item">
        <div className="stack">
          {i.kind === 'prompt' ? <FillPrompt text={i.body ?? ''} /> : <Steps item={i} />}
          {i.tip && <p className="soft">{i.tip}</p>}
          {i.module && (
            <a className="b from" href={href(`/modul/${i.module.id}`)}>
              Dersi: {shortTitle(i.module)} <ArrowRight size={17} aria-hidden />
            </a>
          )}
          {hasFile(i.kind) && (
            <section className="file">
              <header>
                <h2>İçeriği</h2>
                <CopyButton text={i.body ?? ''} />
              </header>
              <pre tabIndex={0}>{i.body}</pre>
            </section>
          )}
        </div>
        <aside className="facts3">
          {i.kind !== 'prompt' &&
            (i.checkedBy ? (
              <p className="checked">
                <BadgeCheck size={24} aria-hidden /> {i.checkedBy} denedi, çalışıyor.
              </p>
            ) : (
              <p className="unchecked">
                <ShieldAlert size={24} aria-hidden /> Ekipten henüz kimse denemedi. Kurmadan önce {i.link ? 'kaynağına bak' : 'içeriğini oku'}.
              </p>
            ))}
          <dl>
            {i.access && (
              <div>
                <dt>
                  <KeyRound size={19} aria-hidden /> Neye erişir?
                </dt>
                <dd>{i.access}</dd>
              </div>
            )}
            <div>
              <dt>
                <UserRound size={19} aria-hidden /> Kimden?
              </dt>
              <dd>{i.by}</dd>
            </div>
            <div>
              <dt>
                <UsersRound size={19} aria-hidden /> Kime yarar?
              </dt>
              <dd>{rolesText(i.roles, 9)}</dd>
            </div>
          </dl>
          {i.link && (
            <a className="b" href={i.link} target="_blank" rel="noreferrer">
              Kaynağı <ExternalLink size={17} aria-hidden />
            </a>
          )}
          {!i.mine && location.protocol.startsWith('http') && <CopyButton text={location.href} label="Bağlantıyı kopyala" />}
        </aside>
      </div>
      {similar.length > 0 && (
        <section className="wrap stack similar">
          <h2>Benzerleri</h2>
          <div className="wcards">
            {similar.map((x) => (
              <WorkshopCard key={x.id} item={x} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

/** Kurulum: en fazla üç adım, her adımda tek iş. */
function Steps({ item: i }: { item: Shown }) {
  const path = filePath(i);
  const signIn = i.kind === 'mcp' && /--transport http/.test(i.install ?? '');
  const steps: [string, ReactNode][] = hasFile(i.kind)
    ? [
        [
          'Dosyayı indir',
          <button type="button" className="b main" onClick={() => downloadFile(path.split('/').pop()!, i.body ?? '', 'text/markdown')}>
            <Download size={18} aria-hidden /> {path.split('/').pop()}
          </button>,
        ],
        ['Projende şuraya koy', <Command text={path} />],
      ]
    : [[i.kind === 'mcp' ? 'Terminalde çalıştır' : 'Claude Code içine yaz', <Command text={i.install ?? ''} />], ...(signIn ? [['Claude Code’da /mcp yaz, hesabınla giriş yap', null] as [string, ReactNode]] : [])];
  if (i.tryWith) steps.push([i.kind === 'plugin' ? 'Kullan' : 'Sonra şöyle iste', <p className="say">{i.tryWith}</p>]);
  return (
    <>
      <h2>Kur ve kullan</h2>
      <ol className="steps3">
        {steps.map(([t, body]) => (
          <li key={t}>
            <strong>{t}</strong>
            {body}
          </li>
        ))}
      </ol>
      <p className="soft small">Claude Code içindir.{hasFile(i.kind) && ` Her projede kullanmak istersen ~/${path} yoluna koy.`}</p>
    </>
  );
}

function Command({ text }: { text: string }) {
  return (
    <div className="command">
      <code tabIndex={0}>{text}</code>
      <CopyButton text={text} kind="mini" />
    </div>
  );
}

/** Bu cihazda bekleyen öğe: henüz kimse görmüyor. */
function Waiting({ item: i }: { item: Shown }) {
  const [sure, setSure] = useState(false);
  const { mine: _, ...plain } = i;
  return (
    <div className="state-bar">
      <div className="wrap">
        <p>
          <Hourglass size={20} aria-hidden /> Bunu şimdilik yalnızca sen görüyorsun. Dosyayı ekibe gönder, onaylanınca herkes görür.
        </p>
        <div className="row">
          <button type="button" className="b main" onClick={() => downloadFile(`${i.id}.json`, itemFile(plain))}>
            <Download size={18} aria-hidden /> Dosyayı indir
          </button>
          <CopyButton text={messageFor(i)} label="Mesajı kopyala" />
          <a className="b" href={href('/atolye/ekle', { duzenle: i.id })}>
            <Pencil size={17} aria-hidden /> Düzenle
          </a>
          <button
            type="button"
            className="b"
            onClick={() => {
              if (!sure) return setSure(true);
              removeWorkshopItem(i.id);
              navigate(href('/atolye'), { replace: true });
            }}
          >
            <Trash2 size={17} aria-hidden /> {sure ? 'Silmek için tekrar dokun' : 'Sil'}
          </button>
        </div>
      </div>
    </div>
  );
}

/** Sunuculu sürüm: ekleyen bekler, onaylayan karar verir. */
function Approval({ item: i }: { item: Shown }) {
  const { user } = useSession();
  const [msg, setMsg] = useState('');
  const [sure, setSure] = useState(false);
  const boss = !!user?.canApprove;
  const run = (job: Promise<void>) => job.catch((e: Error) => setMsg(e.message));
  if (!i.pending && !boss) return null;
  return (
    <div className="state-bar">
      <div className="wrap">
        <p role="status">
          <Hourglass size={20} aria-hidden /> {msg || (!i.pending ? 'Yayında.' : boss ? 'Onayını bekliyor. İçeriğini oku, dene, sonra yayınla.' : 'Onay bekliyor. Onaylanınca herkes görür.')}
        </p>
        <div className="row">
          {boss && (i.pending || !i.checkedBy) && (
            <button type="button" className="b main" onClick={() => run(approveItem(i.id))}>
              <BadgeCheck size={19} aria-hidden /> {i.pending ? 'Denedim, yayınla' : 'Denedim, çalışıyor'}
            </button>
          )}
          <button
            type="button"
            className="b"
            onClick={() => {
              if (!sure) return setSure(true);
              void run(takeDownItem(i.id).then(() => navigate(href('/atolye'), { replace: true })));
            }}
          >
            <Trash2 size={17} aria-hidden /> {sure ? 'Kaldırmak için tekrar dokun' : i.pending && !boss ? 'Geri çek' : 'Kaldır'}
          </button>
        </div>
      </div>
    </div>
  );
}
