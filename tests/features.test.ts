import { describe, expect, it } from 'vitest';
import { ASSESSMENT, AXES, axisOfModule, scoreAssessment } from '../src/data/competency';
import { GLOSSARY } from '../src/data/glossary';
import { MODULES, MODULE_BY_ID } from '../src/data/modules';
import { QUIZZES } from '../src/data/quizzes';
import { TAG_BY_ID } from '../src/data/tags';
import { termsInModule, termsInText } from '../src/lib/glossary';
import { compassModules, earnedScores, unlockedBadges } from '../src/lib/progress';
import { buildRoute, type Profile } from '../src/lib/route';
import type { AppState } from '../src/lib/store';

const profile: Profile = { role: 'qa', experience: 1, goals: ['quality'], weeklyHours: 4, createdAt: '2026-01-01T00:00:00.000Z' };
const baseState = (p: Partial<AppState> = {}): AppState => ({
  version: 1,
  profile,
  completed: [],
  mentorRequests: [],
  recentQueries: [],
  quizResults: {},
  notes: {},
  savedPrompts: [],
  workshop: [],
  practice: {},
  assessment: null,
  seenBadges: [],
  theme: 'system',
  ...p,
});
const allAnswers = (score: number) => Object.fromEntries(ASSESSMENT.map((q) => [q.id, score]));

describe('Quiz bankası', () => {
  it('her modülün tam 3 sorusu var ve cevaplar geçerli', () => {
    for (const m of MODULES) {
      const qs = QUIZZES[m.id];
      expect(qs, m.id).toBeDefined();
      expect(qs).toHaveLength(3);
      for (const q of qs) {
        expect(q.options.length).toBeGreaterThanOrEqual(3);
        expect(q.answer).toBeGreaterThanOrEqual(0);
        expect(q.answer).toBeLessThan(q.options.length);
      }
    }
  });
  it('quiz bankasında modülü olmayan anahtar yok', () => {
    for (const id of Object.keys(QUIZZES)) expect(MODULE_BY_ID[id], id).toBeDefined();
  });
  it('doğru cevaplar tek şıkta yığılmıyor', () => {
    const counts = [0, 0, 0, 0];
    for (const qs of Object.values(QUIZZES)) for (const q of qs) counts[q.answer]++;
    const total = counts.reduce((a, b) => a + b, 0);
    expect(Math.max(...counts) / total).toBeLessThan(0.4);
  });
});

describe('Sözlük', () => {
  it('terimler benzersiz, bağlantıları geçerli', () => {
    expect(new Set(GLOSSARY.map((g) => g.id)).size).toBe(GLOSSARY.length);
    expect(GLOSSARY.length).toBeGreaterThanOrEqual(45);
    for (const g of GLOSSARY) {
      for (const t of g.tags) expect(TAG_BY_ID[t], `${g.id} → ${t}`).toBeDefined();
      for (const m of g.moduleIds) expect(MODULE_BY_ID[m], `${g.id} → ${m}`).toBeDefined();
    }
  });
  it('metinde terim tanıma çalışır (ekli biçimler dahil)', () => {
    const ids = termsInText('RAG kurarken token’ları ve halüsinasyonu ölçmek gerekir').map((g) => g.id);
    expect(ids.some((id) => id.includes('rag'))).toBe(true);
    expect(ids.some((id) => id.includes('token'))).toBe(true);
    expect(ids.some((id) => id.includes('halusinasyon'))).toBe(true);
  });
  it('Ortak Temel modüllerinde terim bulunur', () => {
    for (const m of MODULES.filter((x) => x.track === 'core')) expect(termsInModule(m).length, m.id).toBeGreaterThan(0);
  });
});

