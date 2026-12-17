import { BADGES } from '../lib/progress';

// Oryantiring kontrol kartı: her rozet, kendine özgü bir zımba deseni.

const PATTERNS: [number, number][][] = [
  [[0, -2], [-2, 2], [2, 2], [0, 0.4]],
  [[-2, -2], [0, -2], [2, -2], [0, 0], [0, 2]],
  [[-2, -2], [2, -2], [-2, 2], [2, 2]],
  [[0, -2.4], [-2, -0.6], [2, -0.6], [-1.2, 2], [1.2, 2]],
  [[-2, 0], [0, 0], [2, 0], [0, -2], [0, 2]],
  [[-2, -2], [0, 0], [2, 2]],
  [[-2, 2], [0, -2], [2, 2], [-1, 0], [1, 0]],
  [[-2, -2], [-2, 0], [-2, 2], [0, 2], [2, 2]],
  [[-2, -1], [2, -1], [-1, 2], [1, 2], [0, -2.4]],
  [[-2, -2], [2, -2], [0, 0], [0, 2]],
  [[-2, 2], [-1, 0], [0, -2], [1, 0], [2, 2]],
  [[-2, -1], [0, -1], [2, -1], [-2, 1.4], [0, 1.4], [2, 1.4]],
];

export function PunchCard({ on }: { on: Set<string> }) {
  return (
    <ul className="punch">
      {BADGES.map((b, i) => {
        const has = on.has(b.id);
        return (
          <li key={b.id} className={has ? 'on' : ''}>
            <svg viewBox="-5 -5 10 10" aria-hidden="true">
              {PATTERNS[i].map(([x, y], n) => (
                <circle key={n} cx={x} cy={y} r={has ? 0.78 : 0.5} style={{ animationDelay: `${0.2 + i * 0.05}s` }} />
              ))}
            </svg>
            <strong>{b.title}</strong>
            <small>{b.description}</small>
          </li>
        );
      })}
    </ul>
  );
}
