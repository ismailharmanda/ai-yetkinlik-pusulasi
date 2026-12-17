import { Search, Settings as SettingsIcon, ShieldCheck, Wifi, WifiOff } from 'lucide-react';
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { Logo } from './components/Logo';
import { Signpost } from './components/Signpost';
import { SearchModal } from './components/SearchModal';
import { Toasts } from './components/Toasts';
import { useOfflineStatus } from './lib/offline';
import { PLACES, placeOf } from './lib/places';
import { href, navigate, useLocation, useScrollTopOnPathChange, type Location } from './lib/router';
import { exitDemo, useAppState } from './lib/store';
import { Catalog } from './pages/Catalog';
import { Certificate } from './pages/Certificate';
import { Community, MentorForm } from './pages/Community';
import { Compass } from './pages/Compass';
import { DemoLauncher } from './pages/Demo';
import { ExpertDetail, Experts } from './pages/Experts';
import { Glossary } from './pages/Glossary';
import { Home } from './pages/Home';
import { ModuleDetail } from './pages/ModuleDetail';
import { MyRoute } from './pages/MyRoute';
import { PromptBuilder } from './pages/PromptBuilder';
import { Settings } from './pages/Settings';
import { Wizard } from './pages/Wizard';
import { Workshop } from './pages/Workshop';
import { WorkshopAdd } from './pages/WorkshopAdd';
import { WorkshopDetail } from './pages/WorkshopDetail';

function screen(loc: Location): ReactNode {
  const [a, b] = loc.segments;
  switch (a) {
    case undefined:
      return <Home />;
    case 'sihirbaz':
      return <Wizard from={loc.query.get('rol')} />;
    case 'rotam':
      return <MyRoute />;
    case 'modul':
      return <ModuleDetail key={b} id={b} />;
    case 'uzmanlar':
      return <Experts query={loc.query.get('q') ?? ''} />;
    case 'uzman':
      return <ExpertDetail id={b} />;
    case 'mufredat':
      return <Catalog track={b} />;
    case 'atolye':
      if (b === 'ekle') return <WorkshopAdd key={loc.query.toString()} kind={loc.query.get('tur') ?? undefined} edit={loc.query.get('duzenle') ?? undefined} />;
      if (b === 'kur') return <PromptBuilder />;
      return b ? <WorkshopDetail key={b} id={b} /> : <Workshop query={loc.query} />;
    case 'prompt': // eski bağlantılar
      return <Workshop query={new URLSearchParams({ tur: 'prompt' })} />;
    case 'sozluk':
      return <Glossary focus={b} />;
    case 'pusulam':
      return <Compass key={b ?? 'pusula'} mode={b} />;
    case 'belge':
      return <Certificate />;
    case 'topluluk':
      return b === 'mentor' ? <MentorForm /> : <Community />;
    case 'ayarlar':
      return <Settings />;
    case 'demo':
      return <DemoLauncher personaId={b} target={loc.query.get('hedef')} />;
    default:
      return <Signpost title="Yolu şaşırdık" text="Aradığın yer haritada yok. Buradan devam edebilirsin." />;
  }
}

const land = (color: string) => ({ '--place': color }) as CSSProperties;

export function App() {
  const loc = useLocation();
  const here = placeOf(loc);
  const { theme, profile } = useAppState();
  const [searching, setSearching] = useState(false);
  useScrollTopOnPathChange(loc.path);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'system') delete root.dataset.theme;
    else root.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const onKey = (ev: KeyboardEvent) => {
      const t = ev.target;
      const typing = t instanceof HTMLElement && (t.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName));
      if ((ev.key === 'k' && (ev.metaKey || ev.ctrlKey)) || (ev.key === '/' && !typing)) {
        ev.preventDefault();
        setSearching(true);
      }
    };
    const open = () => setSearching(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('pusula:ara', open);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pusula:ara', open);
    };
  }, []);

  useEffect(() => setSearching(false), [loc.path]);

  return (
    <div className={`app ${['modul', 'sihirbaz'].includes(loc.segments[0]) ? 'focus' : ''}`} style={land(here.color)}>
      <div className="rail no-print">
        <a className="logo" href={href('/')} aria-label="AI Yetkinlik Pusulası, ana sayfa">
          <Logo size={46} />
        </a>
        <nav aria-label="Ana menü">
          {PLACES.map((p) => (
            <a key={p.id} className="stop" href={href(p.to)} style={land(p.color)} title={p.purpose} aria-current={p.id === here.id ? 'page' : undefined}>
              <p.icon size={23} aria-hidden />
              <span>{p.label}</span>
            </a>
          ))}
        </nav>
        <div className="foot">
          <button type="button" className="stop" onClick={() => setSearching(true)} title="Ctrl+K ya da /">
            <Search size={21} aria-hidden /> Ara
          </button>
          <a className="stop" href={href('/ayarlar')}>
            <SettingsIcon size={21} aria-hidden /> Ayarlar
          </a>
          <NetStatus />
        </div>
      </div>
      <main id="icerik" tabIndex={-1}>
        {profile?.demo && loc.segments[0] !== 'sihirbaz' && (
          <p className="demo-bar no-print">
            <span>
              Örnek: <strong>{profile.name}</strong>
            </span>
            <a className="b mini" href={href('/sihirbaz')}>
              Kendi rotam
            </a>
            <button type="button" className="b mini" onClick={() => (exitDemo(), navigate(href('/')))}>
              Çık
            </button>
          </p>
        )}
        {screen(loc)}
      </main>
      {searching && <SearchModal onClose={() => setSearching(false)} />}
      <Toasts />
    </div>
  );
}

function NetStatus() {
  const { online, mode } = useOfflineStatus();
  const ready = mode === 'file' || mode === 'installed';
  const Icon = !online ? WifiOff : ready ? ShieldCheck : Wifi;
  return (
    <span className="net" title={ready ? 'İnternet kesilse de çalışır' : 'Bir kez yenileyince internetsiz de açılır'}>
      <Icon size={18} aria-hidden />
      <span>{!online ? 'Çevrimdışı' : ready ? 'Çevrimdışı hazır' : 'Çevrimiçi'}</span>
    </span>
  );
}
