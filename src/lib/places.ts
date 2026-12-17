import { BookOpen, Compass, House, MessagesSquare, Route, type LucideIcon } from 'lucide-react';
import type { Location } from './router';

// Uygulamadaki beş yer. Menü, ana sayfadaki harita ve sayfa renkleri aynı listeden beslenir,
// böylece bir ekranın adı, rengi ve amacı her yerde aynı kalır.

export type PlaceId = 'home' | 'route' | 'ask' | 'library' | 'me';

export interface Place {
  id: PlaceId;
  to: string;
  label: string;
  /** Tek nefeste: burada ne yaparım? */
  purpose: string;
  color: string;
  icon: LucideIcon;
  owns: string[];
}

export const PLACES: Place[] = [
  { id: 'home', to: '/', label: 'Ana sayfa', purpose: 'Haritaya dön', color: 'var(--land-home)', icon: House, owns: ['', 'demo'] },
  { id: 'route', to: '/rotam', label: 'Rotam', purpose: 'Sırayla öğren', color: 'var(--land-route)', icon: Route, owns: ['rotam', 'sihirbaz', 'modul'] },
  { id: 'ask', to: '/uzmanlar', label: 'Kime sorayım?', purpose: 'Doğru kişiyi bul', color: 'var(--land-ask)', icon: MessagesSquare, owns: ['uzmanlar', 'uzman', 'topluluk'] },
  { id: 'library', to: '/mufredat', label: 'Kütüphane', purpose: 'Modül, atölye, terim', color: 'var(--land-library)', icon: BookOpen, owns: ['mufredat', 'atolye', 'prompt', 'sozluk'] },
  { id: 'me', to: '/pusulam', label: 'Pusulam', purpose: 'Nerede olduğunu gör', color: 'var(--land-me)', icon: Compass, owns: ['pusulam', 'belge', 'ayarlar'] },
];

export const PLACE = Object.fromEntries(PLACES.map((p) => [p.id, p])) as Record<PlaceId, Place>;

export function placeOf(loc: Location): Place {
  const first = loc.segments[0] ?? '';
  return PLACES.find((p) => p.owns.includes(first)) ?? PLACES[0];
}
