import { describe, expect, it } from 'vitest';
import { STUDY_GROUP } from '../src/data/community';
import { DEMO_PERSONAS } from '../src/data/demo';
import { EXPERTS, EXPERT_BY_ID } from '../src/data/experts';
import { MODULES, MODULE_BY_ID } from '../src/data/modules';
import { MODULE_VISUALS } from '../src/data/moduleVisuals';
import { ROLES } from '../src/data/roles';
import { TAGS, TAG_BY_ID } from '../src/data/tags';

describe('İçerik bütünlüğü', () => {
  it('modül id’leri benzersiz', () => {
    expect(new Set(MODULES.map((m) => m.id)).size).toBe(MODULES.length);
  });

  it('Ortak Temel 4 modül', () => {
    expect(MODULES.filter((m) => m.track === 'core')).toHaveLength(4);
  });

  for (const role of ROLES) {
    it(`${role.title}: 6 modül, her seviyeden 2`, () => {
      const list = MODULES.filter((m) => m.track === role.id);
      expect(list).toHaveLength(6);
      for (const lvl of [1, 2, 3]) expect(list.filter((m) => m.level === lvl)).toHaveLength(2);
    });
  }

  it('modüllerdeki tüm etiketler sözlükte var', () => {
    for (const m of MODULES) for (const t of m.tags) expect(TAG_BY_ID[t], `${m.id} → ${t}`).toBeDefined();
  });

  it('uzmanlardaki tüm etiketler sözlükte var, id’ler benzersiz, hepsi sentetik', () => {
    expect(new Set(EXPERTS.map((e) => e.id)).size).toBe(EXPERTS.length);
    for (const e of EXPERTS) {
      expect(e.synthetic).toBe(true);
      for (const s of e.skills) expect(TAG_BY_ID[s.tag], `${e.id} → ${s.tag}`).toBeDefined();
    }
  });

  it('her modülün ana konusunda en az bir deneyimli (≥2) uzman var', () => {
    const missing = MODULES.filter((m) => !EXPERTS.some((e) => e.skills.some((s) => s.tag === m.tags[0] && s.level >= 2))).map((m) => `${m.id} (${m.tags[0]})`);
    expect(missing).toEqual([]);
  });

  it('her etiket en az bir uzmanda var', () => {
    const missing = TAGS.filter((t) => !EXPERTS.some((e) => e.skills.some((s) => s.tag === t.id))).map((t) => t.id);
    expect(missing).toEqual([]);
  });

  it('her modülün kendine özel dört adımlık şeması var', () => {
    for (const m of MODULES) expect(MODULE_VISUALS[m.id]?.[1], m.id).toHaveLength(4);
    for (const id of Object.keys(MODULE_VISUALS)) expect(MODULE_BY_ID[id], id).toBeDefined();
  });

  it('demo ve topluluk referansları geçerli', () => {
    for (const p of DEMO_PERSONAS) expect(EXPERT_BY_ID[p.expectedExpertId]).toBeDefined();
    for (const s of STUDY_GROUP.sessions) for (const id of s.moduleIds) expect(MODULE_BY_ID[id], id).toBeDefined();
  });
});
