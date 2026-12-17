import { ArrowRight, Check, Dices, Flag, MessageCircleQuestion, RotateCcw, Scale } from 'lucide-react';
import { useState, type ReactNode } from 'react';

// Küçük etkileşimli deneyler: kavramı okumak yerine denersin.
// Değerler öğretim amaçlı örnektir; gerçek bir model çalıştırılmaz (ekranda da söylenir).

function Lab({ title, children, note }: { title: string; children: ReactNode; note?: string }) {
  return (
    <div className="lab">
      <h3>{title}</h3>
      {children}
      {note && <small>{note}</small>}
    </div>
  );
}

const WORDS: [string, number][] = [
  ['güzel', 4.1],
  ['sıcak', 3.5],
  ['soğuk', 2.9],
  ['garip', 1.6],
  ['mavi', 0.6],
];

/** Sıradaki kelimeyi tahmin + sıcaklık ayarı */
export function NextWordLab() {
  const [temp, setTemp] = useState(0.7);
  const [picked, setPicked] = useState<string[]>([]);
  const e = WORDS.map(([, s]) => Math.exp(s / Math.max(0.12, temp)));
  const sum = e.reduce((a, b) => a + b, 0);
  const p = e.map((x) => x / sum);

  function roll() {
    let r = Math.random();
    const i = p.findIndex((x) => (r -= x) <= 0);
    setPicked([WORDS[i < 0 ? 0 : i][0], ...picked].slice(0, 5));
  }

  return (
    <Lab title="Model ne seçer?" note="Örnek değerlerle canlandırma.">
      <p className="lab-say">
        Hava bugün çok <mark>{picked[0] ?? '…'}</mark>
      </p>
      <ul className="lab-bars">
        {WORDS.map(([w], i) => (
          <li key={w}>
            <span>{w}</span>
            <i style={{ width: `${Math.max(1, p[i] * 100)}%` }} />
            <b>%{Math.round(p[i] * 100)}</b>
          </li>
        ))}
      </ul>
      <label className="lab-range">
        <span>Tutarlı</span>
        <input id="lab-temp" type="range" min="0.1" max="3" step="0.1" value={temp} onChange={(ev) => setTemp(+ev.target.value)} aria-label="Temperature" />
        <span>Yaratıcı</span>
      </label>
      <div className="row">
        <button type="button" className="b dark" onClick={roll}>
          <Dices size={18} aria-hidden /> Kelime seç
        </button>
        {picked.length > 1 && <span className="lab-past">{picked.slice(1).join(', ')}</span>}
      </div>
    </Lab>
  );
}

const SUFFIX = /(?:lar|ler|ları|leri|dan|den|tan|ten|nın|nin|nun|nün|ın|in|un|ün|da|de|ta|te|yor|acak|ecek|mış|miş|dı|di|ti|tı|sı|si|ım|im)$/i;
function pieces(word: string): string[] {
  const out: string[] = [];
  let rest = word;
  while (rest.length > 5) {
    const m = rest.match(SUFFIX);
    if (m && rest.length - m[0].length >= 3) {
      out.unshift(m[0]);
      rest = rest.slice(0, -m[0].length);
    } else {
      out.unshift(rest.slice(4));
      rest = rest.slice(0, 4);
    }
  }
  return [rest, ...out];
}

/** Metni token benzeri parçalara ayırır, pencere dolunca başı siler */
export function TokenLab() {
  const [text, setText] = useState('Toplantı notlarından kararları ve aksiyonları çıkar');
  const toks = text.split(/\s+/).filter(Boolean).flatMap(pieces);
  const LIMIT = 24;
  const lost = Math.max(0, toks.length - LIMIT);
  return (
    <Lab title="Yaz, parçalara ayrılsın" note="Yaklaşık ayırma. Gerçek tokenizer farklı bölebilir.">
      <textarea id="lab-tokens" rows={2} value={text} onChange={(ev) => setText(ev.target.value)} aria-label="Metin" />
      <p className="lab-toks">
        {toks.map((t, i) => (
          <span key={i} className={i < lost ? 'lost' : ''} style={{ background: ['var(--land-home)', 'var(--land-ask)', 'var(--land-route)', 'var(--land-me)'][i % 4] }}>
            {t}
          </span>
        ))}
      </p>
      <div className="lab-fill">
        <i style={{ width: `${Math.min(100, (toks.length / LIMIT) * 100)}%` }} className={lost ? 'over' : ''} />
      </div>
      <p>
        <strong>
          {toks.length} / {LIMIT}
        </strong>{' '}
        {lost ? 'Pencere doldu, baştaki parçalar unutuldu.' : 'Pencere dolunca baş taraf unutulur. Uzat da gör.'}
      </p>
    </Lab>
  );
}

const BLOCKS: [string, string, string][] = [
  ['Rol', 'Deneyimli bir proje yöneticisisin.', 'var(--land-ask)'],
  ['Bağlam', 'Teslim iki gün kaydı, müşteri haberdar değil.', 'var(--land-me)'],
  ['Görev', 'Müşteriye bir e-posta yaz.', 'var(--land-route)'],
  ['Format', 'En fazla 80 kelime, net bir sonraki adım.', 'var(--land-home)'],
];
const ANSWERS = [
  'Henüz bir şey istemedin.',
  '“Merhaba, nasılsınız? Size bir konuda yazmak istedim…”',
  '“Sayın yetkili, projemizle ilgili bir gelişmeyi paylaşmak isteriz…”',
  '“Merhaba, teslim tarihimiz iki gün kaydı. Bu süreçte anlayışınızı rica ederiz…”',
  '“Merhaba, teslim iki gün kaydı: yeni tarih perşembe. Yarın 10.00’da kısa bir görüşmede planı paylaşayım mı?”',
];

