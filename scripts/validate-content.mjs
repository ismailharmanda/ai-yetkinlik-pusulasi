// İçerik doğrulama: node scripts/validate-content.mjs [track ...]
// Parametre verilmezse src/data/modules altındaki tüm dosyaları kontrol eder.
// Node 22.6+ TypeScript tiplerini kendiliğinden siler; ek araç gerekmez.
import { readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const modDir = path.join(root, 'src/data/modules');
const { TAGS } = await import(pathToFileURL(path.join(root, 'src/data/tags.ts')).href);
const tagIds = new Set(TAGS.map((t) => t.id));
const GOALS = new Set(['productivity', 'build-ai-features', 'quality', 'lead-ai-projects', 'responsible-ai']);
const RES_TYPES = new Set(['okuma', 'video', 'kurs', 'araç', 'iç-kaynak']);

const wanted = process.argv.slice(2);
const files = readdirSync(modDir).filter((f) => f.endsWith('.ts') && f !== 'index.ts' && (wanted.length === 0 || wanted.includes(f.replace('.ts', ''))));

let errors = 0;
const seen = new Set();
const err = (where, msg) => { errors++; console.error(`✗ ${where}: ${msg}`); };

for (const f of files) {
  const track = f.replace('.ts', '');
  const mod = await import(pathToFileURL(path.join(modDir, f)).href);
  const lists = Object.values(mod).filter(Array.isArray);
  if (lists.length !== 1) { err(f, 'tam olarak bir Module[] export edilmeli'); continue; }
  const modules = lists[0];
  const levels = { 1: 0, 2: 0, 3: 0 };
  for (const m of modules) {
    const w = `${f} › ${m.id ?? '?'}`;
    if (!/^[a-z]+-\d{2}-[a-z0-9-]+$/.test(m.id ?? '')) err(w, 'id biçimi <track>-<NN>-<slug> olmalı');
    if (!m.id?.startsWith(track + '-')) err(w, `id "${track}-" ile başlamalı`);
    if (seen.has(m.id)) err(w, 'id tekrar ediyor'); seen.add(m.id);
    if (m.track !== track) err(w, `track "${track}" olmalı`);
    if (![1, 2, 3].includes(m.level)) err(w, 'level 1|2|3 olmalı'); else levels[m.level]++;
    for (const k of ['title', 'summary']) if (typeof m[k] !== 'string' || m[k].length < 5) err(w, `${k} eksik`);
    if (!(m.durationMin >= 30 && m.durationMin <= 240)) err(w, 'durationMin 30–240 arası olmalı');
    if (!Array.isArray(m.goals) || m.goals.length === 0 || m.goals.some((g) => !GOALS.has(g))) err(w, 'goals geçersiz');
    if (!Array.isArray(m.tags) || m.tags.length === 0) err(w, 'tags boş');
    for (const t of m.tags ?? []) if (!tagIds.has(t)) err(w, `bilinmeyen tag "${t}"`);
    if (!(m.outcomes?.length >= 3 && m.outcomes.length <= 5)) err(w, 'outcomes 3–5 madde olmalı');
    if (!(m.lesson?.length >= 3 && m.lesson.length <= 6)) err(w, 'lesson 3–6 bölüm olmalı');
    for (const s of m.lesson ?? []) if (!s.heading || !s.body || s.body.length < 120) err(w, `lesson "${s.heading}" çok kısa`);
    if (!m.exercise?.title || !(m.exercise.steps?.length >= 3) || !m.exercise.outcome) err(w, 'exercise eksik (≥3 adım)');
    if (!(m.prompts?.length >= 1 && m.prompts.length <= 3) || m.prompts.some((p) => !p.title || !p.prompt)) err(w, 'prompts 1–3 olmalı');
    if (!(m.pitfalls?.length >= 2 && m.pitfalls.length <= 4)) err(w, 'pitfalls 2–4 olmalı');
    if (!(m.resources?.length >= 1 && m.resources.length <= 4)) err(w, 'resources 1–4 olmalı');
    for (const r of m.resources ?? []) {
      if (!RES_TYPES.has(r.type)) err(w, `resource type "${r.type}" geçersiz`);
      if (r.url && !/^https:\/\//.test(r.url)) err(w, `resource url https olmalı: ${r.url}`);
    }
  }
  console.log(`${errors ? '•' : '✓'} ${f}: ${modules.length} modül (L1:${levels[1]} L2:${levels[2]} L3:${levels[3]})`);
}
if (errors) { console.error(`\n${errors} hata`); process.exit(1); }
console.log('\nİçerik geçerli.');
