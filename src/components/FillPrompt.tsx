import { ShieldAlert } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { CopyButton } from './parts';
import { TryIt } from './TryIt';

/** TCKN, e-posta, IBAN, şifre/anahtar gibi dışarı çıkmaması gereken bilgilerin kaba kontrolü. */
export const RISKY = /\b\d{11}\b|[\w.]+@[a-z0-9-]+\.[a-z]{2,}|\bTR\d{2}[0-9 ]{10,}|şifre|password|api[_ -]?key|token\s*[:=]/i;

/** Hazır prompt: sarı boşluklar yerinde doldurulur, kopyalanan metin doludur. */
export function FillPrompt({ text, kind = 'main', children }: { text: string; kind?: string; children?: ReactNode }) {
  const [v, setV] = useState<Record<string, string>>({});
  const parts = text.split(/(\[[^\]]+\])/g);
  const blanks = [...new Set(parts.filter((p) => p.startsWith('[')))];
  const filled = blanks.filter((b) => v[b]?.trim()).length;
  const full = parts.map((p) => (p.startsWith('[') && v[p]?.trim() ? v[p].trim() : p)).join('');
  return (
    <div className="prompt-card">
      <div className="prompt-text">
        {parts.map((p, i) =>
          p.startsWith('[') ? (
            <input key={i} className="blank" value={v[p] ?? ''} placeholder={p.slice(1, -1)} size={Math.max(3, (v[p] || p.slice(1, -1)).length)} aria-label={p.slice(1, -1)} onChange={(e) => setV({ ...v, [p]: e.target.value })} />
          ) : (
            p
          ),
        )}
      </div>
      {RISKY.test(Object.values(v).join(' ')) && (
        <p className="risk">
          <ShieldAlert size={22} aria-hidden /> Kişisel veri ya da gizli bilgi var gibi. Maskele.
        </p>
      )}
      <div className="row">
        <CopyButton text={full} kind={kind} />
        {children}
        {blanks.length > 0 && <span className="soft small">{filled === blanks.length ? 'Hepsi dolu' : `Sarı alanlara dokun, doldur: ${filled}/${blanks.length}`}</span>}
      </div>
      <TryIt prompt={full} />
    </div>
  );
}
