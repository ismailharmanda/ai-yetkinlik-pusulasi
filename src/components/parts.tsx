import { Check, Copy, X } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Module } from '../data/types';
import { shortTitle, visualOf } from '../data/visuals';
import { formatMinutes } from '../lib/route';
import { href } from '../lib/router';
import type { QuizResult } from '../lib/store';

/** İlerleme halkası */
export function Ring({ value, label, size = 76 }: { value: number; label: string; size?: number }) {
  return (
    <svg className="ring" width={size} height={size} viewBox="0 0 76 76" role="img" aria-label={`İlerleme ${label}`}>
      <circle cx="38" cy="38" r="31" fill="var(--surface)" stroke="color-mix(in srgb, var(--ink) 15%, transparent)" strokeWidth="9" />
      <circle cx="38" cy="38" r="31" fill="none" stroke="#ff6a2b" strokeWidth="9" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - value} opacity={value ? 1 : 0} transform="rotate(-90 38 38)" />
      <text x="38" y="44" textAnchor="middle" fontSize="18" fontWeight="700" fontFamily="var(--display)" fill="var(--ink)">
        {label}
      </text>
    </svg>
  );
}

/** Modül: ikon, kısa ad, süre. Özet metin yok; ayrıntı modülün kapağında. */
export function ModuleTile({ module: m, done, quiz, badge }: { module: Module; done?: boolean; quiz?: QuizResult; badge?: string }) {
  const V = visualOf(m);
  return (
    <a className={`tile ${done ? 'done' : ''}`} href={href(`/modul/${m.id}`)} title={m.summary}>
      <b className={m.track === 'core' ? 'core' : ''}>{done ? <Check size={24} strokeWidth={3} aria-hidden /> : <V.icon size={24} aria-hidden />}</b>
      <span>
        <strong>{shortTitle(m)}</strong>
        <small>
          {formatMinutes(m.durationMin)}
          {quiz && `, test ${quiz.score}/${quiz.total}`}
        </small>
      </span>
      {badge && <em>{badge}</em>}
    </a>
  );
}

/** Alttan açılan panel: ayrıntı isteyince gelir, ekranı kalabalıklaştırmaz. */
export function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const esc = (ev: KeyboardEvent) => ev.key === 'Escape' && close.current();
    window.addEventListener('keydown', esc);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', esc);
      document.body.style.overflow = '';
      before?.focus();
    };
  }, []);
  return (
    <div className="sheet-back" onMouseDown={onClose}>
      <div ref={ref} className="sheet" role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} onMouseDown={(e) => e.stopPropagation()}>
        <header className="sheet-head">
          <h2>{title}</h2>
          <button type="button" className="b icon" aria-label="Kapat" onClick={onClose}>
            <X size={20} aria-hidden />
          </button>
        </header>
        {children}
      </div>
    </div>
  );
}

export function CopyButton({ text, label = 'Kopyala', kind = '' }: { text: string; label?: string; kind?: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);
  return (
    <button type="button" className={`b ${kind}`} disabled={!text.trim()} onClick={async () => setCopied(await copyText(text))}>
      {copied ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />} {copied ? 'Kopyalandı' : label}
    </button>
  );
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;opacity:0';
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

/** Köşeli parantezli boşlukları doldurulacak alan olarak vurgular. */
export function PromptText({ text }: { text: string }) {
  return (
    <pre className="prompt-text">
      {text.split(/(\[[^\]]+\])/g).map((part, i) => (part.startsWith('[') ? <mark key={i}>{part.slice(1, -1)}</mark> : part))}
    </pre>
  );
}
