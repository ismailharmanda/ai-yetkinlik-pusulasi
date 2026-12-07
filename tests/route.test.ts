import { describe, expect, it } from 'vitest';
import { DEMO_PERSONAS } from '../src/data/demo';
import { MODULES } from '../src/data/modules';
import { ROLES } from '../src/data/roles';
import type { Level } from '../src/data/types';
import { buildRoute, planWeeks, type Profile } from '../src/lib/route';

const profile = (p: Partial<Profile>): Profile => ({
  role: 'backend',
  experience: 1,
  goals: ['productivity'],
  weeklyHours: 4,
  createdAt: '2026-01-01T00:00:00.000Z',
  ...p,
});

describe('buildRoute', () => {
  for (const role of ROLES) {
    for (const experience of [1, 2, 3] as Level[]) {
      it(`${role.id} / seviye ${experience}: geçerli rota`, () => {
        const r = buildRoute(profile({ role: role.id, experience }), MODULES);
        const items = r.phases.flatMap((p) => p.items);
        const ids = items.map((i) => i.module.id);
        // Tekrar yok
        expect(new Set(ids).size).toBe(ids.length);
        // Sorumlu AI herkese zorunlu
        expect(items.find((i) => i.module.id === 'core-03-sorumlu-ai')?.required).toBe(true);
        // Rolün tüm modülleri rotada bir yerde var
        const own = MODULES.filter((m) => m.track === role.id).map((m) => m.id);
        for (const id of own) expect(ids).toContain(id);
        // Rol aşamasında yalnızca kendi rolünün modülleri
        expect(r.phases[1].items.every((i) => i.module.track === role.id)).toBe(true);
        // Zorunlu modüller haftalara eksiksiz dağıtılır
        const weekIds = r.weeks.flatMap((w) => w.items.map((i) => i.module.id));
        expect(weekIds).toEqual(items.filter((i) => i.required).map((i) => i.module.id));
        expect(r.requiredMinutes).toBeGreaterThan(0);
      });
    }
  }

  it('yeni başlayan için Ortak Temel tamamen zorunlu, ileri modüller sonraki adımda', () => {
    const r = buildRoute(profile({ experience: 1 }), MODULES);
    expect(r.phases[0].items.every((i) => i.required)).toBe(true);
    expect(r.phases[1].items.every((i) => i.module.level <= 2 && i.required)).toBe(true);
    expect(r.phases[2].items.some((i) => i.module.track === 'backend' && i.module.level === 3)).toBe(true);
  });

  it('tecrübeli kullanıcı için temel tekrar opsiyonel, L2–L3 zorunlu', () => {
    const r = buildRoute(profile({ experience: 3 }), MODULES);
    const core = r.phases[0].items;
    expect(core.filter((i) => i.required).map((i) => i.module.id)).toEqual(['core-03-sorumlu-ai']);
    for (const i of r.phases[1].items) expect(i.required).toBe(i.module.level >= 2);
  });

  it('hedefle uyumlu komşu rol modülleri sonraki adıma eklenir (en fazla 2)', () => {
    const r = buildRoute(profile({ role: 'analyst', goals: ['lead-ai-projects'] }), MODULES);
    const neighbor = r.phases[2].items.filter((i) => i.module.track !== 'analyst');
    expect(neighbor.length).toBeGreaterThan(0);
    expect(neighbor.length).toBeLessThanOrEqual(2);
    expect(neighbor.every((i) => ['pm', 'ux'].includes(i.module.track))).toBe(true);
  });

  it('demo personaları için rota üretilir', () => {
    for (const p of DEMO_PERSONAS) {
      const r = buildRoute(profile({ role: p.role, experience: p.experience, goals: p.goals, weeklyHours: p.weeklyHours }), MODULES);
      expect(r.weeks.length).toBeGreaterThan(0);
      expect(r.phases[1].items.length).toBeGreaterThanOrEqual(4);
    }
  });
});

describe('planWeeks', () => {
  it('haftalık kapasiteyi aşmaz (tek başına uzun modül hariç)', () => {
    const r = buildRoute(profile({ weeklyHours: 2 }), MODULES);
    const weeks = planWeeks(r.phases.flatMap((p) => p.items).filter((i) => i.required), 2);
    for (const w of weeks) {
      if (w.items.length > 1) expect(w.minutes).toBeLessThanOrEqual(120);
    }
  });
});
