// Kurgusal kişiler için çizilmiş yüzler. Fotoğraf yok: kartların sentetik olduğu ilk bakışta belli.

type Hair = 'kisa' | 'kut' | 'uzun' | 'topuz' | 'kivircik' | 'yan' | 'ortu' | 'sifir';

interface Look {
  skin: string;
  hair: string;
  style: Hair;
  top: string;
  bg: string;
  glasses?: boolean;
  beard?: boolean;
}

const S = { a: '#f3c9a5', b: '#e2ab82', c: '#c98a5e', d: '#9a6240' };
const H = { black: '#2a211d', brown: '#5b3a26', auburn: '#97482a', blond: '#d9a648', grey: '#a9aba8' };
const C = { forest: '#14503a', flag: '#ff6a2b', lake: '#2c86bd', sun: '#f2b51d', clay: '#d9714a', cream: '#fbf3df', moss: '#7fb956' };

const LOOKS: Record<string, Look> = {
  'deniz-aksoy': { skin: S.a, hair: H.auburn, style: 'kut', top: C.lake, bg: '#ffd65a' },
  'selin-kaya': { skin: S.b, hair: H.black, style: 'uzun', top: C.flag, bg: '#ffb899' },
  'mert-yildiz': { skin: S.b, hair: H.brown, style: 'yan', top: C.forest, bg: '#ffb899', beard: true },
  'ece-demir': { skin: S.a, hair: H.brown, style: 'topuz', top: C.sun, bg: '#a9dc7c', glasses: true },
  'can-ozkan': { skin: S.b, hair: H.grey, style: 'kisa', top: C.lake, bg: '#ffd65a', glasses: true },
  'ayse-arslan': { skin: S.a, hair: C.clay, style: 'ortu', top: C.forest, bg: '#a9dc7c' },
  'emre-sahin': { skin: S.c, hair: H.black, style: 'kivircik', top: C.sun, bg: '#fff3c4', beard: true },
  'zehra-polat': { skin: S.b, hair: H.black, style: 'kut', top: C.clay, bg: '#a9dc7c', glasses: true },
  'kerem-aydin': { skin: S.a, hair: H.blond, style: 'yan', top: C.forest, bg: '#ffb899' },
  'gizem-yalcin': { skin: S.c, hair: H.brown, style: 'kivircik', top: C.cream, bg: '#8fd3f7' },
  'okan-celik': { skin: S.b, hair: H.black, style: 'sifir', top: C.flag, bg: '#ffd65a', beard: true },
  'burcu-erdem': { skin: S.a, hair: H.blond, style: 'uzun', top: C.forest, bg: '#ffb899' },
  'tolga-kurt': { skin: S.b, hair: H.brown, style: 'kisa', top: C.moss, bg: '#8fd3f7' },
  'nazli-gunes': { skin: S.b, hair: H.auburn, style: 'kivircik', top: C.flag, bg: '#ffd65a', glasses: true },
  'baris-tekin': { skin: S.c, hair: H.black, style: 'yan', top: C.cream, bg: '#a9dc7c', glasses: true },
  'melis-aktas': { skin: S.a, hair: H.black, style: 'topuz', top: C.clay, bg: '#8fd3f7' },
  'serkan-acar': { skin: S.d, hair: H.black, style: 'kisa', top: C.sun, bg: '#ffb899' },
  'pinar-oral': { skin: S.b, hair: H.grey, style: 'kut', top: C.lake, bg: '#a9dc7c' },
  // demo kişileri
  elif: { skin: S.a, hair: H.brown, style: 'topuz', top: C.lake, bg: '#8fd3f7' },
  burak: { skin: S.b, hair: H.black, style: 'kisa', top: C.flag, bg: '#ffd65a', beard: true },
  zeynep: { skin: S.b, hair: H.auburn, style: 'uzun', top: C.forest, bg: '#ffb899' },
};

const FALLBACK: Look = { skin: S.b, hair: H.brown, style: 'kisa', top: C.forest, bg: '#a9dc7c' };

function BackHair({ style, hair }: Look) {
  if (style === 'uzun') return <path d="M26 46C24 20 76 20 74 46L79 84H21Z" fill={hair} />;
  if (style === 'kut') return <path d="M26 46C24 18 76 18 74 46L76 66C66 71 34 71 24 66Z" fill={hair} />;
  if (style === 'topuz') return <circle cx="50" cy="21" r="11" fill={hair} />;
  if (style === 'kivircik')
    return (
      <g fill={hair}>
        {[[30, 33, 12], [40, 23, 12], [54, 21, 13], [67, 28, 12], [73, 41, 11], [27, 46, 10], [75, 53, 8], [26, 56, 7]].map(([x, y, r]) => (
          <circle key={`${x}`} cx={x} cy={y} r={r} />
        ))}
      </g>
    );
  if (style === 'ortu') return <path d="M50 16C26 16 23 40 25 56 26 72 20 82 18 92H82C80 82 74 72 75 56 77 40 74 16 50 16Z" fill={hair} />;
  return null;
}

