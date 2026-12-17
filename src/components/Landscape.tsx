import { useEffect, useRef, useSyncExternalStore } from 'react';
import { PLACE, type PlaceId } from '../lib/places';
import { href } from '../lib/router';

// Ana sayfadaki resimli harita. Dört ekran, arazide dört yerdir; tabelalar o ekrana götürür.
// Geniş ve dar ekran için iki ayrı kompozisyon vardır, çizimler ortaktır.

interface Layout {
  box: [number, number];
  trail: string;
  sun: [number, number];
  peak: [number, number, number];
  far: string;
  mid: string;
  near: string;
  front: string;
  lake: string;
  shine: [number, number][];
  fire: [number, number, number];
  cabin: [number, number, number];
  trees: [number, number, number][];
  flags: [number, number][];
  signs: Record<Exclude<PlaceId, 'home'>, [number, number]>;
  signScale?: number;
}

const WIDE: Layout = {
  box: [1200, 700],
  trail: 'M60 712C130 660 120 590 240 566S420 640 560 628 760 640 850 596 1010 540 1010 486 900 410 884 360 930 262 912 196',
  sun: [1060, 120],
  peak: [912, 190, 1],
  far: 'M0 430C120 380 240 400 360 420S560 380 680 396 1040 330 1200 380V700H0Z',
  mid: 'M0 470C140 420 300 440 430 470S700 440 830 430 1080 420 1200 440V700H0Z',
  near: 'M0 560C160 500 330 540 520 560S900 520 1200 540V700H0Z',
  front: 'M0 660C180 610 420 690 640 672S1020 640 1200 668V700H0Z',
  lake: 'M470 556C520 516 640 512 730 524S830 566 780 590 600 618 530 604 430 588 470 556Z',
  shine: [[560, 546], [650, 566], [700, 542], [600, 586]],
  fire: [470, 622, 1],
  cabin: [1070, 462, 1],
  trees: [[40, 520, 1], [84, 500, 1.2], [130, 520, 0.95], [168, 498, 1.1], [214, 512, 1.25], [262, 500, 0.9], [300, 516, 1.15], [346, 508, 0.9], [60, 580, 1.4], [150, 566, 1.2], [330, 572, 1.35], [384, 548, 1.1], [20, 630, 1.6], [270, 640, 1.2], [1150, 520, 1.3], [1186, 492, 1], [960, 440, 0.8], [990, 430, 0.95], [800, 452, 0.75], [770, 444, 0.65]],
  flags: [[240, 566], [560, 628], [850, 596], [884, 360]],
  signs: { route: [150, 384], ask: [528, 428], library: [930, 316], me: [640, 190] },
};

const COMPACT: Layout = {
  box: [640, 720],
  trail: 'M40 734C60 650 60 560 150 520S330 560 410 520 560 470 540 400 440 330 452 280 480 210 470 150',
  sun: [110, 74],
  peak: [470, 146, 0.9],
  far: 'M0 290C80 250 190 262 300 280S520 220 640 260V680H0Z',
  mid: 'M0 350C100 300 220 330 330 350S540 320 640 334V680H0Z',
  near: 'M0 500C100 440 240 470 360 480S560 440 640 460V720H0Z',
  front: 'M0 668C120 622 300 700 420 676S570 656 640 668V720H0Z',
  lake: 'M236 590C280 548 400 546 470 560S550 600 500 626 340 652 280 636 200 622 236 590Z',
  shine: [[320, 582], [400, 604], [440, 576], [350, 622]],
  fire: [200, 612, 1],
  cabin: [556, 384, 1],
  trees: [[30, 424, 1.1], [72, 402, 1.25], [116, 420, 1], [160, 404, 1.2], [206, 422, 1.05], [40, 490, 1.4], [108, 478, 1.15], [232, 474, 1.2], [20, 570, 1.5], [612, 450, 1.2], [470, 382, 0.85], [618, 560, 1.4]],
  flags: [[150, 520], [410, 520], [512, 466], [452, 280]],
  signs: { route: [14, 262], ask: [214, 618], library: [320, 240], me: [96, 74] },
  signScale: 1.22,
};

const wideQuery = '(min-width: 1000px)';
function useWide() {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(wideQuery);
      m.addEventListener('change', cb);
      return () => m.removeEventListener('change', cb);
    },
    () => window.matchMedia(wideQuery).matches,
    () => true,
  );
}

