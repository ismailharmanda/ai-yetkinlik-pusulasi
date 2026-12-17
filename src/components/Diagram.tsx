import { ArrowDown, Ban, Check, CornerDownRight, RotateCcw, X } from 'lucide-react';
import type { Diagram as Spec } from '../data/diagrams';

/** Dersin fikrini gösteren çizim. Zemin rengi dersten derse değişir. */
export function Diagram({ spec, color }: { spec: Spec; color: string }) {
  return (
    <div className={`diagram ${spec.kind}`} style={{ background: color }}>
      {draw(spec)}
    </div>
  );
}

const at = (i: number) => ({ animationDelay: `${0.15 + i * 0.22}s` });

function draw(s: Spec) {
  switch (s.kind) {
    case 'path':
      return (
        <ol>
          {s.nodes.map((n, i) => (
            <li key={n.label} style={at(i)}>
              {i > 0 && <ArrowDown className="down" size={26} strokeWidth={2.6} aria-hidden />}
              <div>
                <b>
                  <n.icon size={30} aria-hidden />
                </b>
                <span>
                  <strong>{n.label}</strong>
                  {n.note && <small>{n.note}</small>}
                </span>
              </div>
            </li>
          ))}
          {s.blocked && (
            <li className="blocked" style={at(s.nodes.length)}>
              <Ban size={20} aria-hidden /> {s.blocked}
            </li>
          )}
        </ol>
      );
    case 'cards':
      return (
        <ul>
          {s.cards.map((c, i) => (
            <li key={c.title} className={c.tone} style={at(i * 2)}>
              <strong>
                {c.tone === 'good' && <Check size={22} strokeWidth={3} aria-hidden />}
                {c.tone === 'bad' && <X size={22} strokeWidth={3} aria-hidden />}
                {c.title}
              </strong>
              {c.lines.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </li>
          ))}
        </ul>
      );
    case 'states':
      return (
        <>
          <ol>
            {s.main.map((m, i) => (
              <li key={m} style={at(i)} className={i === s.main.length - 1 ? 'last' : ''}>
                {m}
              </li>
            ))}
          </ol>
          {s.exits && (
            <ul>
              {s.exits.map((x, i) => (
                <li key={x} style={at(s.main.length + i)}>
                  <CornerDownRight size={20} aria-hidden /> {x}
                </li>
              ))}
            </ul>
          )}
          {s.loop && (
            <p style={at(s.main.length)}>
              <RotateCcw size={20} aria-hidden /> Olmadıysa bir tur daha
            </p>
          )}
        </>
      );
    case 'stream':
      return (
        <>
          <p>Ağdan gelen parçalar</p>
          <ul>
            {s.parts.map((p, i) => (
              <li key={p} style={at(i * 1.6)}>
                {p}
              </li>
            ))}
          </ul>
          <ArrowDown size={30} strokeWidth={2.6} aria-hidden />
          <p>Tamponda birleşince</p>
          <strong style={at(s.parts.length * 1.6)}>{s.result}</strong>
        </>
      );
    case 'layers':
      return (
        <>
          <ol>
            {s.layers.map((l, i) => (
              <li key={l} style={{ ...at(i), width: `${100 - i * 19}%` }}>
                {l}
              </li>
            ))}
          </ol>
          <p style={at(s.layers.length)}>{s.note}</p>
        </>
      );
    case 'template':
      return (
        <p>
          {s.text.split(/(\[[^\]]+\])/g).map((t, i) =>
            t.startsWith('[') ? (
              <mark key={i} style={at(i)}>
                {t.slice(1, -1)}
              </mark>
            ) : (
              t
            ),
          )}
        </p>
      );
  }
}
