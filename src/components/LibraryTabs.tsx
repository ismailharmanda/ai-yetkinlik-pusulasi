import { href } from '../lib/router';
import { Icon } from './Icon';

export function LibraryTabs({ active }: { active: 'mufredat' | 'prompt' | 'sozluk' }) {
  const tabs = [
    { id: 'mufredat', label: 'Müfredat', icon: 'book' as const, to: '/mufredat' },
    { id: 'prompt', label: 'Prompt kütüphanesi', icon: 'bulb' as const, to: '/prompt' },
    { id: 'sozluk', label: 'Sözlük', icon: 'layers' as const, to: '/sozluk' },
  ];
  return (
    <nav className="library-tabs" aria-label="Kütüphane">
      {tabs.map((t) => (
        <a key={t.id} href={href(t.to)} className={active === t.id ? 'active' : ''} aria-current={active === t.id ? 'page' : undefined}>
          <Icon name={t.icon} size={15} /> {t.label}
        </a>
      ))}
    </nav>
  );
}
