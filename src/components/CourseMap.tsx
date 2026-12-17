import { Check, Mountain, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { shortTitle, visualOf } from '../data/visuals';
import { lessonMinutes, type LearningRoute } from '../lib/route';
import { href } from '../lib/router';
import { Tree } from './Landscape';

// Rota haritası: zorunlu modüller bir parkurun durakları. Yol kıvrılarak iner, bitince zirve.
// `preview` sihirbazdaki küçük canlı önizlemedir: yazı yok, seçtikçe yol yeniden çizilir.

type Pt = [number, number];

function layout(n: number, w: number, preview: boolean) {
  const cols = preview ? Math.min(4, Math.max(3, Math.floor(w / 110))) : w > 980 ? 4 : w > 640 ? 3 : 2;
  const rowH = preview ? 96 : 216;
  const top = preview ? 70 : 104;
  const cell = w / cols;
  const pts: Pt[] = Array.from({ length: n }, (_, i) => {
    const row = Math.floor(i / cols);
    const k = i % cols;
    const col = row % 2 ? cols - 1 - k : k;
    const sway = Math.sin(i * 2.1) * (preview ? 8 : 14);
    return [cell * (col + 0.5), top + row * rowH + sway];
  });
  const rows = Math.ceil(n / cols);
  return { pts, cols, cell, rowH, top, h: top + (rows - 1) * rowH + (preview ? 60 : 150) };
}

function pathOf(pts: Pt[], cols: number, cell: number) {
  let d = `M-20 ${pts[0][1] + 30}Q${pts[0][0] / 2} ${pts[0][1] + 24} ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1];
    const [bx, by] = pts[i];
    if (Math.floor(i / cols) !== Math.floor((i - 1) / cols)) {
      const out = (Math.floor((i - 1) / cols) % 2 ? -1 : 1) * cell * 0.62;
      d += `C${ax + out} ${ay + 10} ${bx + out} ${by - 10} ${bx} ${by}`;
    } else {
      const m = (bx - ax) / 2;
      d += `C${ax + m} ${ay + (i % 2 ? 26 : -22)} ${bx - m} ${by + (i % 2 ? -22 : 26)} ${bx} ${by}`;
    }
  }
  return d;
}

export function CourseMap({ route, completed, preview = false, goals = false }: { route: LearningRoute; completed: string[]; preview?: boolean; goals?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setW(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const stops = route.weeks.flatMap((wk) => wk.items.map((item, i) => ({ item, week: i === 0 ? wk.week : 0 })));
  const nextId = stops.find((s) => !completed.includes(s.item.module.id))?.item.module.id;
  const nextAt = stops.findIndex((s) => s.item.module.id === nextId);
  const all = nextAt < 0;

  if (!w) return <div ref={box} className={`course ${preview ? 'preview' : ''}`} style={{ minHeight: 300 }} />;

  const L = layout(stops.length + 1, w, preview);
  const d = pathOf(L.pts, L.cols, L.cell);
  const end = L.pts[L.pts.length - 1];
  // Son satırda kalan boşluğun ortası
  const used = L.pts.length % L.cols || L.cols;
  const gap = w - used * L.cell;
  const ltr = Math.ceil(L.pts.length / L.cols) % 2 === 1;
  const free: [number, number, number] | null = preview || gap < L.cell * 1.5 ? null : [ltr ? w - gap / 2 : gap / 2, end[1] + 16, (gap * 0.62) / 400];
  const shape = stops.map((s) => s.item.module.id).join();

  return (
    <div ref={box} className={`course ${preview ? 'preview' : ''}`} style={{ height: L.h }}>
      <svg width={w} height={L.h} aria-hidden="true">
        <Ground w={w} h={L.h} free={free} />
        {!preview &&
          L.pts.slice(0, -1).map(([x, y], i) => {
            const side = i % L.cols === L.cols - 1 ? 0 : (Math.floor(i / L.cols) % 2 ? -1 : 1) * L.cell * 0.5;
            if (!side) return null;
            return (
              <g key={i}>
                <Tree x={x + side - 14} y={y - 34} s={0.78} dark={i % 2 === 0} />
                <Tree x={x + side + 16} y={y - 26} s={0.95} dark={i % 3 === 0} />
                {w > 700 && <Tree x={x + side + 2} y={y + 98} s={0.7} dark />}
              </g>
            );
          })}
        <path d={d} fill="none" stroke="var(--s-trail)" strokeWidth={preview ? 12 : 22} strokeLinecap="round" />
        <path key={shape} className="course-line" d={d} pathLength={1} fill="none" stroke="#ff6a2b" strokeWidth={preview ? 5 : 8} strokeLinecap="round" strokeDasharray="1" style={{ strokeDashoffset: preview ? 0 : 1 - (all ? 1 : reach(nextAt, stops.length)) }} />
      </svg>
      <ol>
        {stops.map(({ item, week }, i) => {
          const m = item.module;
          const V = visualOf(m);
          const done = completed.includes(m.id);
          const next = m.id === nextId;
          const [x, y] = L.pts[i];
          const cls = `node ${m.track === 'core' ? 'core' : 'role'} ${done ? 'done' : ''} ${next && !preview ? 'next' : ''} ${goals && item.goalMatch ? 'goal' : ''}`;
          return (
            <li key={m.id} style={{ left: x, top: y, animationDelay: `${0.1 + i * 0.08}s` }}>
              {preview ? (
                <span className={cls}>
                  <V.icon size={20} aria-hidden />
                </span>
              ) : (
                <a className={cls} href={href(`/modul/${m.id}`)} style={{ width: L.cell * 0.88 }}>
                  {week > 0 && <em>{week}. hafta</em>}
                  <b>
                    <V.icon size={32} aria-hidden />
                    {done && (
                      <i>
                        <Check size={16} strokeWidth={3.5} aria-hidden />
                      </i>
                    )}
                  </b>
                  <strong>{shortTitle(m)}</strong>
                  {next ? (
                    <u>
                      <Play size={14} fill="currentColor" aria-hidden /> Başla, {lessonMinutes(m)} dk
                    </u>
                  ) : (
                    <small>{done ? 'Tamam' : `${lessonMinutes(m)} dk`}</small>
                  )}
                </a>
              )}
            </li>
          );
        })}
        <li style={{ left: end[0], top: end[1], animationDelay: `${0.1 + stops.length * 0.08}s` }}>
          {preview ? (
            <span className="node top">
              <Mountain size={20} aria-hidden />
            </span>
          ) : (
            <a className={`node top ${all ? 'done' : ''}`} href={href('/belge')} style={{ width: L.cell * 0.88 }}>
              <b>
                <Mountain size={34} aria-hidden />
              </b>
              <strong>Zirve</strong>
              <small>Belgeni al</small>
            </a>
          )}
        </li>
      </ol>
    </div>
  );
}

/** Tamamlanan durağa kadar çizilen yol oranı (sıradaki durağa varmadan biter). */
const reach = (done: number, total: number) => Math.min(0.97, (done + 0.55) / (total + 1));

/** Zemin: açık renk yükseltiler; son satırda yer kalırsa kıyısında kamp olan bir göl. */
function Ground({ w, h, free }: { w: number; h: number; free: [number, number, number] | null }) {
  return (
    <g>
      {Array.from({ length: Math.ceil(h / 190) }, (_, i) => (
        <path key={i} transform={`translate(${i % 2 ? w * 0.8 : w * 0.14} ${110 + i * 210}) scale(${Math.max(0.6, w / 900)} 0.8)`} d="M-200 0C-200-70-110-100-10-96 100-110 200-70 206 0 210 70 110 100 10 96-90 112-200 70-200 0Z" fill="var(--patch)" />
      ))}
      {free && (
        <g transform={`translate(${free[0]} ${free[1]})`}>
          <linearGradient id="c-water" x2="0" y2="1">
            <stop stopColor="var(--s-water)" />
            <stop offset="1" stopColor="var(--s-water2)" />
          </linearGradient>
          <path transform={`scale(${free[2]} 1)`} d="M-200 6C-196-50-90-66 0-58 100-66 204-40 200 10 190 58 90 70-10 62-110 76-206 50-200 6Z" fill="url(#c-water)" />
          <path d="M-60-12h34M20 14h46M-20 34h28" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".7" />
          {w > 640 && (
            <g transform={`translate(${200 * free[2] + 36} 20)`}>
              <path d="M-44 20L0-44 44 20Z" fill="#ff6a2b" />
              <path d="M0-44L44 20H14Z" fill="#c94a14" />
              <path d="M-10 20L0-10 12 20Z" fill="#3a1608" />
            </g>
          )}
        </g>
      )}
    </g>
  );
}