function FrontHair({ style, hair }: Look) {
  switch (style) {
    case 'kisa':
      return <path d="M30 44C27 20 73 20 70 44 67 34 62 33 50 33S33 34 30 44Z" fill={hair} />;
    case 'yan':
      return <path d="M30 45C25 17 75 15 71 45 68 35 58 35 46 28 42 34 32 36 30 45Z" fill={hair} />;
    case 'uzun':
      return <path d="M30 48C27 21 73 21 70 48 68 38 58 35 50 27 43 36 32 38 30 48Z" fill={hair} />;
    case 'kut':
      return <path d="M30 45C27 21 73 21 70 45 62 39 38 39 30 45Z" fill={hair} />;
    case 'topuz':
      return <path d="M30 44C28 21 72 21 70 44 66 32 58 31 50 31S34 32 30 44Z" fill={hair} />;
    case 'kivircik':
      return <path d="M31 42C35 27 45 36 50 30 56 37 66 28 69 42 67 22 33 22 31 42Z" fill={hair} />;
    case 'ortu':
      return <path d="M30 52C28 24 72 24 70 52 68 38 60 32 50 32S32 38 30 52Z" fill={hair} />;
    default:
      return null;
  }
}

/** name: gerçek dizinden gelen kişilerde çizim yerine baş harfler gösterilir. */
export function Face({ id, name, size = 64, title }: { id: string; name?: string; size?: number; title?: string }) {
  if (!LOOKS[id] && name) return <Initials id={id} name={name} size={size} />;
  const k = LOOKS[id] ?? FALLBACK;
  return (
    <svg className="face" width={size} height={size} viewBox="0 0 100 100" role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <clipPath id={`f-${id}`}>
        <circle cx="50" cy="50" r="50" />
      </clipPath>
      <g clipPath={`url(#f-${id})`}>
        <rect width="100" height="100" fill={k.bg} />
        <BackHair {...k} />
        <path d="M14 104C14 82 32 76 50 76S86 82 86 104Z" fill={k.top} />
        <path d="M42 62H58V76C58 84 42 84 42 76Z" fill={k.skin} />
        <path d="M42 68C46 73 54 73 58 68V72C53 77 47 77 42 72Z" fill="#00000022" />
        <path d="M31 46C31 28 69 28 69 46 69 63 60 70 50 70S31 63 31 46Z" fill={k.skin} />
        {k.beard && <path d="M31 48C32 56 38 55 42 56 46 53 54 53 58 56 62 55 68 56 69 48 70 66 60 73 50 73S30 66 31 48Z" fill={k.style === 'sifir' ? '#2a211d' : k.hair} />}
        <g className="blink" fill="#1b1512">
          <ellipse cx="42" cy="48" rx="2.6" ry="3.1" />
          <ellipse cx="58" cy="48" rx="2.6" ry="3.1" />
        </g>
        <path d="M38 42.500Q42 40 46 42M54 42Q58 40 62 42.500" stroke="#1b1512" strokeWidth="1.7" fill="none" strokeLinecap="round" opacity=".65" />
        <path d="M44 59.500Q50 64.500 56 59.500" stroke={k.beard ? '#fff' : '#7c3524'} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        {k.glasses && (
          <g fill="none" stroke="#1b1512" strokeWidth="1.9">
            <circle cx="42" cy="48" r="7" />
            <circle cx="58" cy="48" r="7" />
            <path d="M49 47.500h2M35 47l-4-1.500M65 47l4-1.500" />
          </g>
        )}
        <FrontHair {...k} />
        {k.style === 'ortu' && <path d="M30 60C38 80 62 80 70 60L75 92H25Z" fill={k.hair} />}
      </g>
    </svg>
  );
}

function Initials({ id, name, size }: { id: string; name: string; size: number }) {
  const words = name.trim().split(/\s+/);
  const letters = [words[0], words.length > 1 ? words[words.length - 1] : ''].map((w) => w.charAt(0).toLocaleUpperCase('tr')).join('');
  const bg = ['#ffd65a', '#a9dc7c', '#8fd3f7', '#ffb899'][[...id].reduce((n, c) => n + c.charCodeAt(0), 0) % 4];
  return (
    <svg className="face" width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="50" fill={bg} />
      <text x="50" y="64" textAnchor="middle" fontSize="40" fontWeight="700" fontFamily="var(--display)" fill="#10231b">
        {letters}
      </text>
    </svg>
  );
}