describe('Yetkinlik pusulası', () => {
  it('her eksenin en az bir sorusu ve her rolde en az bir modülü var', () => {
    for (const a of AXES) {
      expect(ASSESSMENT.filter((q) => q.axis === a.id).length).toBeGreaterThanOrEqual(2);
      expect(compassModules('backend').some((m) => axisOfModule(m) === a.id)).toBe(true);
    }
  });
  it('eksik cevapla puan hesaplanmaz, tam cevapla 0–3 arası', () => {
    expect(scoreAssessment({})).toBeNull();
    const s = scoreAssessment(allAnswers(2))!;
    for (const a of AXES) expect(s[a.id]).toBe(2);
  });
  it('kazanılmış puan: modül 0.8, quiz geçilmişse 1 sayılır', () => {
    const core = MODULES.filter((m) => m.track === 'core');
    const st = baseState({ completed: core.map((m) => m.id), quizResults: { 'core-02-prompt-101': { score: 3, total: 3, at: '' } } });
    const e = earnedScores(st, compassModules('qa'));
    expect(e.prompt).toBeCloseTo(3);
    expect(e.temel).toBeCloseTo(0.8 * 3);
    expect(e.urun).toBe(0);
  });
  it('değerlendirmede yalnızca başlangıç modülleri opsiyonele düşer; orta/ileri ve Sorumlu AI zorunlu kalır', () => {
    const strong = scoreAssessment(allAnswers(3))!;
    for (const exp of [1, 2, 3] as const) {
      const plain = buildRoute({ ...profile, experience: exp }, MODULES).phases.flatMap((p) => p.items);
      const items = buildRoute({ ...profile, experience: exp }, MODULES, strong).phases.flatMap((p) => p.items);
      expect(items.find((i) => i.module.id === 'core-03-sorumlu-ai')?.required).toBe(true);
      // Bilinen işaretlenenlerin hepsi başlangıç seviyesi
      expect(items.filter((i) => i.known).every((i) => i.module.level === 1)).toBe(true);
      // Orta/ileri modüllerin zorunluluğu değerlendirmeden etkilenmez
      for (const i of items.filter((x) => x.module.level >= 2)) {
        expect(i.required, i.module.id).toBe(plain.find((p) => p.module.id === i.module.id)!.required);
      }
    }
    const items = buildRoute(profile, MODULES, strong).phases.flatMap((p) => p.items);
    expect(items.some((i) => i.known)).toBe(true);
    expect(items.filter((i) => i.required).map((i) => i.module.id)).toEqual(['core-03-sorumlu-ai', 'qa-03-playwright-otomasyon', 'qa-04-hata-raporu-log-analizi']);
    // Bitirilmiş başlangıç modülü değerlendirmeden sonra da rotada ve zorunlu kalır
    const kept = buildRoute(profile, MODULES, strong, ['core-01-llm-temelleri']).phases.flatMap((p) => p.items);
    expect(kept.find((i) => i.module.id === 'core-01-llm-temelleri')?.required).toBe(true);
    const weak = buildRoute(profile, MODULES, scoreAssessment(allAnswers(0))!);
    expect(weak.phases.flatMap((p) => p.items).some((i) => i.known)).toBe(false);
  });
});

describe('Rozetler', () => {
  it('başlangıçta rozet yok', () => {
    expect(unlockedBadges(baseState(), buildRoute(profile, MODULES)).size).toBe(0);
  });
  it('ilerledikçe rozetler açılır', () => {
    const route = buildRoute(profile, MODULES);
    const required = route.phases.flatMap((p) => p.items).filter((i) => i.required).map((i) => i.module.id);
    const st = baseState({
      completed: [...required, 'backend-01-ai-pair-programming'],
      quizResults: { 'core-03-sorumlu-ai': { score: 2, total: 3, at: '' } },
      assessment: { answers: allAnswers(1), at: '' },
      recentQueries: ['a', 'b', 'c'],
    });
    const b = unlockedBadges(st, route);
    for (const id of ['pusula', 'ilk-adim', 'temel', 'sorumlu', 'yari-yol', 'rota-tamam', 'kasif', 'dogru-kisi']) expect(b.has(id), id).toBe(true);
    expect(b.has('keskin-goz')).toBe(false);
  });
});
