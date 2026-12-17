import { Pause, Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Face } from './Face';
import { calm, Flag } from './Landscape';

// "Nasıl çalışır?" — dört sahnelik, kendi kendine oynayan kısa anlatım.
// Video değil: saf SVG + CSS. İnternetsiz çalışır, her ekranda net kalır, dosyayı büyütmez.

const SECONDS = 6;
const SCENES = [
  { title: 'Rolünü seç', text: 'Dört soru, sana özel bir rota.', art: SceneRoute },
  { title: 'Durak durak öğren', text: 'Kısa ders, küçük test, bir bayrak.', art: SceneLearn },
  { title: 'Takılınca sor', text: 'Soruyu yaz, doğru kişi çıksın.', art: SceneAsk },
  { title: 'Pusulan dolsun', text: 'Nerede güçlüsün, nereye yürümelisin?', art: SceneCompass },
];

export function Film() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(() => !calm());

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setI((x) => (x + 1) % SCENES.length), SECONDS * 1000);
    return () => clearTimeout(t);
  }, [i, playing]);

  const Art = SCENES[i].art;
  return (
    <div className={`film ${playing ? 'playing' : ''}`}>
      <div className="film-stage">
        <svg key={i} viewBox="0 0 640 400" role="img" aria-label={`${SCENES[i].title}. ${SCENES[i].text}`}>
          <Art />
        </svg>
        <button type="button" className="b icon film-toggle" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Duraklat' : 'Oynat'}>
          {playing ? <Pause size={18} /> : <Play size={18} />}
        </button>
      </div>
      <ol className="film-steps">
        {SCENES.map((s, n) => (
          <li key={s.title}>
            <button type="button" aria-current={n === i ? 'step' : undefined} onClick={() => setI(n)}>
              <strong>{s.title}</strong>
              <span>{s.text}</span>
              <i key={`${i}-${playing}`} style={{ animationDuration: `${SECONDS}s` }} />
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

const at = (s: number) => ({ animationDelay: `${s}s` });

function Pill({ x, y, w, label, on, d }: { x: number; y: number; w: number; label: string; on?: boolean; d: number }) {
  return (
    <g className="in" style={at(d)}>
      <rect x={x} y={y} width={w} height="52" rx="15" fill="#fff" />
      {on && <rect className="late" style={at(1.4)} x={x} y={y} width={w} height="52" rx="15" fill="#ff6a2b" />}
      <text x={x + 22} y={y + 33} fontSize="20" fontWeight="650" fill="#10231b">
        {label}
      </text>
    </g>
  );
}

function SceneRoute() {
  const d = 'M348 336C400 330 380 260 430 250S520 290 560 240 520 150 470 150 390 110 440 76';
  return (
    <g>
      <Pill x={34} y={74} w={196} label="İş Analisti" d={0.1} />
      <Pill x={34} y={140} w={196} label="Frontend" on d={0.2} />
      <Pill x={34} y={206} w={196} label="QA / Test" d={0.3} />
      <Pill x={34} y={272} w={196} label="DevOps" d={0.4} />
      <g className="cursor">
        <path d="M0 0V26L7 20 12 31 17 29 12 18H21Z" fill="#10231b" stroke="#fff" strokeWidth="2" />
      </g>
      <g className="in" style={at(0.5)}>
        <rect x="300" y="34" width="310" height="332" rx="26" fill="#a9dc7c" />
        <path d="M300 210C350 180 400 230 470 200S580 190 610 210V340Q610 366 584 366H326Q300 366 300 340Z" fill="#7fc25a" />
        <path d="M318 96C360 70 372 120 340 136S296 124 318 96Z" fill="#8fd3f7" />
      </g>
      <path d={d} fill="none" stroke="#fffbe9" strokeWidth="14" strokeLinecap="round" className="in" style={at(1.7)} />
      <path className="draw" style={at(1.9)} d={d} pathLength={1} fill="none" stroke="#ff6a2b" strokeWidth="6" strokeLinecap="round" />
      {[[392, 300, 2.3], [456, 254, 2.7], [560, 240, 3.1], [470, 150, 3.5], [440, 76, 3.9]].map(([x, y, s]) => (
        <g key={y} className="pop" style={at(s)}>
          <Flag x={x} y={y} />
        </g>
      ))}
    </g>
  );
}

function SceneLearn() {
  return (
    <g>
      <g className="in" style={at(0.1)}>
        <rect x="60" y="40" width="330" height="320" rx="28" fill="#fff" />
        <text x="90" y="98" fontSize="25" fontWeight="700" fill="#10231b" fontFamily="var(--display)">
          Model bir sonraki
        </text>
        <text x="90" y="128" fontSize="25" fontWeight="700" fill="#10231b" fontFamily="var(--display)">
          kelimeyi tahmin eder
        </text>
      </g>
      {['Hava', 'bugün', 'çok'].map((w, i) => (
        <g key={w} className="in" style={at(0.5 + i * 0.25)}>
          <rect x={90 + i * 92} y="156" width="82" height="42" rx="12" fill="#ffd65a" />
          <text x={131 + i * 92} y="183" fontSize="18" fontWeight="650" textAnchor="middle" fill="#10231b">
            {w}
          </text>
        </g>
      ))}
      {[['güzel', 214, 0.72], ['sıcak', 258, 0.5], ['mavi', 302, 0.16]].map(([w, y, v], i) => (
        <g key={w as string} className="in" style={at(1.5 + i * 0.18)}>
          <rect x="90" y={y as number} width="270" height="34" rx="11" fill="#eef4ea" />
          <rect className="grow-x" style={at(1.8 + i * 0.18)} x="90" y={y as number} width={270 * (v as number)} height="34" rx="11" fill={i ? '#bfe3a3' : '#ff6a2b'} />
          <text x="106" y={(y as number) + 23} fontSize="17" fontWeight="600" fill="#10231b">
            {w}
          </text>
        </g>
      ))}
      <g className="in" style={at(2.9)}>
        <rect x="424" y="66" width="172" height="104" rx="24" fill="#8fd3f7" />
        <text x="448" y="110" fontSize="20" fontWeight="700" fill="#10231b">
          Mini test
        </text>
        {[0, 1, 2].map((i) => (
          <g key={i} className="pop" style={at(3.3 + i * 0.3)}>
            <circle cx={460 + i * 38} cy="138" r="14" fill="#1c7a4b" />
            <path d={`M${453 + i * 38} 138l5 5 9-10`} stroke="#fff" strokeWidth="3.500" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
      </g>
      <g className="plant" style={at(4.2)}>
        <Flag x={510} y={352} s={3} />
      </g>
    </g>
  );
}

function SceneAsk() {
  return (
    <g>
      <g className="in" style={at(0.1)}>
        <path d="M30 136Q30 112 54 112H232Q256 112 256 136V240Q256 264 232 264H98L66 294V264H54Q30 264 30 240Z" fill="#fff" />
        {['Playwright', 'testlerini AI ile', 'nasıl yazarım?'].map((t, i) => (
          <text key={t} x="54" y={160 + i * 32} fontSize="22" fontWeight="650" fill="#10231b" className="in" style={at(0.4 + i * 0.35)}>
            {t}
          </text>
        ))}
      </g>
      {[['Test otomasyonu', 118], ['AI ile kodlama', 238]].map(([t, y], i) => (
        <g key={t as string}>
          <path className="draw" style={at(1.5 + i * 0.2)} pathLength={1} d={`M256 188C290 188 280 ${(y as number) + 22} 312 ${(y as number) + 22}`} fill="none" stroke="#ffd65a" strokeWidth={i ? 4 : 8} />
          <g className="pop" style={at(1.9 + i * 0.2)}>
            <rect x="308" y={y as number} width="168" height="44" rx="14" fill="#ffd65a" />
            <text x="392" y={(y as number) + 29} fontSize="18" fontWeight="650" textAnchor="middle" fill="#10231b">
              {t}
            </text>
          </g>
        </g>
      ))}
      <path className="draw" style={at(2.5)} pathLength={1} d="M476 140C506 140 496 100 526 100" fill="none" stroke="#ff6a2b" strokeWidth="9" />
      <path className="draw" style={at(2.7)} pathLength={1} d="M476 144C506 144 506 226 534 226" fill="none" stroke="#bfe3a3" strokeWidth="4" />
      <path className="draw" style={at(2.8)} pathLength={1} d="M476 260C506 260 506 322 534 322" fill="none" stroke="#bfe3a3" strokeWidth="4" />
      <g className="pop" style={at(3)}>
        <circle cx="572" cy="100" r="50" fill="#ff6a2b" />
        <svg x="528" y="56" width="88" height="88" viewBox="0 0 88 88">
          <Face id="selin-kaya" size={88} />
        </svg>
      </g>
      {[['tolga-kurt', 226], ['can-ozkan', 322]].map(([id, y], i) => (
        <g key={id as string} className="pop" style={at(3.3 + i * 0.2)}>
          <svg x="540" y={(y as number) - 32} width="64" height="64" viewBox="0 0 64 64">
            <Face id={id as string} size={64} />
          </svg>
        </g>
      ))}
    </g>
  );
}

function SceneCompass() {
  const c = [230, 200];
  const pt = (i: number, r: number) => [c[0] + r * Math.sin((i * Math.PI) / 3), c[1] - r * Math.cos((i * Math.PI) / 3)];
  const v = [120, 92, 140, 104, 66, 48];
  return (
    <g>
      <g className="in" style={at(0.1)}>
        <circle cx={c[0]} cy={c[1]} r="166" fill="#fff" />
        {[55, 100, 145].map((r) => (
          <circle key={r} cx={c[0]} cy={c[1]} r={r} fill="none" stroke="#d9e2d8" strokeWidth="2" />
        ))}
      </g>
      {v.map((r, i) => {
        const [a, b] = [pt(i - 0.42, r), pt(i + 0.42, r)];
        return <path key={i} className="petal" style={{ ...at(0.6 + i * 0.22), transformOrigin: `${c[0]}px ${c[1]}px` }} d={`M${c[0]} ${c[1]}L${a}A${r} ${r} 0 0 1 ${b}Z`} fill={['#ffd65a', '#a9dc7c', '#8fd3f7', '#ffb899', '#7fc25a', '#f2b51d'][i]} />;
      })}
      <g className="seek" style={{ transformOrigin: `${c[0]}px ${c[1]}px` }}>
        <path d={`M${c[0]} ${c[1] - 132}L${c[0] + 13} ${c[1]}H${c[0] - 13}Z`} fill="#ff6a2b" />
        <path d={`M${c[0]} ${c[1] + 62}L${c[0] + 13} ${c[1]}H${c[0] - 13}Z`} fill="#10231b" />
        <circle cx={c[0]} cy={c[1]} r="8" fill="#fff" />
      </g>
      <g className="in" style={at(3.4)}>
        <rect x="430" y="120" width="184" height="160" rx="24" fill="#ffb899" />
        <text x="454" y="162" fontSize="20" fontWeight="700" fill="#10231b">
          Kontrol kartı
        </text>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            <rect x={454 + (i % 3) * 48} y={180 + Math.floor(i / 3) * 44} width="38" height="34" rx="8" fill="#fff" opacity=".65" />
            {i < 4 && <circle className="pop" style={at(3.8 + i * 0.25)} cx={473 + (i % 3) * 48} cy={197 + Math.floor(i / 3) * 44} r="10" fill="#10231b" />}
          </g>
        ))}
      </g>
    </g>
  );
}
