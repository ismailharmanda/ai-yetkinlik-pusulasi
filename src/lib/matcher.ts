import { TAGS, TAG_BY_ID } from '../data/tags';
import type { Expert, Module, RoleId, TagId } from '../data/types';
import { contentTokens, normalize, phraseMatches, tokenize, wordMatches } from './text';

// Çevrimdışı "Kime sorayım?" motoru: serbest metindeki konuları etiket sözlüğüyle tanır,
// uzmanları beceri seviyelerine göre puanlar ve her önerinin gerekçesini döndürür.
// İleride bu dosyanın yerine (veya önüne) bir LLM/embedding servisi konabilir;
// arayüz src/services/expertFinder.ts üzerinden kullanır.

export interface DetectedTag {
  tag: TagId;
  label: string;
  /** Çok kelimeli eşleşme daha belirgin kabul edilir */
  weight: number;
  matched: string;
}

interface CompiledSynonym {
  raw: string;
  tokens: string[];
  exact: boolean;
  weak: boolean;
}

// Eş anlamlı önekleri: '=' yalnızca tam kelime, '~' zayıf ipucu (ör. marka adları: "ChatGPT").
function compile(raw: string): CompiledSynonym {
  let clean = raw;
  let exact = false;
  let weak = false;
  while (clean[0] === '=' || clean[0] === '~') {
    if (clean[0] === '=') exact = true;
    else weak = true;
    clean = clean.slice(1);
  }
  return { raw: clean, tokens: tokenize(normalize(clean)), exact, weak };
}

const COMPILED: { tag: TagId; label: string; synonyms: CompiledSynonym[] }[] = TAGS.map((t) => ({
  tag: t.id,
  label: t.label,
  synonyms: [t.label, ...t.synonyms].map(compile),
}));

/** Bir eş anlamlının sorguda eşleştiği kelime konumları (her geçiş için ayrı küme). */
function positions(q: string[], s: CompiledSynonym): number[][] {
  const n = s.tokens.length;
  const hits: number[][] = [];
  for (let i = 0; i + n <= q.length; i++) {
    const span = n === 1 ? [i] : Array.from({ length: n }, (_, j) => i + j);
    const ok = n === 1 ? wordMatches(q[i], s.tokens[0], s.exact) : phraseMatches(q.slice(i, i + n), s.tokens, s.exact);
    if (ok) hits.push(span);
  }
  return hits;
}

interface TagHit {
  tag: TagId;
  label: string;
  best: { raw: string; weight: number; multi: boolean };
  weight: number;
  covered: Set<number>;
  phraseCovered: Set<number>;
}

export function detectTags(query: string): DetectedTag[] {
  const q = tokenize(normalize(query));
  if (q.length === 0) return [];
  const hits: TagHit[] = [];
  for (const t of COMPILED) {
    const found: { raw: string; weight: number; multi: boolean; pos: number[] }[] = [];
    for (const s of t.synonyms) {
      const spans = positions(q, s);
      if (spans.length === 0) continue;
      const multi = s.tokens.length > 1;
      const weight = s.weak ? 0.5 : multi ? 1.5 : 1;
      found.push({ raw: s.raw, weight, multi, pos: [...new Set(spans.flat())] });
    }
    if (found.length === 0) continue;
    found.sort((a, b) => b.weight - a.weight || b.raw.length - a.raw.length);
    const best = found[0];
    const covered = new Set(found.flatMap((f) => f.pos));
    // Aynı konuya ait farklı kelimeler (ör. "müşteri verisi" + "KVKK") konuyu güçlendirir.
    const extra = found.slice(1).filter((f) => f.pos.some((p) => !best.pos.includes(p))).length;
    hits.push({
      tag: t.tag,
      label: t.label,
      best,
      weight: Math.min(2.5, best.weight + 0.5 * extra),
      covered,
      phraseCovered: new Set(found.filter((f) => f.multi).flatMap((f) => f.pos)),
    });
  }
  // Uzun ifade kısa olanı yutar: "prompt injection" varken ayrıca "prompt" konusu sayılmaz,
  // "Core ML" varken "ML" sayılmaz.
  const result = hits.filter((h) => {
    if (h.best.multi) return true;
    const others = new Set(hits.filter((o) => o !== h).flatMap((o) => [...o.phraseCovered]));
    return ![...h.covered].every((p) => others.has(p));
  });
  return result
    .map((h) => ({ tag: h.tag, label: h.label, weight: h.weight, matched: h.best.raw }))
    .sort((a, b) => b.weight - a.weight);
}

