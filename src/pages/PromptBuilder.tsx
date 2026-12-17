import { Bookmark, Check, Plus, ShieldAlert } from 'lucide-react';
import { useState } from 'react';
import { RISKY } from '../components/FillPrompt';
import { PageHead } from '../components/PageHead';
import { CopyButton } from '../components/parts';
import { TryIt } from '../components/TryIt';
import { href, navigate } from '../lib/router';
import { savePrompt } from '../lib/store';
import { startDraft } from '../lib/workshopDraft';
import { libraryTabs } from './Catalog';

export function PromptBuilder() {
  return (
    <>
      <PageHead title="Prompt kur" text="Dört parçayı doldur, gerisi kendiliğinden birleşsin." tabs={libraryTabs('atolye')} />
      <Builder />
    </>
  );
}

type Part = 'rol' | 'baglam' | 'gorev' | 'format';
const PARTS: { id: Part; name: string; ask: string; hint: string; chips: string[]; color: string }[] = [
  { id: 'rol', name: 'Rol', ask: 'Kim gibi düşünsün?', hint: 'deneyimli bir iş analisti', chips: ['deneyimli bir iş analisti', 'kıdemli bir geliştirici', 'titiz bir test mühendisi'], color: 'var(--land-ask)' },
  { id: 'baglam', name: 'Bağlam', ask: 'Neyi bilmeli?', hint: 'okuyan kişi, kısıtlar, arka plan', chips: ['Okuyan kişi teknik değil', 'Yarın müşteriye gidecek', 'Proje yeni başladı'], color: 'var(--land-me)' },
  { id: 'gorev', name: 'Görev', ask: 'Ne yapsın?', hint: 'açık soruları listele', chips: ['Açık soruları listele', 'Sade bir dille yeniden yaz', 'Riskleri çıkar'], color: 'var(--land-route)' },
  { id: 'format', name: 'Format', ask: 'Nasıl görünsün?', hint: 'en fazla 5 madde', chips: ['En fazla 5 madde', 'Tablo', '100 kelimelik e-posta'], color: 'var(--land-home)' },
];

/** Dört renkli parça; her biri doldukça prompt'ta yerini alır. */
function Builder() {
  const [v, setV] = useState<Record<Part, string>>({ rol: '', baglam: '', gorev: '', format: '' });
  const [at, setAt] = useState<Part>('rol');
  const [saved, setSaved] = useState(false);
  const part = PARTS.find((p) => p.id === at)!;
  const set = (t: string) => (setV({ ...v, [at]: t }), setSaved(false));
  const line = (p: Part) => (p === 'rol' ? `Sen ${v.rol} gibi düşün.` : p === 'baglam' ? `Bağlam: ${v.baglam}` : p === 'gorev' ? `Görev: ${v.gorev}` : `Format: ${v.format}`);
  const full = PARTS.filter((p) => v[p.id].trim());
  const text = [...full.map((p) => line(p.id)), full.length ? 'Emin olmadığın yeri belirt, uydurma.' : ''].filter(Boolean).join('\n');
  const risky = RISKY.test(text);

  return (
    <section className="builder2">
      <div className="wrap">
        <div className="builder-in">
          <div className="parts" role="tablist" aria-label="Prompt parçaları">
            {PARTS.map((p) => (
              <button type="button" role="tab" key={p.id} aria-selected={p.id === at} style={{ background: p.color }} onClick={() => setAt(p.id)}>
                {v[p.id].trim() && <Check size={18} strokeWidth={3} aria-hidden />} {p.name}
              </button>
            ))}
          </div>
          <label className="field">
            <span>{part.ask}</span>
            <textarea id="prompt-parca" key={at} rows={2} value={v[at]} placeholder={part.hint} onChange={(e) => set(e.target.value)} />
          </label>
          <div className="row">
            {part.chips.map((c) => (
              <button type="button" key={c} className="tag" onClick={() => set(c)}>
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="builder-out" aria-live="polite">
          {PARTS.map((p) => (
            <button type="button" key={p.id} className={v[p.id].trim() ? 'full' : ''} style={{ background: v[p.id].trim() ? p.color : undefined }} onClick={() => setAt(p.id)}>
              {v[p.id].trim() ? line(p.id) : p.name}
            </button>
          ))}
          {risky && (
            <p className="risk">
              <ShieldAlert size={22} aria-hidden /> Kişisel veri ya da gizli bilgi var gibi. Maskele.
            </p>
          )}
          <div className="row">
            <CopyButton text={text} kind="main" />
            <button
              type="button"
              className="b"
              disabled={!v.gorev.trim()}
              onClick={() => {
                savePrompt(v.gorev.slice(0, 48), text);
                setSaved(true);
              }}
            >
              <Bookmark size={18} aria-hidden /> {saved ? 'Saklandı' : 'Sakla'}
            </button>
            <button
              type="button"
              className="b"
              disabled={!v.gorev.trim()}
              onClick={() => {
                startDraft({ kind: 'prompt', title: v.gorev.trim().slice(0, 60), body: text });
                navigate(href('/atolye/ekle'));
              }}
            >
              <Plus size={18} aria-hidden /> Atölyeye ekle
            </button>
          </div>
          <TryIt prompt={text} />
        </div>
      </div>
    </section>
  );
}
