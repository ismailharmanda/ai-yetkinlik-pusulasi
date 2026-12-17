import { describe, expect, it, vi } from 'vitest';
import { EXPERTS } from '../src/data/experts';
import type { WorkshopItem } from '../src/lib/workshopItem';
import { createServices } from '../src/services';
import { ApiError, httpServices } from '../src/services/http';
import { findExperts } from '../src/services/live';

const item: WorkshopItem = { id: 'ozet', kind: 'prompt', title: 'Özet', does: 'Uzun metni üç maddede özetler.', roles: [], body: 'Şu metni üç maddede özetle: [metin]', by: 'Deneme', added: '2026-12-17' };

/** Verilen cevapları dönen sahte sunucu; gelen istekleri kaydeder. */
function server(routes: Record<string, () => Response>) {
  const seen: { url: string; init?: RequestInit }[] = [];
  const fetcher = (async (url: string, init?: RequestInit) => {
    seen.push({ url, init });
    return routes[url]?.() ?? new Response('', { status: 404 });
  }) as unknown as typeof fetch;
  return { seen, fetcher };
}
const json = (v: unknown, status = 200) => new Response(JSON.stringify(v), { status });

describe('servis seçimi', () => {
  it('adres yoksa yerel, varsa sunucu', async () => {
    const local = createServices('');
    expect(local.mode).toBe('local');
    expect(local.workshop.submit).toBeUndefined();
    expect((await local.session()).assistant).toBe(false);
    expect(createServices('/api').mode).toBe('http');
  });

  it('yerel sürüm ağa çıkmaz', async () => {
    const spy = vi.spyOn(globalThis, 'fetch');
    const s = createServices('');
    await Promise.all([s.session(), s.workshop.list(), s.experts.list()]);
    await expect(s.assistant.ask('x', { onText: () => {} })).rejects.toThrow();
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });
});

describe('sunucu sözleşmesi', () => {
  it('kurallara uymayan öğeyi göstermez', async () => {
    const { fetcher } = server({ '/api/workshop': () => json([item, { ...item, id: 'bozuk', body: '' }]) });
    expect((await httpServices('/api/', fetcher).workshop.list()).map((i) => i.id)).toEqual(['ozet']);
  });

  it('ekleme oturum çereziyle ve JSON olarak gider', async () => {
    const { fetcher, seen } = server({ '/api/workshop': () => json({ ...item, pending: true }, 201) });
    expect((await httpServices('/api', fetcher).workshop.submit!(item)).pending).toBe(true);
    expect(seen[0].init).toMatchObject({ method: 'POST', credentials: 'include' });
    expect(JSON.parse(String(seen[0].init?.body))).toEqual(item);
  });

  it('hatayı anlaşılır cümleyle verir', async () => {
    const { fetcher } = server({ '/api/workshop': () => json({}, 401) });
    await expect(httpServices('/api', fetcher).workshop.submit!(item)).rejects.toThrow('Giriş yapman gerekiyor.');
    const down = (async () => { throw new TypeError('ağ yok'); }) as unknown as typeof fetch;
    await expect(httpServices('/api', down).workshop.list()).rejects.toBeInstanceOf(ApiError);
  });

  it('LLM cevabı parça parça gelir', async () => {
    const parts = ['Merha', 'ba, şu', ' özet.'].map((t) => new TextEncoder().encode(t));
    const body = new ReadableStream({ start(c) { parts.forEach((p) => c.enqueue(p)); c.close(); } });
    const { fetcher } = server({ '/api/assistant': () => new Response(body) });
    const seen: string[] = [];
    expect(await httpServices('/api', fetcher).assistant.ask('özetle', { onText: (t) => seen.push(t) })).toBe('Merhaba, şu özet.');
    expect(seen[0]).toBe('Merha');
  });
});

describe('uzman bulma', () => {
  it('yerelde tanınan soruda servise gidilmez', async () => {
    const topics = vi.fn();
    expect((await findExperts(EXPERTS, 'Playwright testi', {}, topics)).fallback).toBe(false);
    expect(topics).not.toHaveBeenCalled();
  });

  it('tanınmayan soruda servisin bulduğu konu kullanılır, servis yoksa yerele düşer', async () => {
    const q = 'zzqq wwkk';
    expect((await findExperts(EXPERTS, q, {}, undefined)).fallback).toBe(true);
    const r = await findExperts(EXPERTS, q, {}, async () => ['rag']);
    expect(r.fallback).toBe(false);
    expect(r.matches[0].matchedTags).toContain('rag');
    expect((await findExperts(EXPERTS, q, {}, async () => { throw new Error('kapalı'); })).fallback).toBe(true);
  });
});