export interface ExpertMatch {
  expert: Expert;
  score: number;
  /** 0–100, kullanıcıya gösterilen eşleşme oranı */
  confidence: number;
  reasons: string[];
  matchedTags: TagId[];
  /** Yalnızca yakın konudan geldiyse true (arayüz "alternatif" olarak gösterir) */
  relatedOnly?: boolean;
  /** Doğrudan eşleşenler arasında eşitliği bozmak için */
  relatedScore?: number;
}

export interface RankOptions {
  role?: RoleId;
  mentorsOnly?: boolean;
  limit?: number;
}

const LEVEL_WORD = { 1: 'bilgili', 2: 'deneyimli', 3: 'uzman' } as const;

const RELATED_FACTOR = 0.3;

/** Birbirine yakın konular. Doğrudan eşleşme her zaman önde kalır (bkz. RELATED_FACTOR). */
export const RELATED_TAGS: Record<TagId, TagId[]> = {
  'llm-basics': ['prompt'],
  prompt: ['llm-basics'],
  'responsible-ai': ['llm-security'],
  'ai-coding': ['code-review', 'backend-dev'],
  'code-review': ['ai-coding', 'legacy'],
  'backend-dev': ['ai-coding', 'docs'],
  legacy: ['code-review', 'backend-dev'],
  docs: ['backend-dev'],
  'llm-api': ['agents', 'rag'],
  rag: ['llm-api', 'evals'],
  agents: ['llm-api', 'rag'],
  evals: ['testing-ai', 'llm-security'],
  'testing-ai': ['test-automation', 'evals'],
  'test-automation': ['testing-ai', 'ai-coding'],
  'llm-security': ['responsible-ai', 'evals'],
  'frontend-ai': ['ai-ux', 'ai-coding'],
  'ai-ux': ['frontend-ai', 'ux-research'],
  accessibility: ['frontend-ai', 'ai-ux'],
  'mobile-ai': ['on-device', 'ai-coding'],
  'on-device': ['mobile-ai', 'ml-basics'],
  requirements: ['meetings', 'process'],
  process: ['requirements'],
  'use-case': ['ai-projects'],
  meetings: ['requirements', 'project-mgmt'],
  'project-mgmt': ['meetings', 'ai-projects'],
  'ai-projects': ['use-case', 'cost'],
  cost: ['llmops', 'ai-projects'],
  'ux-research': ['design-gen', 'ai-ux'],
  'design-gen': ['ux-research', 'frontend-ai'],
  iac: ['observability', 'llmops'],
  observability: ['iac'],
  llmops: ['cost', 'iac'],
  'sql-data': ['ml-basics'],
  'ml-basics': ['evals', 'sql-data'],
};

export function rankExpertsByTags(experts: Expert[], tags: DetectedTag[], opts: RankOptions = {}): ExpertMatch[] {
  const maxPossible = tags.reduce((s, t) => s + t.weight * 3, 0) || 1;
  const results: ExpertMatch[] = [];
  const direct = new Set(tags.map((t) => t.tag));
  // Yakın konular: doğrudan uzman azsa alternatif kişileri de göstermek için (düşük ağırlıkla).
  const related = new Map<TagId, number>();
  for (const t of tags) {
    for (const r of RELATED_TAGS[t.tag] ?? []) {
      if (!direct.has(r)) related.set(r, Math.max(related.get(r) ?? 0, t.weight * RELATED_FACTOR));
    }
  }
  for (const e of experts) {
    if (opts.mentorsOnly && !e.mentoring) continue;
    let score = 0;
    const reasons: string[] = [];
    const matchedTags: TagId[] = [];
    for (const t of tags) {
      const skill = e.skills.find((s) => s.tag === t.tag);
      if (!skill) continue;
      score += t.weight * skill.level;
      matchedTags.push(t.tag);
      reasons.push(`${t.label}: ${LEVEL_WORD[skill.level]}`);
    }
    let relatedScore = 0;
    const relatedReasons: string[] = [];
    for (const [tag, w] of related) {
      const skill = e.skills.find((s) => s.tag === tag);
      // Yakın konuda en az "deneyimli" olanlar sayılır
      if (!skill || skill.level < 2) continue;
      relatedScore += w * skill.level;
      relatedReasons.push(`Yakın konu — ${TAG_BY_ID[tag]?.label ?? tag}: ${LEVEL_WORD[skill.level]}`);
    }
    if (score === 0 && relatedScore === 0) continue;
    const relatedOnly = score === 0;
    if (relatedOnly) {
      score = relatedScore;
      reasons.push(...relatedReasons);
    }
    const confidence = Math.min(100, Math.round((score / maxPossible) * 100));
    if (opts.role && e.roles.includes(opts.role)) {
      score += relatedOnly ? 0.2 : 0.75;
      reasons.push('Senin rolündeki kişilere destek veriyor');
    }
    if (e.mentoring) score += 0.1;
    results.push({ expert: e, score, confidence, reasons, matchedTags, relatedOnly, relatedScore });
  }
  // Doğrudan eşleşenler her zaman önce; yakın konudan gelenler alternatif olarak sonra.
  return results
    .sort(
      (a, b) =>
        Number(!!a.relatedOnly) - Number(!!b.relatedOnly) ||
        b.score - a.score ||
        (b.relatedScore ?? 0) - (a.relatedScore ?? 0) ||
        a.expert.name.localeCompare(b.expert.name, 'tr'),
    )
    .slice(0, opts.limit ?? 5);
}

