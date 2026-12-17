import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { TAGS } from '../src/data/tags.ts';
import { problems, type WorkshopItem } from '../src/lib/workshopItem.ts';
import type { Parts, Stored, User } from './ports.ts';

// Arayüzün beklediği uç noktalar (sözleşme: docs/MIMARI.md). Kurallar burada;
// giriş, depo ve LLM dışarıdan takılır.

const LIMIT = 64 * 1024;
const ASKS_PER_MINUTE = 20;

class Refuse extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function body(req: IncomingMessage): Promise<Record<string, unknown>> {
  // JSON şartı, başka sitelerden gelen form gönderimlerini de durdurur
  if (!req.headers['content-type']?.startsWith('application/json')) throw new Refuse(415, 'JSON bekleniyor');
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const c of req) {
    size += (c as Buffer).length;
    if (size > LIMIT) throw new Refuse(413, 'Çok büyük');
    chunks.push(c as Buffer);
  }
  try {
    const v: unknown = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (v && typeof v === 'object' && !Array.isArray(v)) return v as Record<string, unknown>;
  } catch {
    /* aşağıda reddedilir */
  }
  throw new Refuse(400, 'Bozuk JSON');
}

const text = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '') || undefined;

export function createApp({ auth, store, llm, experts }: Parts, page?: (path: string, res: ServerResponse) => void) {
  const asks = new Map<string, number[]>();

  const show = ({ owner: _, ...item }: Stored): WorkshopItem => item;
  const sees = (u: User | null, i: Stored) => !i.pending || (!!u && (u.canApprove || i.owner === u.id));

  function spend(u: User) {
    const now = Date.now();
    const recent = (asks.get(u.id) ?? []).filter((t) => now - t < 60_000);
    if (recent.length >= ASKS_PER_MINUTE) throw new Refuse(429, 'Biraz bekle');
    asks.set(u.id, [...recent, now]);
  }

  async function api(req: IncomingMessage, res: ServerResponse, path: string) {
    const json = (status: number, v: unknown) => {
      res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
      res.end(JSON.stringify(v));
    };
    const user = await auth.user(req);
    const signedIn = () => {
      if (!user) throw new Refuse(401, 'Giriş gerekiyor');
      return user;
    };
    const one = async (id: string) => {
      const i = (await store.list()).find((x) => x.id === id);
      if (!i || !sees(user, i)) throw new Refuse(404, 'Yok');
      return i;
    };
    let parts: string[];
    try {
      parts = path.split('/').map(decodeURIComponent);
    } catch {
      throw new Refuse(400, 'Bozuk adres');
    }
    const [, , area, id, action] = parts;
    const call = `${req.method} ${area}${id ? '/:id' : ''}${action ? `/${action}` : ''}`;

    switch (call) {
      case 'GET session':
        return json(200, { user: user && { name: user.name, role: user.role, canApprove: !!user.canApprove }, assistant: !!llm && !!user, signInUrl: auth.signInUrl });

      case 'GET workshop':
        return json(200, (await store.list()).filter((i) => sees(user, i)).map(show));

      case 'POST workshop': {
        const u = signedIn();
        const b = await body(req);
        // Kim, ne zaman ve onay bilgisi tarayıcıdan alınmaz
        const item = {
          id: text(b.id, 60) ?? '',
          kind: b.kind,
          title: text(b.title, 60) ?? '',
          does: text(b.does, 200) ?? '',
          roles: Array.isArray(b.roles) ? b.roles.filter((r) => typeof r === 'string').slice(0, 12) : [],
          body: text(b.body, 40_000),
          install: text(b.install, 500),
          access: text(b.access, 300),
          tryWith: text(b.tryWith, 200),
          link: text(b.link, 500),
          by: u.name,
          added: new Date().toISOString().slice(0, 10),
          pending: true,
          owner: u.id,
        } as Stored;
        if (problems(item).length) throw new Refuse(422, problems(item).join(' '));
        const old = (await store.list()).find((i) => i.id === item.id);
        // Kişi yalnızca kendi bekleyen öğesini değiştirebilir
        if (old && !(old.pending && old.owner === u.id)) throw new Refuse(409, 'Bu ad alınmış');
        await store.put(item);
        return json(201, show(item));
      }

      case 'POST workshop/:id/approve': {
        const u = signedIn();
        if (!u.canApprove) throw new Refuse(403, 'Yetkin yok');
        await body(req);
        const { pending: _, ...item } = await one(id);
        if (item.owner === u.id) throw new Refuse(403, 'Kendi eklediğini başkası onaylamalı');
        await store.put({ ...item, checkedBy: u.name });
        return json(200, show({ ...item, checkedBy: u.name }));
      }

      case 'DELETE workshop/:id': {
        const u = signedIn();
        const i = await one(id);
        if (!u.canApprove && i.owner !== u.id) throw new Refuse(403, 'Yetkin yok');
        await store.remove(i.id);
        return json(200, {});
      }

      case 'GET experts':
        return json(200, await experts());

      case 'POST topics': {
        const b = await body(req);
        if (!llm || !user) return json(200, []);
        spend(user);
        const list = TAGS.map((t) => `${t.id}: ${t.label}`).join('\n');
        let out = '';
        for await (const t of llm.ask(`Soruya en uygun en fazla 3 konunun kimliğini virgülle ayırarak yaz, başka bir şey yazma.\n\nKonular:\n${list}\n\nSoru: ${text(b.query, 500) ?? ''}`, AbortSignal.timeout(8000))) out += t;
        const known = new Set<string>(TAGS.map((t) => t.id));
        return json(200, out.split(/[\s,]+/).filter((t) => known.has(t)).slice(0, 3));
      }

      case 'POST assistant': {
        const u = signedIn();
        if (!llm) throw new Refuse(404, 'LLM bağlı değil');
        const prompt = text((await body(req)).prompt, 20_000);
        if (!prompt) throw new Refuse(400, 'Boş');
        spend(u);
        const stop = new AbortController();
        res.on('close', () => stop.abort());
        res.writeHead(200, { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'x-accel-buffering': 'no' });
        for await (const t of llm.ask(prompt, stop.signal)) res.write(t);
        return res.end();
      }

      default:
        throw new Refuse(404, 'Yok');
    }
  }

  return createServer(async (req, res) => {
    res.setHeader('x-content-type-options', 'nosniff');
    res.setHeader('referrer-policy', 'same-origin');
    res.setHeader('x-frame-options', 'SAMEORIGIN');
    try {
      const url = new URL(req.url ?? '/', 'http://yerel');
      if (auth.route?.(url, res)) return;
      if (url.pathname.startsWith('/api/')) return await api(req, res, url.pathname);
      if (page && req.method === 'GET') return page(url.pathname, res);
      throw new Refuse(404, 'Yok');
    } catch (e) {
      if (res.headersSent) return void res.destroy();
      const known = e instanceof Refuse;
      if (!known) console.error(e);
      res.writeHead(known ? e.status : 500, { 'content-type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: known ? e.message : 'Beklenmeyen hata' }));
    }
  });
}
