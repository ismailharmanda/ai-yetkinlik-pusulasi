import { Blocks, Bot, GraduationCap, MessageSquareText, Plug, type LucideIcon } from 'lucide-react';
import { MODULES } from '../data/modules';
import type { Module, RoleId } from '../data/types';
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
    does: p.prompt.replace(/\s+/g, ' '),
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

export interface Filter {
  kind?: Kind | null;
  role?: RoleId | null;
  q?: string;
}

/** Türler sırayla karışsın: ilk ekranda yalnızca prompt görünmesin. */
function mix(list: Shown[]): Shown[] {
  const by = KINDS.map((k) => list.filter((i) => i.kind === k.id));
  const out: Shown[] = [];
  for (let n = 0; out.length < list.length; n++) for (const group of by) if (group[n]) out.push(group[n]);
  return out;
}

export function browse(all: Shown[], { kind, role, q = '' }: Filter): Shown[] {
  const words = contentTokens(q);
  const list = all.filter((i) => {
    if (kind && i.kind !== kind) return false;
    if (role && i.roles.length > 0 && !i.roles.includes(role)) return false;
    if (!words.length) return true;
    const hay = contentTokens(`${i.title} ${i.does} ${i.by} ${i.kind} ${i.module?.title ?? ''}`);
    return words.every((w) => hay.some((h) => h.startsWith(w) || (w.length > 4 && h.startsWith(w.slice(0, -1)))));
  });
  // Role özel olan, herkese açık olandan önce gelir
  if (role) list.sort((a, b) => Number(b.roles.includes(role)) - Number(a.roles.includes(role)));
  const own = list.filter((i) => i.mine || i.pending);
  const rest = list.filter((i) => !i.mine && !i.pending);
  return [...own, ...(kind ? rest : mix(rest))];
}