export const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** progress: 0–1 arası rota ilerlemesi. Rota yoksa undefined; yürüyen kişi yolu baştan sona dolaşır. */
export function Landscape({ progress }: { progress?: number }) {
  const L = useWide() ? WIDE : COMPACT;
  const [w, h] = L.box;
  const tour = progress === undefined && !calm();
  return (
    <svg className="land" viewBox={progress !== undefined && L === WIDE ? '0 46 1200 590' : `0 0 ${w} ${h}`} aria-label="Uygulamanın haritası: dört yer, dört tabela" role="group">
      <defs>
        <linearGradient id="g-lake" x2="0" y2="1">
          <stop stopColor="var(--s-water)" />
          <stop offset="1" stopColor="var(--s-water2)" />
        </linearGradient>
        <linearGradient id="g-near" x2="0" y2="1">
          <stop stopColor="var(--s-hill3)" />
          <stop offset="1" stopColor="var(--s-hill4)" />
        </linearGradient>
      </defs>
      <circle cx={L.sun[0]} cy={L.sun[1]} r="54" fill="var(--s-sun)" />
      <g className="clouds" fill="var(--s-cloud)">
        <Cloud x={w * 0.62} y={70} s={1} />
        <Cloud x={w * 0.9} y={w > 800 ? 210 : 36} s={0.7} />
        <Cloud x={w * 0.3} y={w > 800 ? 46 : 150} s={0.6} />
      </g>
      <Peak at={L.peak} />
      <path d={L.far} fill="var(--s-hill1)" />
      <path d={L.mid} fill="var(--s-hill2)" />
      <path d={L.near} fill="url(#g-near)" />
      <path d={L.lake} fill="url(#g-lake)" />
      <g className="shine" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.75">
        {L.shine.map(([x, y], i) => (
          <path key={x} d={`M${x} ${y}h${22 + (i % 2) * 14}`} style={{ animationDelay: `${i * 0.7}s` }} />
        ))}
      </g>
      <path d={L.front} fill="var(--s-hill5)" />

      <path d={L.trail} fill="none" stroke="var(--s-trail)" strokeWidth="17" strokeLinecap="round" />
      <path
        className={tour ? 'trail-draw' : undefined}
        d={L.trail}
        pathLength={1}
        fill="none"
        stroke="#ff6a2b"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray="1"
        strokeDashoffset={progress === undefined ? 0 : 1 - Math.max(0.02, progress)}
      />
      <Cabin at={L.cabin} />
      {L.trees.map(([x, y, s], i) => (
        <Tree key={i} x={x} y={y} s={s} dark={i % 3 === 1} />
      ))}
      <Campfire at={L.fire} />
      {L.flags.map(([x, y], i) => (
        <Flag key={x} x={x} y={y} on={progress !== undefined && progress >= (i + 1) / (L.flags.length + 1)} />
      ))}
      <Walker trail={L.trail} progress={progress} tour={tour} />
      {(['me', 'route', 'ask', 'library'] as const).map((id, i) => (
        <Sign key={id} id={id} at={L.signs[id]} scale={L.signScale ?? 1} delay={i * 0.12} />
      ))}
    </svg>
  );
}

function Cloud({ x, y, s }: { x: number; y: number; s: number }) {
  return <path transform={`translate(${x} ${y}) scale(${s})`} d="M-70 20C-84-4-50-18-36-8-28-36 14-38 24-12 44-26 74-10 62 12 78 14 76 26 66 28H-58C-66 28-70 26-70 20Z" />;
}

export function Peak({ at: [x, y, s] }: { at: [number, number, number] }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-330 300C-220 250-150 170-90 90-60 50-30 4 0 0 34 4 60 60 100 120 160 200 240 260 320 300Z" fill="var(--s-peak)" />
      <path d="M0 0C34 4 60 60 100 120 160 200 240 260 320 300H60C90 230 20 190 34 130 44 84 6 60 0 0Z" fill="var(--s-peak2)" />
      <path d="M0 0C-24 3-44 34-64 60-48 56-40 74-26 62-14 52-8 74 6 60 18 50 34 68 52 46 36 20 20 2 0 0Z" fill="var(--s-snow)" />
      <g fill="none" stroke="var(--s-contour)" strokeWidth="1.8" opacity=".5">
        <path d="M-150 172C-90 150-40 190 20 168S120 160 146 178" />
        <path d="M-216 226C-140 204-60 244 20 222S170 216 214 238" />
      </g>
      <g transform="translate(0 -4)">
        <path d="M0 0V-46" stroke="var(--s-wood)" strokeWidth="5" strokeLinecap="round" />
        <path className="pennant" d="M2-46C18-52 26-38 44-44L38-31 44-18C26-12 18-26 2-20Z" fill="#ff6a2b" />
      </g>
    </g>
  );
}

