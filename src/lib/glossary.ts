import { GLOSSARY } from '../data/glossary';
import type { GlossaryTerm, Module } from '../data/types';
import { normalize, phraseMatches, tokenize, wordMatches } from './text';

// Takma adın başındaki '=' yalnızca tam kelime eşleşmesi demektir ('=ajan' → "ajanda" ile eşleşmez).
const COMPILED = GLOSSARY.map((g) => ({
  term: g,
  aliases: g.aliases
    .map((raw) => ({ exact: raw.startsWith('='), tokens: tokenize(normalize(raw.replace(/^=/, ''))) }))
    .filter((a) => a.tokens.length > 0),
}));

/** Metinde geçen sözlük terimleri (sözlük sırasıyla). */
export function termsInText(text: string): GlossaryTerm[] {
  const q = tokenize(normalize(text));
  return COMPILED.filter(({ aliases }) =>
    aliases.some((a) => (a.tokens.length === 1 ? q.some((w) => wordMatches(w, a.tokens[0], a.exact)) : phraseMatches(q, a.tokens, a.exact))),
  ).map((c) => c.term);
}

export function termsInModule(m: Module): GlossaryTerm[] {
  const ids = new Set(GLOSSARY.filter((g) => g.moduleIds.includes(m.id)).map((g) => g.id));
  const text = [m.title, m.summary, ...m.lesson.map((l) => `${l.heading} ${l.body}`)].join(' ');
  const found = termsInText(text);
  for (const g of found) ids.add(g.id);
  return GLOSSARY.filter((g) => ids.has(g.id));
}
