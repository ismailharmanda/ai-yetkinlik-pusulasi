import { AXES, type AxisId } from '../data/competency';

interface Series {
  label: string;
  values: Record<AxisId, number>;
  kind: 'self' | 'earned';
}

/** Altı eksenli yetkinlik radarı (0–3 ölçek). Saf SVG, dış kütüphane yok. */
export function Radar({ series, size = 320, compact = false }: { series: Series[]; size?: number; compact?: boolean }) {
  const pad = compact ? 34 : 70;
  const vb = size + pad * 2;
  const c = vb / 2;
  const r = size / 2 - 6;
  const n = AXES.length;
  const angle = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / n;
  const pt = (i: number, v: number) => {
    const rr = (Math.max(0, Math.min(3, v)) / 3) * r;
    return [c + rr * Math.cos(angle(i)), c + rr * Math.sin(angle(i))] as const;
  };
  const poly = (vals: Record<AxisId, number>) => AXES.map((a, i) => pt(i, vals[a.id] ?? 0).join(',')).join(' ');
  const summary = series.map((s) => `${s.label}: ${AXES.map((a) => `${a.label} ${Math.round(((s.values[a.id] ?? 0) / 3) * 100)}%`).join(', ')}`).join('. ');

  return (
    <svg className={`radar ${compact ? 'compact' : ''}`} viewBox={`0 0 ${vb} ${vb}`} role="img" aria-label={`Yetkinlik pusulası. ${summary}`}>
      {[1, 2, 3].map((lvl) => (
        <polygon key={lvl} className="radar-ring" points={AXES.map((_, i) => pt(i, lvl).join(',')).join(' ')} />
      ))}
      {AXES.map((a, i) => {
        const [x, y] = pt(i, 3);
        return <line key={a.id} className="radar-spoke" x1={c} y1={c} x2={x} y2={y} />;
      })}
      {series.map((s) => (
        <g key={s.label} className={`radar-series radar-${s.kind}`}>
          <polygon points={poly(s.values)} />
          {AXES.map((a, i) => {
            const [x, y] = pt(i, s.values[a.id] ?? 0);
            return <circle key={a.id} cx={x} cy={y} r={compact ? 3 : 4} />;
          })}
        </g>
      ))}
      {!compact &&
        AXES.map((a, i) => {
          const [x, y] = pt(i, 3.25);
          const cos = Math.cos(angle(i));
          const sin = Math.sin(angle(i));
          const anchor = Math.abs(cos) < 0.2 ? 'middle' : cos > 0 ? 'start' : 'end';
          // Üstteki etiket noktanın üstüne, alttaki altına otursun ki çizgiye binmesin
          const baseline = sin < -0.9 ? 'auto' : sin > 0.9 ? 'hanging' : 'middle';
          return (
            <text key={a.id} className="radar-label" x={x} y={y} textAnchor={anchor} dominantBaseline={baseline}>
              {a.label}
            </text>
          );
        })}
      {compact &&
        AXES.map((a, i) => {
          const [x, y] = pt(i, 3.7);
          return (
            <text key={a.id} className="radar-label small" x={x} y={y} textAnchor="middle" dominantBaseline="middle">
              {a.short}
            </text>
          );
        })}
    </svg>
  );
}

export function RadarLegend({ hasSelf }: { hasSelf: boolean }) {
  return (
    <div className="radar-legend">
      <span>
        <i className="swatch earned" /> Rotadaki ilerlemen
      </span>
      {hasSelf && (
        <span>
          <i className="swatch self" /> Öz değerlendirmen
        </span>
      )}
    </div>
  );
}
