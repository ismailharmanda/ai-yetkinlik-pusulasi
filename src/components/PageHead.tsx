import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { href } from '../lib/router';

export interface Tab {
  to: string;
  label: string;
  icon: LucideIcon;
  on: boolean;
}

/** Ekran başlığı: arazi rengi + tek cümle amaç + (varsa) sekmeler. */
export function PageHead({ title, text, tabs, children }: { title: string; text?: string; tabs?: Tab[]; children?: ReactNode }) {
  return (
    <header className="head">
      <Contours />
      <div className="wrap">
        <div>
          <h1>{title}</h1>
          {text && <p>{text}</p>}
        </div>
        {children}
        {tabs && (
          <nav className="tabs" aria-label={title}>
            {tabs.map((t) => (
              <a key={t.to} href={href(t.to)} aria-current={t.on ? 'page' : undefined}>
                <t.icon size={18} aria-hidden /> {t.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}

/** Harita eş yükselti eğrileri: başlıkların dokusu. */
export function Contours() {
  return (
    <svg className="contours" viewBox="0 0 520 420" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      {[1, 0.82, 0.65, 0.49, 0.34, 0.2].map((k, i) => (
        <path
          key={k}
          transform={`translate(${270 + i * 5} ${205 - i * 6}) rotate(${i * 4}) scale(${k})`}
          vectorEffect="non-scaling-stroke"
          d="M-230 10C-240-90-130-190-20-180 70-172 110-205 190-130 262-60 232 60 160 120 80 188-10 150-90 176-170 196-222 110-230 10Z"
        />
      ))}
    </svg>
  );
}
