import { Blocks, Bot, GraduationCap, MessageSquareText, Plug, type LucideIcon } from 'lucide-react';
import { MODULES } from '../data/modules';
import { PROMPT_DOES } from '../data/promptDoes';
import type { Module, RoleId } from '../data/types';
import { shortTitle } from '../data/visuals';
import { contentTokens } from './text';
import type { Kind, WorkshopItem } from './workshopItem';

// Atölye: modüllerdeki hazır prompt'lar + src/data/atolye içindeki dosyalar.
// Yeni öğe eklemek = o klasöre bir JSON dosyası koymak.

export interface KindInfo {
  id: Kind;
  name: string;
  /** Bu tür ne işe yarar? */
  what: string;
  color: string;
  icon: LucideIcon;
}

export const KINDS: KindInfo[] = [
  { id: 'prompt', name: 'Prompt', what: 'Doldur, kopyala, yapıştır', color: 'var(--land-library)', icon: MessageSquareText },
  { id: 'skill', name: 'Skill', what: 'İşi bir kez öğret, hep yapsın', color: 'var(--land-route)', icon: GraduationCap },
  { id: 'agent', name: 'Agent', what: 'Tek işe odaklı yardımcı', color: 'var(--land-ask)', icon: Bot },
  { id: 'mcp', name: 'MCP', what: 'AI’ı başka araca bağla', color: 'var(--land-me)', icon: Plug },
  { id: 'plugin', name: 'Plugin', what: 'Hepsi tek pakette', color: 'var(--land-plugin)', icon: Blocks },
];

export const KIND = Object.fromEntries(KINDS.map((k) => [k.id, k])) as Record<Kind, KindInfo>;

/** Cümle içinde geçen hali: "bir skill", "bir MCP" */
export const kindWord = (k: Kind) => (k === 'mcp' ? 'MCP' : k);

export interface Shown extends WorkshopItem {
  /** Hazır prompt'un geldiği ders */
  module?: Module;
  tip?: string;
  /** Bu cihazda eklendi, henüz yayında değil */
  mine?: boolean;
}

const files = import.meta.glob<WorkshopItem>('../data/atolye/*.json', { eager: true, import: 'default' });

export const FILES: WorkshopItem[] = Object.values(files);

const FROM_MODULES: Shown[] = MODULES.flatMap((m) =>
  m.prompts.map((p, i) => ({
    id: `${m.id}-${i + 1}`,
    kind: 'prompt' as const,
    title: p.title,
    does: PROMPT_DOES[m.id]?.[i] ?? `${shortTitle(m)} dersinden.`,
    roles: m.track === 'core' ? [] : [m.track as RoleId],
    body: p.prompt,
    by: 'Tokenizer',
    added: '',
    tip: p.tip,
    module: m,
  })),
);

/** Bu cihazda bekleyenler, yayındakiler ve derslerdeki prompt'lar. Aynı kimlik bir kez görünür. */
export function allItems(published: WorkshopItem[], mine: WorkshopItem[] = []): Shown[] {
  const out = new Map<string, Shown>();
  for (const i of mine) if (!published.some((p) => p.id === i.id)) out.set(i.id, { ...i, mine: true });
  for (const i of [...published, ...FROM_MODULES]) if (!out.has(i.id)) out.set(i.id, i);
  return [...out.values()];
}

/** Rol bilinmiyorken önce bunlar: ne işe yaradığı ilk bakışta anlaşılanlar */
const FIRST = ['Kötü haber e-postası', 'Legacy akışı açıklat', 'Flaky test analizi', 'MR ön incelemesi', 'Toplantıdan karar ve iş listesi', 'Eski kod rehberi', 'Test yazarı', 'Playwright', 'Figma', 'Güvenlik bekçisi'];

export interface Filter {
  kind?: Kind | null;
  role?: RoleId | null;
  q?: string;
  /** Süzmez, yalnızca bu role uyanları öne alır */
  prefer?: RoleId;
}

/** Türler sırayla karışsın: ilk ekranda yalnızca prompt görünmesin. */
function mix(list: Shown[]): Shown[] {
  const by = KINDS.map((k) => list.filter((i) => i.kind === k.id));
  const out: Shown[] = [];
  for (let n = 0; out.length < list.length; n++) for (const group of by) if (group[n]) out.push(group[n]);
  return out;
}

export function browse(all: Shown[], { kind, role, q = '', prefer }: Filter): Shown[] {
  const words = contentTokens(q);
  const list = all.filter((i) => {
    if (kind && i.kind !== kind) return false;
    if (role && i.roles.length > 0 && !i.roles.includes(role)) return false;
    if (!words.length) return true;
    const hay = contentTokens(`${i.title} ${i.does} ${i.by} ${i.kind} ${i.kind === 'prompt' ? i.body : ''}`);
    return words.every((w) => hay.some((h) => h.startsWith(w) || (w.length > 4 && h.startsWith(w.slice(0, -1)))));
  });
  // Role özel olan, herkese açık olandan; o da başka role özel olandan önce gelir
  const near = role ?? prefer;
  const rank = (i: Shown) => (i.roles.includes(near!) ? 0 : i.roles.length === 0 ? 1 : 2);
  const order = (i: Shown) => (FIRST.indexOf(i.title) + FIRST.length + 1) % (FIRST.length + 1);
  // Aramada adı tutan, yalnızca içinde geçenden önce gelir
  const named = (i: Shown) => {
    const t = contentTokens(i.title);
    return words.length && words.every((w) => t.some((h) => h.startsWith(w))) ? 0 : 1;
  };
  list.sort((a, b) => named(a) - named(b) || (near ? rank(a) - rank(b) : order(a) - order(b)));
  const own = list.filter((i) => i.mine || i.pending);
  const rest = list.filter((i) => !i.mine && !i.pending);
  return [...own, ...(kind || words.length ? rest : mix(rest))];
}

/** Kartta görünen örnek: prompt'un asıl görevi ya da AI'a söylenecek cümle */
export function sample(i: WorkshopItem): string {
  if (i.kind === 'prompt') return i.body?.split(/Görev(?: 1)?:\s*/)[1] ?? i.body?.replace(/^Rol:[^.]*\.\s*/, '') ?? '';
  const say = i.tryWith || i.install || '';
  const named = `${i.id} ile `;
  return say.startsWith(named) ? say.charAt(named.length).toLocaleUpperCase('tr') + say.slice(named.length + 1) : say;
}

/** Detayın altındaki öneriler: önce aynı türden, sonra aynı role yarayan diğer türlerden */
export function related(all: Shown[], i: Shown, max = 4): Shown[] {
  const rest = browse(all, { prefer: i.roles[0] }).filter((x) => x.id !== i.id && !x.mine && !x.pending);
  const same = rest.filter((x) => x.kind === i.kind);
  const other = rest.filter((x) => x.kind !== i.kind && (!i.roles.length || x.roles.some((r) => i.roles.includes(r))));
  return [...same, ...other].slice(0, max);
}

/** Ekleyen kişinin dosyayla birlikte ekibe göndereceği mesaj */
export const messageFor = (i: WorkshopItem) => `Merhaba, Atölye’ye bir ${kindWord(i.kind)} eklemek istiyorum: ${i.title}\n${i.does}\n\nDosyası ekte: ${i.id}.json`;