export function Tree({ x, y, s, dark }: { x: number; y: number; s: number; dark: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="4" cy="1" rx="19" ry="4.500" fill="#000" opacity=".14" />
      <path d="M-2.500 0V-12H2.500V0Z" fill="var(--s-wood)" />
      <path d="M0-72C6-54 13-47 10-46 16-34 22-28 18-26 24-16 27-10 24-9H-24C-27-10-24-16-18-26-22-28-16-34-10-46-13-47-6-54 0-72Z" fill={dark ? 'var(--s-tree2)' : 'var(--s-tree)'} />
      <path d="M0-72C6-54 13-47 10-46 16-34 22-28 18-26 24-16 27-10 24-9H6C14-20 2-30 8-40 10-50 0-58 0-72Z" fill="#000" opacity=".16" />
    </g>
  );
}

/** Oryantiring kontrol bayrağı: turuncu-beyaz prizma. */
export function Flag({ x, y, on, s = 1 }: { x: number; y: number; on?: boolean; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="3" cy="1" rx="13" ry="3.500" fill="#000" opacity=".16" />
      <path d="M0 0V-40" stroke="var(--s-wood)" strokeWidth="3.500" strokeLinecap="round" />
      <path d="M-13-40H13V-14H-13Z" fill="#fff" />
      <path d="M13-40V-14H-13Z" fill="#ff6a2b" />
      {on && (
        <g>
          <circle cx="13" cy="-42" r="9" fill="#1c7a4b" />
          <path d="M9-42l3 3 5-6" stroke="#fff" strokeWidth="2.500" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </g>
  );
}

function Cabin({ at: [x, y, s] }: { at: [number, number, number] }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="6" cy="34" rx="74" ry="9" fill="#000" opacity=".14" />
      <path d="M-50-22H46V34H-50Z" fill="var(--s-cabin)" />
      <path d="M46-22L64-14V26L46 34Z" fill="var(--s-cabin2)" />
      <path d="M-62-18L-2-62 62-18 52-12-2-48-52-12Z" fill="#b3321b" />
      <path d="M-50-18L-2-52 46-18Z" fill="var(--s-cabin)" />
      <path d="M-12 34V2H10V34Z" fill="var(--s-wood)" />
      <g className="lamp" fill="var(--s-window)">
        <path d="M-40-6H-20V14H-40ZM18-6H38V14H18Z" />
        <circle cx="-2" cy="-26" r="8" />
      </g>
      {/* pencerede kitap sırtları */}
      <path d="M-37 14V2M-33 14V-1M-28 14V3M-24 14V0M22 14V1M27 14V-2M31 14V3" stroke="#14503a" strokeWidth="3" />
    </g>
  );
}

function Campfire({ at: [x, y, s] }: { at: [number, number, number] }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle className="glow" cx="0" cy="-6" r="30" fill="#ffb02e" opacity=".3" />
      <Sitter x={-34} c="#2c86bd" hair="#2a211d" />
      <Sitter x={34} c="#f2b51d" hair="#97482a" flip />
      <path d="M-13 3L13-3M-13-3L13 3" stroke="var(--s-wood)" strokeWidth="5" strokeLinecap="round" />
      <path className="flame" d="M0-34C10-22 14-14 9-5 5 0-5 0-9-5-13-13-4-17 0-34Z" fill="#ff6a2b" />
      <path className="flame two" d="M0-20C6-13 7-9 4-4 2-1-3-1-5-4-7-9-2-11 0-20Z" fill="#ffd65a" />
    </g>
  );
}

function Sitter({ x, c, hair, flip }: { x: number; c: string; hair: string; flip?: boolean }) {
  return (
    <g transform={`translate(${x} 0) scale(${flip ? -1 : 1} 1)`}>
      <path d="M-11 4C-13-14-4-22 2-20 9-18 9-6 8-2L20-2V4Z" fill={c} />
      <circle cx="2" cy="-28" r="8" fill="#e2ab82" />
      <path d="M-6-27C-8-38 10-40 10-29 4-33 0-32-6-27Z" fill={hair} />
    </g>
  );
}

