import { describe, expect, it } from 'vitest';
import { ROLES } from '../src/data/roles';
import { MODULES } from '../src/data/modules';
import { PROMPT_DOES } from '../src/data/promptDoes';
import { allItems, browse, FILES, related, sample } from '../src/lib/workshop';
import { filePath, hasSecret, KIND_IDS, problems, slug, type WorkshopItem } from '../src/lib/workshopItem';

const roleIds = new Set<string>(ROLES.map((r) => r.id));
const ALL = allItems(FILES);
const paths = Object.keys(import.meta.glob('../src/data/atolye/*.json'));

describe('atölye dosyaları', () => {
  it.each(FILES.map((i) => [i.id, i] as const))('%s yayına hazır', (_, item) => {
    expect(problems(item)).toEqual([]);
    expect(item.roles.every((r) => roleIds.has(r))).toBe(true);
    expect(item.added).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    if (item.body && (item.kind === 'skill' || item.kind === 'agent')) expect(filePath(item)).toContain(item.id);
  });

  it('dosya adı öğenin kimliğiyle aynı, kimlikler tekil', () => {
    expect(paths.map((p) => p.split('/').pop()!.replace('.json', '')).sort()).toEqual(FILES.map((i) => i.id).sort());
    expect(new Set(ALL.map((i) => i.id)).size).toBe(ALL.length);
  });

  it('her türden örnek var', () => {
    for (const k of KIND_IDS) expect(browse(ALL, { kind: k }).length).toBeGreaterThan(2);
  });
});

describe('kart metinleri', () => {
  it('her hazır prompt’un ne işe yaradığı yazılı, karta sığıyor', () => {
    expect(Object.keys(PROMPT_DOES).sort()).toEqual(MODULES.map((m) => m.id).sort());
    for (const m of MODULES) expect(PROMPT_DOES[m.id], m.id).toHaveLength(m.prompts.length);
    for (const i of ALL) expect(i.does.length, i.id).toBeLessThanOrEqual(86);
  });

  it('örnek, prompt’ta asıl görevle; agent’ta dosya adı olmadan başlar', () => {
    expect(sample(ALL.find((i) => i.id === 'frontend-03-streaming-chat-ui-1')!)).toMatch(/^\[endpoint\] adresine/);
    expect(sample(ALL.find((i) => i.id === 'erisilebilirlik-denetcisi')!)).toBe('Ödeme ekranına bak');
  });

  it('öneriler dört tane, kendisi yok, önce aynı tür', () => {
    for (const i of ALL) {
      const list = related(ALL, i);
      expect(list, i.id).toHaveLength(4);
      expect(list.some((x) => x.id === i.id)).toBe(false);
      expect(list[0].kind).toBe(i.kind);
    }
  });
});

describe('göz atma', () => {
  it('rol seçince başka role özel olanlar gelmez, ortak olanlar kalır', () => {
    const list = browse(ALL, { role: 'pm' });
    expect(list.every((i) => i.roles.length === 0 || i.roles.includes('pm'))).toBe(true);
    expect(list.some((i) => i.roles.length === 0)).toBe(true);
  });

  it('süzgeçsiz ilk ekranda bütün türler görünür', () => {
    expect(new Set(browse(ALL, {}).slice(0, 10).map((i) => i.kind)).size).toBe(KIND_IDS.length);
  });

  it('arama başlıkta ve açıklamada bulur', () => {
    expect(browse(ALL, { q: 'kötü haber' })[0].title).toBe('Kötü haber e-postası');
    expect(browse(ALL, { q: 'jira' }).some((i) => i.id === 'atlassian-mcp')).toBe(true);
    expect(browse(ALL, { q: 'zzzz' })).toEqual([]);
  });

  it('aramada adı tutan önce gelir', () => {
    const list = browse(ALL, { q: 'test', prefer: 'frontend' });
    const named = list.map((i) => /\btest/i.test(i.title));
    expect(named.indexOf(false)).toBeGreaterThan(5);
    expect(named.lastIndexOf(true)).toBeLessThan(named.indexOf(false));
  });

  it('benim eklediğim en başta durur', () => {
    const mine: WorkshopItem = { id: 'benim', kind: 'prompt', title: 'Benim prompt', does: 'Deneme için yazılmış bir prompt.', roles: [], body: 'Şunu [konu] için özetle lütfen.', by: 'Deneme', added: '2026-12-17' };
    expect(browse(allItems(FILES, [mine]), {})[0]).toMatchObject({ id: 'benim', mine: true });
    // Yayına girince yerel kopya değil yayındaki görünür
    expect(allItems([mine], [mine]).find((i) => i.id === 'benim')?.mine).toBeUndefined();
  });
});

describe('ekleme kuralları', () => {
  const base: WorkshopItem = { id: 'x', kind: 'prompt', title: 'Deneme', does: 'Bir şeyi kısaca özetler, o kadar.', roles: [], body: 'Aşağıdaki metni [N] maddede özetle.', by: 'Deneme', added: '2026-12-17' };

  it('eksikleri söyler', () => {
    expect(problems(base)).toEqual([]);
    expect(problems({ ...base, body: '' })).toHaveLength(1);
    expect(problems({ ...base, kind: 'mcp', body: undefined })).toHaveLength(3);
    expect(problems({ ...base, kind: 'skill', access: 'Okur', body: 'Başlığı olmayan uzun bir dosya içeriği' })).toHaveLength(1);
  });

  it('gizli bilgiyi yakalar, kurala benzeyen metne takılmaz', () => {
    const fake = ['ghp', 'A1b2C3d4E5f6G7h8'].join('_');
    expect(hasSecret(`kullan: ${fake}`)).toBe(true);
    expect(hasSecret('TCKN 12345678901')).toBe(true);
    expect(hasSecret('Yaz: biri@ornek.com')).toBe(true);
    expect(hasSecret('Şifre, token ve anahtarları maskele. Token: <GIZLI>')).toBe(false);
  });

  it('Türkçe addan temiz kimlik üretir', () => {
    expect(slug('MR ön incelemesi')).toBe('mr-on-incelemesi');
    expect(slug('  İş Çıkışı: Şeffaf Özet!  ')).toBe('is-cikisi-seffaf-ozet');
  });
});
