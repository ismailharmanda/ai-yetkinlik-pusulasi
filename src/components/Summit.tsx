import { Award, MessagesSquare, Pencil } from 'lucide-react';
import type { CSSProperties } from 'react';
import { href } from '../lib/router';
import { Hiker, Peak } from './Landscape';

/** Rota bitince: kutlama ve bundan sonra ne yapılacağı. */
export function Summit({ name, stops }: { name?: string; stops: number }) {
  return (
    <section className="summit">
      <div className="wrap">
        <div>
          <h1>Zirvedesin{name ? `, ${name}` : ''}.</h1>
          <p>{stops} durağın hepsi tamam.</p>
          <div className="row">
            <a className="b main big" href={href('/belge')}>
              <Award size={20} aria-hidden /> Belgeni al
            </a>
            <a className="b big ghost" href={href('/topluluk/mentor')}>
              <MessagesSquare size={20} aria-hidden /> Bir mentorla derinleş
            </a>
            <a className="b big ghost" href={href('/sihirbaz')}>
              <Pencil size={19} aria-hidden /> Yeni rota
            </a>
          </div>
        </div>
        <svg viewBox="0 0 520 318" aria-hidden="true">
          <circle cx="410" cy="80" r="42" fill="var(--s-sun)" />
          <Peak at={[250, 96, 0.9]} />
          {Array.from({ length: 18 }, (_, i) => (
            <rect key={i} className="confetti" x={250} y={60} width="11" height="17" rx="3" fill={['#ff6a2b', '#14503a', '#2c86bd', '#fff'][i % 4]} style={{ '--dx': `${Math.cos(i * 0.7) * (100 + (i % 3) * 50)}px`, '--dy': `${Math.sin(i * 0.7) * 70 - 20}px`, '--r': `${i * 70}deg` } as CSSProperties} />
          ))}
          <g transform="translate(222 103) scale(1.15)">
            <Hiker />
          </g>
        </svg>
      </div>
    </section>
  );
}
