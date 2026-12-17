import type { RoleId } from '../data/types';

// Atölye öğesinin biçimi ve kuralları. Form, testler ve dosyalar aynı kontrolden geçer.

export const KIND_IDS = ['prompt', 'skill', 'agent', 'mcp', 'plugin'] as const;
export type Kind = (typeof KIND_IDS)[number];

export interface WorkshopItem {
  id: string;
  kind: Kind;
  title: string;
  /** Ne işe yarar? Kartta görünen tek cümle. */
  does: string;
  /** Boşsa herkes için */
  roles: RoleId[];
  /** Prompt metni ya da SKILL.md / agent dosyasının tamamı */
  body?: string;
  /** MCP ve plugin için kurulum komutu */
  install?: string;
  /** Neye erişir, neyi değiştirir? */
  access?: string;
  /** Denemek için yazılacak ilk cümle */
  tryWith?: string;
  by: string;
  link?: string;
  added: string;
  /** Deneyip onaylayan kişi */
  checkedBy?: string;
  /** Sunucuda onay bekliyor; yalnızca ekleyen ve onaylayan görür */
  pending?: boolean;
}

/** Gerçek bir anahtar, parola, kimlik ya da iletişim bilgisi gibi duran metinler. */
const SECRET = [
  /\b(?:ghp|gho|github_pat|glpat|sk|xox[abp])[-_][A-Za-z0-9_-]{12,}/,
  /\bAKIA[0-9A-Z]{16}\b/,
  /-----BEGIN [A-Z ]*PRIVATE/,
  /\b\d{11}\b/,
  /\bTR\d{2}(?:\s?\d){22}\b/,
  /[\w.+-]+@[a-z0-9-]+\.[a-z]{2,}/i,
  /(?:api[_ -]?key|token|password|parola|şifre|secret)["']?\s*[:=]\s*["']?[A-Za-z0-9_\-+/.]{8,}/i,
];

export const hasSecret = (text: string) => SECRET.some((r) => r.test(text));

export const hasFile = (k: Kind) => k === 'skill' || k === 'agent';
export const hasCommand = (k: Kind) => k === 'mcp' || k === 'plugin';

/** Atölyenin kendi sayfa adresleri */
const RESERVED = ['ekle', 'kur'];

/** Yayına engel olan eksikler. Boş liste: hazır. */
export function problems(i: WorkshopItem): string[] {
  const out: string[] = [];
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(i.id) || RESERVED.includes(i.id)) out.push('Başka bir ad seç.');
  if (!KIND_IDS.includes(i.kind)) out.push('Türü seç.');
  if (i.title.trim().length < 3) out.push('Adını yaz.');
  if (i.does.trim().length < 15) out.push('Ne işe yaradığını bir cümleyle yaz.');
  if (i.does.length > 140) out.push('Açıklama en fazla 140 karakter olsun.');
  if (!i.by.trim()) out.push('Kimin eklediğini yaz.');
  if (i.link && !/^https:\/\//.test(i.link)) out.push('Kaynak bağlantısı https ile başlamalı.');
  if (hasCommand(i.kind)) {
    if (!i.install?.trim()) out.push('Kurulum komutunu yaz.');
    if (!i.link) out.push('Kaynağının https bağlantısını ekle.');
  } else if ((i.body ?? '').trim().length < 20) out.push(hasFile(i.kind) ? 'Dosyanın içeriğini ekle.' : 'Prompt’u yaz.');
  if (hasFile(i.kind) && i.body?.trim() && !/^---\n[\s\S]*?\bname:\s*\S[\s\S]*?\bdescription:\s*\S[\s\S]*?\n---/.test(i.body.trim())) out.push('Dosya, name ve description içeren bir başlıkla (---) başlamalı.');
  if (i.kind !== 'prompt' && !i.access?.trim()) out.push('Neye eriştiğini yaz.');
  if (hasSecret([i.title, i.does, i.body, i.install, i.access, i.tryWith].join('\n'))) out.push('Anahtar, parola, e-posta ya da kimlik numarası var gibi. Çıkar, öyle ekle.');
  return out;
}

const TR: Record<string, string> = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' };

/** "MR ön incelemesi" → "mr-on-incelemesi" */
export const slug = (title: string) =>
  title
    .toLocaleLowerCase('tr')
    .replace(/[çğıöşüâîû]/g, (c) => TR[c])
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48)
    .replace(/-+$/, '');

/** Öğenin ekibe gönderilen ve src/data/atolye içine konan hali. */
export function itemFile({ pending: _, ...item }: WorkshopItem): string {
  return `${JSON.stringify(item, null, 2)}\n`;
}

/** Dosyanın projede duracağı yer. Skill klasörü komutun adıdır. */
export function filePath(i: WorkshopItem): string {
  const name = /^name:\s*([a-z0-9-]+)\s*$/m.exec(i.body ?? '')?.[1] ?? i.id;
  return i.kind === 'agent' ? `.claude/agents/${name}.md` : `.claude/skills/${name}/SKILL.md`;
}
