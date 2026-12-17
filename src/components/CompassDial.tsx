import { AXES, type AxisId } from '../data/competency';

// Yetkinlik kadranı: altı yaprak = altı yetkinlik. Açık yaprak öz değerlendirme,
// dolu yaprak tamamlanan duraklar. İbre en çok gelişecek yöne bakar.

export const AXIS_COLOR: Record<AxisId, string> = {
  temel: '#f2b51d',
  prompt: '#ff6a2b',
  sorumlu: '#1c7a4b',
  verimlilik: '#2c86bd',
  uygulama: '#d9714a',
  urun: '#7fb956',
};

const C = 240;
const R = 150;

const polar = (a: number, r: number): [number, number] => [C + r * Math.sin(a), C - r * Math.cos(a)];
const step = (2 * Math.PI) / AXES.length;

function petal(i: number, r: number) {
  const gap = 0.05;
  const [a, b] = [polar(i * step - step / 2 + gap, r), polar(i * step + step / 2 - gap, r)];
  return `M${C} ${C}L${a}A${r} ${r} 0 0 1 ${b}Z`;
}

export function CompassDial({ self, earned, point, onPick, picked }: { self: Record<AxisId, number> | null; earned: Record<AxisId, number>; point: AxisId | null; picked?: AxisId; onPick?: (a: AxisId) => void }) {
  const len = (v: number) => 30 + (Math.min(3, v) / 3) * (R - 30);
  const to = AXES.findIndex((a) => a.id === point);
  return (
    <svg className="dial" viewBox="0 0 480 480" role="group" aria-label="Yetkinlik pusulası">
      <circle cx={C} cy={C} r={R + 22} fill="var(--surface)" />
      {Array.from({ length: 72 }, (_, i) => {
        const a = (i * Math.PI) / 36;
        const [x1, y1] = polar(a, R + 17);
        const [x2, y2] = polar(a, R + (i % 12 ? 12 : 5));
        return <path key={i} d={`M${x1} ${y1}L${x2} ${y2}`} stroke="var(--soft)" strokeWidth={i % 12 ? 1.2 : 3} />;
      })}
      {AXES.map((ax, i) => {
        const [tx, ty] = polar(i * step, R + 48);
        const s = Math.sin(i * step);
        return (
          <g key={ax.id} className={`axis ${picked && picked !== ax.id ? 'dim' : ''}`} onClick={() => onPick?.(ax.id)}>
            <path d={petal(i, R)} fill={AXIS_COLOR[ax.id]} opacity=".12" />
            {self && <path className="petal2" style={{ animationDelay: `${i * 0.08}s` }} d={petal(i, len(self[ax.id]))} fill={AXIS_COLOR[ax.id]} opacity=".4" />}
            {earned[ax.id] > 0 && <path className="petal2" style={{ animationDelay: `${0.3 + i * 0.08}s` }} d={petal(i, len(earned[ax.id]))} fill={AXIS_COLOR[ax.id]} />}
            <text x={tx} y={ty + 6} textAnchor={Math.abs(s) < 0.1 ? 'middle' : s > 0 ? 'start' : 'end'} dx={Math.abs(s) < 0.1 ? 0 : s > 0 ? -18 : 18} fontSize="17" fontWeight="700" fontFamily="var(--display)" fill="var(--ink)">
              {ax.short}
            </text>
          </g>
        );
      })}
      <g className={`dial-needle ${point ? '' : 'idle'}`} style={{ '--to': `${(to * 360) / AXES.length}deg` } as React.CSSProperties}>
        <path d={`M${C} ${C - 124}L${C + 14} ${C}H${C - 14}Z`} fill="#ff6a2b" stroke="var(--surface)" strokeWidth="3" />
        <path d={`M${C} ${C + 62}L${C + 14} ${C}H${C - 14}Z`} fill="var(--ink)" stroke="var(--surface)" strokeWidth="3" />
      </g>
      <circle cx={C} cy={C} r="9" fill="var(--surface)" />
    </svg>
  );
}
