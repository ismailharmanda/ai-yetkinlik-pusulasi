import { mkdirSync, readdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
import type { WorkshopItem } from '../src/lib/workshopItem.ts';
import type { Auth, Llm, Store, Stored, User } from './ports.ts';

// GELİŞTİRME parçaları: parolasız giriş, dosya deposu, sahte LLM.
// Yayında kullanılmaz; her birinin yerine gerçek karşılığı takılır.

const SEED = new URL('../src/data/atolye/', import.meta.url);
export const seed = (): WorkshopItem[] => readdirSync(SEED).filter((f) => f.endsWith('.json')).map((f) => JSON.parse(readFileSync(new URL(f, SEED), 'utf8')) as WorkshopItem);

/** file boşsa yalnızca bellekte tutar (testler). */
export function fileStore(file?: string): Store {
  let items: Stored[] = seed();
  try {
    if (file) items = JSON.parse(readFileSync(file, 'utf8')) as Stored[];
  } catch {
    /* ilk açılış: örneklerle başlar */
  }
  const save = () => {
    if (!file) return;
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(`${file}.yeni`, JSON.stringify(items, null, 2));
    renameSync(`${file}.yeni`, file);
  };
  return {
    list: async () => items,
    put: async (item) => {
      items = [item, ...items.filter((i) => i.id !== item.id)];
      save();
    },
    remove: async (id) => {
      items = items.filter((i) => i.id !== id);
      save();
    },
  };
}

const PEOPLE = new Map<string, User>([
  ['ekleyen', { id: 'ekleyen', name: 'Deneme Ekleyen', role: 'qa' }],
  ['onaylayan', { id: 'onaylayan', name: 'Deneme Onaylayan', role: 'pm', canApprove: true }],
]);

/** Parola sormaz: /giris?kim=ekleyen ya da /giris?kim=onaylayan */
export const devAuth: Auth = {
  signInUrl: '/giris',
  user: async (req) => PEOPLE.get(/(?:^|;\s*)pusula-deneme=(\w+)/.exec(req.headers.cookie ?? '')?.[1] ?? '') ?? null,
  route(url, res) {
    if (url.pathname !== '/giris') return false;
    const who = url.searchParams.get('kim');
    if (who !== null) {
      res.writeHead(303, { location: '/#/atolye', 'set-cookie': `pusula-deneme=${PEOPLE.has(who) ? who : ''}; HttpOnly; SameSite=Lax; Path=/` });
      res.end();
    } else {
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
      res.end(`<!doctype html><html lang="tr"><meta name="viewport" content="width=device-width"><title>Deneme girişi</title><body style="font:18px system-ui;padding:40px"><h1>Deneme girişi</h1><p>Yalnızca geliştirme içindir.</p>${[...PEOPLE].map(([id, u]) => `<p><a href="/giris?kim=${id}">${u.name}</a></p>`).join('')}<p><a href="/giris?kim=">Çıkış</a></p></body></html>`);
    }
    return true;
  },
};

/** Bir modele bağlanmaz; akışın çalıştığını gösterir. */
export const fakeLlm: Llm = {
  async *ask(prompt, signal) {
    const words = `Bu bir deneme cevabı, gerçek bir model bağlı değil. ${prompt.length} karakterlik prompt’un sunucuya ulaştı. Buraya şirketin AI servisi takılınca gerçek cevap gelecek.`.split(/(?<= )/);
    for (const w of words) {
      if (signal.aborted) return;
      yield w;
      await wait(25);
    }
  },
};
