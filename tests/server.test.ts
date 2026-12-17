import type { AddressInfo } from 'node:net';
import type { Server } from 'node:http';
import { afterEach, describe, expect, it } from 'vitest';
import { createApp } from '../server/app';
import { devAuth, fakeLlm, fileStore } from '../server/dev';
import type { Llm } from '../server/ports';
import { EXPERTS } from '../src/data/experts';
import type { WorkshopItem } from '../src/lib/workshopItem';
import { httpServices } from '../src/services/http';

// Arayüzün istemcisi ile örnek sunucu karşılıklı konuşur: sözleşme iki uçtan birden sınanır.

const item: WorkshopItem = { id: 'ozet', kind: 'prompt', title: 'Özet', does: 'Uzun metni üç maddede özetler.', roles: [], body: 'Şu metni üç maddede özetle: [metin]', by: 'Başkası', added: '2020-01-01', checkedBy: 'Kendim' };

let open: Server | undefined;
afterEach(() => open?.close());

async function start(llm: Llm | null = fakeLlm) {
  open = createApp({ auth: devAuth, store: fileStore(), llm, experts: async () => EXPERTS });
  await new Promise<void>((r) => open!.listen(0, '127.0.0.1', r));
  const api = `http://127.0.0.1:${(open.address() as AddressInfo).port}/api`;
  const as = (who: string) => httpServices(api, (url, init) => fetch(url, { ...init, headers: { ...init?.headers, cookie: `pusula-deneme=${who}` } }));
  return { api, guest: as(''), adder: as('ekleyen'), approver: as('onaylayan') };
}

describe('örnek sunucu', () => {
  it('ekle, onayla, yayınla', async () => {
    const { guest, adder, approver } = await start();
    const ids = async (s: typeof guest) => (await s.workshop.list()).map((i) => i.id);

    await expect(guest.workshop.submit!(item)).rejects.toThrow('Giriş yapman gerekiyor.');
    const saved = await adder.workshop.submit!(item);
    // Ad, tarih ve onay tarayıcıdan değil sunucudan gelir
    expect(saved).toMatchObject({ by: 'Deneme Ekleyen', pending: true });
    expect(saved.checkedBy).toBeUndefined();
    expect(saved.added).not.toBe('2020-01-01');
    expect(saved).not.toHaveProperty('owner');

    expect(await ids(guest)).not.toContain('ozet');
    expect(await ids(adder)).toContain('ozet');
    expect(await ids(approver)).toContain('ozet');

    await expect(adder.workshop.approve!('ozet')).rejects.toThrow('Bunun için yetkin yok.');
    expect(await approver.workshop.approve!('ozet')).toMatchObject({ checkedBy: 'Deneme Onaylayan' });
    expect(await ids(guest)).toContain('ozet');
  });

  it('yayındaki öğenin üstüne yazılamaz, gizli bilgi sunucuda da reddedilir', async () => {
    const { adder, approver } = await start();
    await expect(adder.workshop.submit!({ ...item, id: 'test-yazari' })).rejects.toThrow('Bu adla bir öğe zaten var.');
    await expect(adder.workshop.submit!({ ...item, body: 'Müşteri: 12345678901 için özet yaz' })).rejects.toMatchObject({ status: 422 });
    await approver.workshop.submit!(item);
    await expect(approver.workshop.approve!('ozet')).rejects.toMatchObject({ status: 403 });
  });

  it('kaldırma: onaylayan ya da ekleyen yapabilir', async () => {
    const { guest, adder, approver } = await start();
    await expect(adder.workshop.remove!('test-yazari')).rejects.toMatchObject({ status: 403 });
    await approver.workshop.remove!('test-yazari');
    expect((await guest.workshop.list()).some((i) => i.id === 'test-yazari')).toBe(false);
    await adder.workshop.submit!(item);
    await adder.workshop.remove!('ozet');
  });

  it('LLM: yalnızca giriş yapana açık, cevap akar, yoksa kapalı görünür', async () => {
    const { guest, adder } = await start();
    expect((await guest.session()).assistant).toBe(false);
    expect((await adder.session()).assistant).toBe(true);
    await expect(guest.assistant.ask('merhaba', { onText: () => {} })).rejects.toThrow('Giriş');
    let steps = 0;
    expect(await adder.assistant.ask('merhaba', { onText: () => steps++ })).toContain('deneme cevabı');
    expect(steps).toBeGreaterThan(2);
    open!.close();
    const off = await start(null);
    expect((await off.adder.session()).assistant).toBe(false);
  });

  it('konu anlama: yalnızca bilinen konular döner', async () => {
    const { adder, guest } = await start({ async *ask() { yield 'rag, uydurma-konu, '; yield 'agents'; } });
    expect(await adder.experts.topics!('belgelerden cevap')).toEqual(['rag', 'agents']);
    expect(await guest.experts.topics!('belgelerden cevap')).toEqual([]);
  });

  it('form gönderimi, bozuk ve aşırı büyük istek reddedilir', async () => {
    const { api } = await start();
    const send = (body: string, type = 'application/json') => fetch(`${api}/workshop`, { method: 'POST', body, headers: { 'content-type': type, cookie: 'pusula-deneme=ekleyen' } }).then((r) => r.status);
    expect(await send('a=1', 'application/x-www-form-urlencoded')).toBe(415);
    expect(await send('{bozuk')).toBe(400);
    expect(await send(JSON.stringify({ body: 'x'.repeat(70_000) }))).toBe(413);
    expect((await fetch(`${api}/workshop/%E0%A4%A/approve`, { method: 'POST' })).status).toBe(400);
    // Tanınmayan ad kimseye dönüşmez
    const odd = await fetch(`${api}/session`, { headers: { cookie: 'pusula-deneme=constructor' } });
    expect(((await odd.json()) as { user: unknown }).user).toBeNull();
  });
});
