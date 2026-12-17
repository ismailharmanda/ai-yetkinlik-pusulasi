import { httpServices } from './http';
import { localServices } from './local';
import type { Services } from './ports';

// Tek birleşme noktası. Adres boşsa uygulama bugünkü gibi sunucusuz çalışır.
// Adres index.html içindeki <meta name="pusula-api"> etiketinden okunur: derlerken
// VITE_PUSULA_API ile dolar, istenirse derlenmiş dosyada da değiştirilebilir.

export function apiAddress(): string {
  const raw = document.querySelector<HTMLMetaElement>('meta[name="pusula-api"]')?.content.trim() ?? '';
  return raw.startsWith('%') ? '' : raw;
}

export const createServices = (api: string): Services => (api ? httpServices(api) : localServices);

export const services = createServices(typeof document === 'undefined' ? '' : apiAddress());
