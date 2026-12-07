// Quiz + sözlük doğrulama: node scripts/validate-quiz.mjs [track ...]
import { readdirSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const imp = (p) => import(pathToFileURL(path.join(root, p)).href);
const { TAGS } = await imp('src/data/tags.ts');
const tagIds = new Set(TAGS.map((t) => t.id));
let errors = 0;
const err = (w, m) => { errors++; console.error(`✗ ${w}: ${m}`); };

// Tüm modül id'leri
const modDir = path.join(root, 'src/data/modules');
const moduleIdsByTrack = {};
for (const f of readdirSync(modDir).filter((f) => f.endsWith('.ts') && f !== 'index.ts')) {
  const mod = await imp(`src/data/modules/${f}`);
  const list = Object.values(mod).find(Array.isArray);
  moduleIdsByTrack[f.replace('.ts', '')] = list.map((m) => m.id);
}
const allModuleIds = new Set(Object.values(moduleIdsByTrack).flat());

// Quiz dosyaları
const wanted = process.argv.slice(2);
const quizDir = path.join(root, 'src/data/quizzes');
const quizFiles = existsSync(quizDir) ? readdirSync(quizDir).filter((f) => f.endsWith('.ts') && f !== 'index.ts' && (!wanted.length || wanted.includes(f.replace('.ts', '')))) : [];
for (const f of quizFiles) {
  const track = f.replace('.ts', '');
  const mod = await imp(`src/data/quizzes/${f}`);
  const banks = Object.values(mod).filter((v) => v && typeof v === 'object' && !Array.isArray(v));
  if (banks.length !== 1) { err(f, 'tam olarak bir QuizBank export edilmeli'); continue; }
  const bank = banks[0];
  const expected = moduleIdsByTrack[track] ?? [];
  const answerCounts = [0, 0, 0, 0];
  let qCount = 0;
  for (const id of expected) if (!bank[id]) err(f, `${id} için soru yok`);
  for (const [id, qs] of Object.entries(bank)) {
    if (!expected.includes(id)) err(f, `bilinmeyen/başka rotaya ait modül id: ${id}`);
    if (!Array.isArray(qs) || qs.length !== 3) { err(`${f} › ${id}`, 'tam 3 soru olmalı'); continue; }
    qs.forEach((q, i) => {
      const w = `${f} › ${id} › S${i + 1}`;
      qCount++;
      if (typeof q.q !== 'string' || q.q.length < 25) err(w, 'soru metni çok kısa');
      if (!Array.isArray(q.options) || q.options.length < 3 || q.options.length > 4) err(w, '3–4 seçenek olmalı');
      else {
        if (new Set(q.options.map((o) => o.trim().toLowerCase())).size !== q.options.length) err(w, 'seçenekler tekrar ediyor');
        if (q.options.some((o) => /hepsi|hiçbiri|yukarıdakiler/i.test(o))) err(w, '"hepsi/hiçbiri" seçeneği kullanılmamalı');
        if (q.options.some((o) => o.length < 3)) err(w, 'boş/kısa seçenek');
      }
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= (q.options?.length ?? 0)) err(w, 'answer geçersiz');
      else answerCounts[q.answer]++;
      if (typeof q.explain !== 'string' || q.explain.length < 40) err(w, 'explain çok kısa');
    });
  }
  const maxShare = Math.max(...answerCounts) / Math.max(1, qCount);
  if (qCount >= 9 && maxShare > 0.45) err(f, `doğru cevaplar tek bir şıkta yığılmış (${answerCounts.join('/')})`);
  console.log(`${errors ? '•' : '✓'} quiz ${f}: ${Object.keys(bank).length} modül, ${qCount} soru, cevap dağılımı A/B/C/D=${answerCounts.join('/')}`);
}

// Sözlük
if (!wanted.length || wanted.includes('glossary')) {
  if (existsSync(path.join(root, 'src/data/glossary.ts'))) {
    const { GLOSSARY } = await imp('src/data/glossary.ts');
    const ids = new Set();
    const cats = new Set(['temel', 'gelistirme', 'kalite', 'is']);
    for (const g of GLOSSARY) {
      const w = `glossary › ${g.id}`;
      if (!/^[a-z0-9-]+$/.test(g.id)) err(w, 'id biçimi');
      if (ids.has(g.id)) err(w, 'id tekrar'); ids.add(g.id);
      if (!cats.has(g.category)) err(w, 'category geçersiz');
      if (!g.term) err(w, 'term yok');
      if (!Array.isArray(g.aliases) || g.aliases.length === 0) err(w, 'aliases boş');
      if (g.aliases?.some((a) => a !== a.toLocaleLowerCase('tr') || a.length < 2)) err(w, 'aliases küçük harf ve ≥2 karakter olmalı');
      if (!g.short || g.short.length > 160) err(w, 'short 1–160 karakter');
      if (!g.long || g.long.length < 80) err(w, 'long çok kısa');
      if (!(g.tags?.length >= 1 && g.tags.length <= 3)) err(w, 'tags 1–3');
      for (const t of g.tags ?? []) if (!tagIds.has(t)) err(w, `bilinmeyen tag ${t}`);
      if (!(g.moduleIds?.length >= 1 && g.moduleIds.length <= 4)) err(w, 'moduleIds 1–4');
      for (const m of g.moduleIds ?? []) if (!allModuleIds.has(m)) err(w, `bilinmeyen modül ${m}`);
    }
    console.log(`${errors ? '•' : '✓'} sözlük: ${GLOSSARY.length} terim`);
  }
}

if (errors) { console.error(`\n${errors} hata`); process.exit(1); }
console.log('\nGeçerli.');
