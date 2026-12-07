import { describe, expect, it } from 'vitest';
import { DEMO_PERSONAS } from '../src/data/demo';
import { EXPERTS } from '../src/data/experts';
import type { RoleId } from '../src/data/types';
import { detectTags, expertsForModule, findExpertsSync, RELATED_TAGS } from '../src/lib/matcher';
import { MODULES } from '../src/data/modules';
import { TAGS } from '../src/data/tags';
import { normalize, tokenize } from '../src/lib/text';

const top = (q: string, role?: RoleId) => findExpertsSync(EXPERTS, q, { role }).matches[0]?.expert.id;
const tags = (q: string) => detectTags(q).map((t) => t.tag);

describe('Türkçe normalizasyon', () => {
  it('büyük İ/I ve Türkçe karakterleri katlar, kesme işaretini siler', () => {
    expect(normalize('İŞ ANALİSTİ React’te ÇALIŞIYOR')).toBe('is analisti reactte calisiyor');
    expect(tokenize(normalize('CI/CD, Terraform.'))).toEqual(['ci/cd', 'terraform']);
  });
});

describe('Demo senaryoları (başarı kriteri)', () => {
  for (const p of DEMO_PERSONAS) {
    it(`${p.name} (${p.role}) → ${p.expectedExpertId}`, () => {
      expect(top(p.question)).toBe(p.expectedExpertId);
      // Rol filtresiyle de aynı kişi gelmeli
      expect(top(p.question, p.role)).toBe(p.expectedExpertId);
    });
  }
});

describe('Uzman önerileri', () => {
  const cases: [string, string][] = [
    ['RAG için hangi vektör veritabanını seçmeliyim?', 'ece-demir'],
    ['Prompt injection’a karşı nasıl korunurum?', 'melis-aktas'],
    ['Müşteri verisini ChatGPT’ye yazabilir miyim, KVKK açısından sorun olur mu?', 'ayse-arslan'],
    ['Terraform kodunu AI ile yazdırmak istiyorum', 'emre-sahin'],
    ['Sprint durum raporunu AI ile hazırlamak', 'okan-celik'],
    ['Core ML ile cihaz üstü model çalıştırmak', 'zehra-polat'],
    ['MCP sunucusu yazıp agent’a tool calling ile bağlamak', 'kerem-aydin'],
    ['Görüşme notlarından persona çıkarmak', 'gizem-yalcin'],
    ['AI ile SQL sorgusu yazdırıp doğrulamak', 'baris-tekin'],
    ['Fine-tuning mi yoksa RAG mı yapmalıyım?', 'ece-demir'],
    ['PoC’dan canlıya geçerken token maliyeti ve bütçe', 'burcu-erdem'],
    ['Prompt yazmayı nasıl geliştiririm?', 'nazli-gunes'],
    ['.NET projesinde birim test yazdırmak', 'tolga-kurt'],
    ['Copilot ile Java kod incelemesi', 'can-ozkan'],
  ];
  for (const [q, expected] of cases) {
    it(`"${q}" → ${expected}`, () => {
      expect(top(q)).toBe(expected);
    });
  }

  it('her öneri gerekçe ve 0–100 arası eşleşme oranı içerir', () => {
    const r = findExpertsSync(EXPERTS, 'Playwright ile e2e test otomasyonu');
    expect(r.matches.length).toBeGreaterThan(0);
    for (const m of r.matches) {
      expect(m.reasons.length).toBeGreaterThan(0);
      expect(m.confidence).toBeGreaterThan(0);
      expect(m.confidence).toBeLessThanOrEqual(100);
    }
  });

  it('yalnızca mentorlar filtresi mentorluk vermeyenleri çıkarır', () => {
    const r = findExpertsSync(EXPERTS, 'prompt injection red team', { mentorsOnly: true });
    expect(r.matches.every((m) => m.expert.mentoring)).toBe(true);
  });

  it('konu tanınmazsa fallback moduna geçer', () => {
    const r = findExpertsSync(EXPERTS, 'zzz qqq');
    expect(r.fallback).toBe(true);
    expect(r.matches).toEqual([]);
  });
});

describe('Konu tanıma — ekler ve yanlış pozitifler', () => {
  it('Türkçe ekleri tolere eder', () => {
    expect(tags('kabul kriterlerini yazmak')).toContain('requirements');
    expect(tags('test senaryolarını üretmek')).toContain('testing-ai');
    expect(tags('logları incelemek')).toContain('observability');
  });
  it('genel kelimelerle yanlış eşleşmez', () => {
    expect(tags('login ekranı')).not.toContain('observability');
    expect(tags('AI kullanmak istemiyorum')).not.toContain('prompt');
    expect(tags('güvenlik ayarları')).not.toContain('ai-ux');
    expect(tags('etiket basmak')).not.toContain('responsible-ai');
    expect(tags('toplantı ajandası')).not.toContain('agents');
    expect(tags('buna rağmen devam ettik')).not.toContain('rag');
    expect(tags('RAG’i kurarken')).toContain('rag');
    expect(tags('SDK’yı projeye eklemek')).toContain('llm-api');
  });
});

describe('Sonuç çeşitliliği', () => {
  it('her etiketin yakın konuları tanımlı ve geçerli', () => {
    const ids = new Set(TAGS.map((t) => t.id));
    for (const t of TAGS) {
      expect(RELATED_TAGS[t.id]?.length, t.id).toBeGreaterThan(0);
      for (const r of RELATED_TAGS[t.id]) expect(ids.has(r), `${t.id} → ${r}`).toBe(true);
    }
  });
  it('demo sorularında en az 2 seçenek gösterilir, doğrudan eşleşen önde', () => {
    for (const p of DEMO_PERSONAS) {
      const r = findExpertsSync(EXPERTS, p.question);
      expect(r.matches.length, p.id).toBeGreaterThanOrEqual(2);
      expect(r.matches[0].matchedTags.length).toBeGreaterThan(0);
    }
  });
  it('her modül sayfasında en az 2 uzman önerilir', () => {
    const thin = MODULES.filter((m) => expertsForModule(EXPERTS, m).length < 2).map((m) => m.id);
    expect(thin).toEqual([]);
  });
});