/** Prompt parçalarını ekledikçe cevap netleşir */
export function PromptLab() {
  const [on, setOn] = useState([false, false, true, false]);
  const n = on[2] ? on.filter(Boolean).length : 0;
  return (
    <Lab title="Parça ekle, cevabı izle" note="Cevaplar hazır örnektir.">
      <div className="lab-blocks">
        {BLOCKS.map(([t, body, c], i) => (
          <button type="button" key={t} aria-pressed={on[i]} style={{ background: on[i] ? c : undefined }} onClick={() => setOn(on.map((v, k) => (k === i ? !v : v)))}>
            <strong>{t}</strong>
            <span>{on[i] ? body : 'Ekle'}</span>
          </button>
        ))}
      </div>
      <blockquote key={n} className={`lab-answer q${n}`}>
        {ANSWERS[n]}
      </blockquote>
    </Lab>
  );
}

const ITEMS: [string, 0 | 1 | 2, string][] = [
  ['React’te form nasıl doğrulanır?', 0, 'Herkese açık, genel bir soru.'],
  ['Müşterinin TC kimlik listesi', 2, 'Kişisel veri. Hiçbir araca girmez.'],
  ['Projenin mimari şeması', 1, 'İç bilgi. Yalnızca onaylı kurumsal araç.'],
  ['Canlı ortam API anahtarı', 2, 'Sızarsa sistem açılır. Asla.'],
  ['Kendi yazdığın anonim örnek', 0, 'Gizli bir şey içermiyor.'],
  ['Projeden bir kod parçası', 1, 'Yalnızca onaylı araçta, müşteri izin veriyorsa.'],
];
const LIGHTS = ['Serbest', 'Onaylı araçta', 'Asla'];

/** Veri trafik ışığı: hangi veri hangi araca? */
export function TrafficLab() {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const end = i >= ITEMS.length;
  if (end)
    return (
      <Lab title={`${score} / ${ITEMS.length} doğru`}>
        <p>Emin değilsen yapıştırma, önce sor.</p>
        <button type="button" className="b dark" onClick={() => (setI(0), setScore(0))}>
          <RotateCcw size={18} aria-hidden /> Baştan
        </button>
      </Lab>
    );
  const [label, right, why] = ITEMS[i];
  return (
    <Lab title="AI’a verir misin?">
      <p key={i} className="lab-item">
        {label}
      </p>
      <div className="lab-lights">
        {LIGHTS.map((l, k) => (
          <button type="button" key={l} className={`l${k} ${pick !== null ? (k === right ? 'right' : 'off') : ''}`} disabled={pick !== null} onClick={() => (setPick(k), setScore(score + (k === right ? 1 : 0)))}>
            <i />
            {l}
          </button>
        ))}
      </div>
      <div className="lab-foot">
        {pick === null ? (
          <span className="soft">
            {i + 1} / {ITEMS.length}
          </span>
        ) : (
          <>
            <span>
              <strong>{pick === right ? 'Doğru. ' : 'Hayır. '}</strong>
              {why}
            </span>
            <button type="button" className="b dark icon" aria-label="Sıradaki" onClick={() => (setI(i + 1), setPick(null))}>
              <ArrowRight size={20} aria-hidden />
            </button>
          </>
        )}
      </div>
    </Lab>
  );
}

const TALK: [string, number][] = [
  ['Tamam, raporu PDF olarak da verelim.', 0],
  ['Yetkileri kim onaylayacak, onu bilmiyorum.', 1],
  ['Ayşe cuma gününe kadar taslağı göndersin.', 2],
  ['Canlıya geçiş 12 Mart, değişmiyor.', 0],
];
const BINS = [
  ['Karar', Scale],
  ['Açık soru', MessageCircleQuestion],
  ['Aksiyon', Flag],
] as const;

/** Toplantı cümlelerini karar / soru / aksiyon olarak ayıkla */
export function MeetingLab() {
  const [run, setRun] = useState(false);
  return (
    <Lab title="Konuşmadan işe">
      <ul className="lab-talk">
        {TALK.map(([t, b], i) => {
          const [name, Icon] = BINS[b];
          return (
            <li key={t}>
              <span>{t}</span>
              {run && (
                <em className={`bin${b}`} style={{ animationDelay: `${i * 0.35}s` }}>
                  <Icon size={16} aria-hidden /> {name}
                </em>
              )}
            </li>
          );
        })}
      </ul>
      <button type="button" className="b dark" onClick={() => setRun(!run)}>
        {run ? <RotateCcw size={18} aria-hidden /> : <Check size={18} aria-hidden />} {run ? 'Geri al' : 'Ayıkla'}
      </button>
    </Lab>
  );
}

/** modül id → ders sırası → deney */
export const LABS: Record<string, Record<number, () => ReactNode>> = {
  'core-01-llm-temelleri': { 0: () => <NextWordLab />, 1: () => <TokenLab />, 3: () => <NextWordLab /> },
  'core-02-prompt-101': { 1: () => <PromptLab /> },
  'core-03-sorumlu-ai': { 1: () => <TrafficLab /> },
  'core-04-gunluk-is-akisi': { 3: () => <MeetingLab /> },
};
