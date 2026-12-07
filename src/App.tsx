import { useEffect, useState, type ReactNode } from 'react';
import { Icon, type IconName } from './components/Icon';
import { SearchModal } from './components/SearchModal';
import { Toasts } from './components/Toasts';
import { useOfflineStatus } from './lib/offline';
import { href, useLocation, useScrollTopOnPathChange, type Location } from './lib/router';
import { setTheme, useAppState, type ThemeChoice } from './lib/store';
import { Catalog } from './pages/Catalog';
import { Certificate } from './pages/Certificate';
import { Compass } from './pages/Compass';
import { Glossary } from './pages/Glossary';
import { Prompts } from './pages/Prompts';
import { Community, MentorForm } from './pages/Community';
import { DemoLauncher } from './pages/Demo';
import { ExpertDetail, Experts } from './pages/Experts';
import { Home } from './pages/Home';
import { ModuleDetail } from './pages/ModuleDetail';
import { MyRoute } from './pages/MyRoute';
import { Settings } from './pages/Settings';
import { Wizard } from './pages/Wizard';

const NAV: { to: string; label: string; icon: IconName; match: (l: Location) => boolean }[] = [
  { to: '/', label: 'Pusula', icon: 'compass', match: (l) => l.path === '/' },
  { to: '/rotam', label: 'Rotam', icon: 'route', match: (l) => ['rotam', 'sihirbaz', 'modul', 'pusulam', 'belge'].includes(l.segments[0]) },
  { to: '/uzmanlar', label: 'Kime sorayım?', icon: 'users', match: (l) => ['uzmanlar', 'uzman'].includes(l.segments[0]) },
  { to: '/mufredat', label: 'Kütüphane', icon: 'book', match: (l) => ['mufredat', 'prompt', 'sozluk'].includes(l.segments[0]) },
  { to: '/topluluk', label: 'Topluluk', icon: 'chat', match: (l) => l.segments[0] === 'topluluk' },
];

function route(loc: Location): ReactNode {
  const [a, b] = loc.segments;
  switch (a) {
    case undefined:
      return <Home />;
    case 'sihirbaz':
      return <Wizard />;
    case 'rotam':
      return <MyRoute view={loc.query.get('gorunum') === 'hafta' ? 'weeks' : 'phases'} />;
    case 'modul':
      return <ModuleDetail id={b} />;
    case 'uzmanlar':
      return <Experts query={loc.query.get('q') ?? ''} />;
    case 'uzman':
      return <ExpertDetail id={b} />;
    case 'mufredat':
      return <Catalog track={b} />;
    case 'prompt':
      return <Prompts />;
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
      return <NotFound />;
  }
}

export function App() {
  const loc = useLocation();
  useScrollTopOnPathChange(loc.path);
  const status = useOfflineStatus();
  const { theme } = useAppState();
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'system') delete root.dataset.theme;
    else root.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const onKey = (ev: KeyboardEvent) => {
      const t = ev.target;
      const typing = t instanceof HTMLElement && (t.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName));
      const k = ev.key;
      if ((k === 'k' && (ev.metaKey || ev.ctrlKey)) || (k === '/' && !typing)) {
        ev.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => setSearchOpen(false), [loc.path]);

  return (
    <div className="app">
      <a className="skip-link" href="#icerik" onClick={(e) => { e.preventDefault(); document.getElementById('icerik')?.focus(); }}>
        İçeriğe geç
      </a>
      <header className="topbar">
        <div className="topbar-inner">
          <a className="brand" href={href('/')}>
            <span className="brand-mark" aria-hidden="true">
              <Icon name="compass" size={20} />
            </span>
            <span className="brand-text">
              <strong>AI Yetkinlik Pusulası</strong>
              <small>adesso içi · AI Community</small>
            </span>
          </a>
          <nav className="nav-desktop" aria-label="Ana menü">
            {NAV.map((n) => (
              <a key={n.to} href={href(n.to)} className={n.match(loc) ? 'active' : ''} aria-current={n.match(loc) ? 'page' : undefined}>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="topbar-right">
            <button type="button" className="search-btn" onClick={() => setSearchOpen(true)} aria-label="Ara (Ctrl+K)" title="Ara (Ctrl+K ya da /)">
              <Icon name="search" size={16} />
              <span>Ara</span>
              <kbd>⌘K</kbd>
            </button>
            <StatusPill online={status.online} mode={status.mode} />
            <ThemeButton theme={theme} />
            <a className={`icon-btn ${loc.segments[0] === 'ayarlar' ? 'active' : ''}`} href={href('/ayarlar')} aria-label="Ayarlar ve veriler" title="Ayarlar ve veriler">
              <Icon name="sliders" />
            </a>
          </div>
        </div>
      </header>

      <main id="icerik" tabIndex={-1} className="main">
        {route(loc)}
      </main>

      <footer className="site-footer">
        <span>AI Yetkinlik Pusulası · Ekip A · MVP</span>
        <span>Uzman kartları sentetiktir. Tüm içerik bu cihazda; hiçbir veri dışarı gönderilmez.</span>
      </footer>

      {searchOpen && <SearchModal onClose={() => setSearchOpen(false)} />}
      <Toasts />

      <nav className="nav-mobile" aria-label="Ana menü">
        {NAV.map((n) => (
          <a key={n.to} href={href(n.to)} className={n.match(loc) ? 'active' : ''} aria-current={n.match(loc) ? 'page' : undefined}>
            <Icon name={n.icon} size={20} />
            <span>{n.label === 'Kime sorayım?' ? 'Uzman' : n.label}</span>
          </a>
        ))}
      </nav>
    </div>
  );
}

const THEME_NEXT: Record<ThemeChoice, ThemeChoice> = { system: 'light', light: 'dark', dark: 'system' };
const THEME_LABEL: Record<ThemeChoice, string> = { system: 'Tema: sistem', light: 'Tema: açık', dark: 'Tema: koyu' };

function ThemeButton({ theme }: { theme: ThemeChoice }) {
  return (
    <button type="button" className="icon-btn" onClick={() => setTheme(THEME_NEXT[theme])} aria-label={`${THEME_LABEL[theme]} — değiştir`} title={`${THEME_LABEL[theme]} (değiştirmek için tıkla)`}>
      <Icon name={theme === 'dark' ? 'moon' : theme === 'light' ? 'sun' : 'contrast'} />
    </button>
  );
}

function StatusPill({ online, mode }: { online: boolean; mode: string }) {
  const ready = mode === 'file' || mode === 'installed';
  const text = !online ? 'Çevrimdışı' : ready ? 'Çevrimdışı hazır' : mode === 'dev' ? 'Geliştirme' : 'Çevrimiçi';
  const title = !online
    ? 'İnternet yok — tüm içerik cihazında olduğu için uygulama çalışmaya devam ediyor.'
    : ready
      ? 'İnternet kesilse de uygulama çalışır.'
      : 'Sayfayı bir kez yeniledikten sonra çevrimdışı da açılır.';
  return (
    <a className={`status-pill ${!online ? 'is-offline' : ready ? 'is-ready' : ''}`} href={href('/ayarlar')} title={title}>
      <Icon name={!online ? 'offline' : 'shield'} size={14} />
      <span>{text}</span>
    </a>
  );
}

function NotFound() {
  return (
    <div className="page narrow">
      <h1>Sayfa bulunamadı</h1>
      <p className="lead">Aradığın sayfa yok ya da taşınmış.</p>
      <a className="btn btn-primary" href={href('/')}>
        Pusulaya dön
      </a>
    </div>
  );
}