// Gezinti: [süre (sn), yoldaki konum]. Aynı konum tekrar ederse orada durup soluklanır.
const TOUR: [number, number][] = [[0, 0.04], [4, 0.22], [5.2, 0.22], [10, 0.5], [11.5, 0.5], [15.5, 0.72], [16.7, 0.72], [22, 0.985], [25, 0.985]];

function tourAt(t: number): { at: number; moving: boolean } {
  const s = t % TOUR[TOUR.length - 1][0];
  const i = TOUR.findIndex(([time]) => time > s);
  const [t0, a] = TOUR[i - 1];
  const [t1, b] = TOUR[i];
  const k = (s - t0) / (t1 - t0);
  return { at: a + (b - a) * (k * k * (3 - 2 * k)), moving: a !== b };
}

/** Yolda yürüyen kişi. Rota varsa ilerlemenin olduğu yere gider, yoksa haritayı baştan sona gezer. */
function Walker({ trail, progress, tour }: { trail: string; progress?: number; tour: boolean }) {
  const g = useRef<SVGGElement>(null);
  const goal = Math.max(0.05, Math.min(0.985, progress ?? 0.3));

  useEffect(() => {
    const el = g.current;
    if (!el) return;
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', trail);
    const len = path.getTotalLength();
    const place = (at: number, moving: boolean) => {
      const a = path.getPointAtLength(len * at);
      const b = path.getPointAtLength(Math.min(len, len * at + 4));
      el.setAttribute('transform', `translate(${a.x} ${a.y - 2}) scale(${b.x < a.x - 0.5 ? -1 : 1} 1)`);
      el.classList.toggle('walking', moving);
    };
    if (calm()) {
      place(goal, false);
      return;
    }
    let raf = 0;
    let start = 0;
    const tick = (now: number) => {
      start ||= now;
      const t = (now - start) / 1000;
      if (tour) {
        const { at, moving } = tourAt(t);
        place(at, moving);
      } else {
        const k = Math.min(1, t / 2.2);
        place(0.04 + (goal - 0.04) * (1 - (1 - k) ** 3), k < 1);
        if (k === 1) return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [trail, goal, tour]);

  return (
    <g ref={g}>
      <Hiker />
    </g>
  );
}

export function Hiker() {
  return (
    <>
      <ellipse cx="0" cy="2" rx="13" ry="4" fill="#000" opacity=".2" />
      <g className="walk">
        <path className="leg" d="M0-14V0" stroke="#10231b" strokeWidth="6" strokeLinecap="round" />
        <path className="leg other" d="M0-14V0" stroke="#10231b" strokeWidth="6" strokeLinecap="round" />
        <path d="M-9-12C-10-30-17-32-19-26L-17-12Z" fill="#b3321b" />
        <path d="M-9-12C-11-32 11-32 9-12Z" fill="#fff" />
        <circle cx="1" cy="-37" r="8.500" fill="#f3c9a5" />
        <path d="M-8-38C-8-50 11-50 10-38L16-37C9-41-2-40-8-38Z" fill="#2c86bd" />
      </g>
    </>
  );
}

function Sign({ id, at: [x, y], scale, delay }: { id: Exclude<PlaceId, 'home'>; at: [number, number]; scale: number; delay: number }) {
  const p = PLACE[id];
  const w = Math.max(p.label.length * 12.2, p.purpose.length * 8.9) + 80;
  return (
    <a className="sign" href={href(p.to)}>
      <g transform={`translate(${x} ${y}) scale(${scale})`}>
        <g className="sign-in" style={{ animationDelay: `${0.25 + delay}s` }}>
          <path d={`M34 60V92`} stroke="var(--s-wood)" strokeWidth="7" strokeLinecap="round" />
          <rect width={w} height="64" rx="17" fill="var(--s-sign)" />
          <circle cx="33" cy="32" r="21" fill={p.color} />
          <p.icon x={21} y={20} width={24} height={24} color="var(--ink)" aria-hidden />
          <text x="66" y="29" fontSize="22" fontWeight="700" fontFamily="var(--display)" fill="var(--s-sign-ink)">
            {p.label}
          </text>
          <text x="66" y="50" fontSize="17.500" fontWeight="500" fontFamily="var(--body)" fill="var(--s-sign-ink)" opacity=".85">
            {p.purpose}
          </text>
        </g>
      </g>
    </a>
  );
}