/** Etiket bulunamadığında uzmanın "bana sor" maddeleri ve biyografisiyle kelime örtüşmesine bakar. */
function rankByText(experts: Expert[], query: string, opts: RankOptions): ExpertMatch[] {
  const q = contentTokens(query);
  if (q.length === 0) return [];
  const results: ExpertMatch[] = [];
  for (const e of experts) {
    if (opts.mentorsOnly && !e.mentoring) continue;
    const words = contentTokens([e.title, e.bio, ...e.askMe].join(' '));
    const hits = q.filter((w) => words.some((x) => x.startsWith(w.slice(0, Math.max(4, w.length - 2))) || w.startsWith(x)));
    if (hits.length === 0) continue;
    results.push({
      expert: e,
      score: hits.length,
      confidence: Math.min(60, Math.round((hits.length / q.length) * 60)),
      reasons: [`Profilinde geçen kelimeler: ${[...new Set(hits)].slice(0, 3).join(', ')}`],
      matchedTags: [],
    });
  }
  return results.sort((a, b) => b.score - a.score).slice(0, opts.limit ?? 5);
}

export interface FindResult {
  query: string;
  tags: DetectedTag[];
  matches: ExpertMatch[];
  /** Hiçbir konu tanınamadıysa true; arayüz yönlendirme gösterir */
  fallback: boolean;
}

export function findExpertsSync(experts: Expert[], query: string, opts: RankOptions = {}): FindResult {
  const tags = detectTags(query);
  if (tags.length > 0) {
    return { query, tags, matches: rankExpertsByTags(experts, tags, opts), fallback: false };
  }
  return { query, tags, matches: rankByText(experts, query, opts), fallback: true };
}

/** Bir modülün etiketlerine göre "bu konuda kime sorayım?" listesi. */
export function expertsForModule(experts: Expert[], module: Module, role?: RoleId, limit = 3): ExpertMatch[] {
  const tags: DetectedTag[] = module.tags.map((t, i) => ({
    tag: t,
    label: TAG_BY_ID[t]?.label ?? t,
    // İlk etiket modülün ana konusudur
    weight: i === 0 ? 1.5 : 1,
    matched: t,
  }));
  return rankExpertsByTags(experts, tags, { role, limit });
}

/** Sorguyla ilgili modüller: etiket örtüşmesi + başlık/özet kelime örtüşmesi. */
export function modulesForQuery(modules: Module[], query: string, limit = 4): Module[] {
  const tags = new Set(detectTags(query).map((t) => t.tag));
  const q = contentTokens(query);
  return modules
    .map((m) => {
      let score = m.tags.reduce((s, t, i) => s + (tags.has(t) ? (i === 0 ? 2 : 1) : 0), 0);
      const words = contentTokens(`${m.title} ${m.summary}`);
      score += q.filter((w) => words.some((x) => x.startsWith(w) || w.startsWith(x))).length * 0.5;
      return { m, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.m.level - b.m.level)
    .slice(0, limit)
    .map((x) => x.m);
}
