import { axisOfModule, KNOWN_THRESHOLD, type AxisId } from '../data/competency';
import type { GoalId, Level, Module, RoleId } from '../data/types';

// Kişiselleştirilmiş öğrenme rotası. Saf fonksiyon: aynı profil → aynı rota.

export interface Profile {
  name?: string;
  role: RoleId;
  experience: Level;
  goals: GoalId[];
  weeklyHours: number;
  createdAt: string;
  /** Ana sayfadaki örnek kişilerden biri geziliyor */
  demo?: boolean;
}

export interface RouteItem {
  module: Module;
  required: boolean;
  goalMatch: boolean;
  note?: string;
  /** Yetkinlik değerlendirmesine göre bildiği düşünülen konu */
  known?: boolean;
}

export interface RoutePhase {
  id: 'core' | 'role' | 'next';
  title: string;
  description: string;
  items: RouteItem[];
}

export interface WeekPlan {
  week: number;
  items: RouteItem[];
  minutes: number;
}

export interface LearningRoute {
  phases: RoutePhase[];
  weeks: WeekPlan[];
  requiredMinutes: number;
  optionalMinutes: number;
}

/** Rol değiştirenler ve meraklılar için komşu roller: hedefe uyan modüller "sonraki adım"a eklenir. */
export const ROLE_NEIGHBORS: Record<RoleId, RoleId[]> = {
  backend: ['devops', 'data'],
  frontend: ['ux', 'mobile'],
  mobile: ['frontend', 'backend'],
  qa: ['backend', 'devops'],
  analyst: ['pm', 'ux'],
  pm: ['analyst', 'ux'],
  ux: ['frontend', 'analyst'],
  devops: ['backend', 'qa'],
  data: ['backend', 'analyst'],
};

const MANDATORY_CORE = new Set(['core-03-sorumlu-ai']);

export function buildRoute(profile: Profile, allModules: Module[], assessment?: Record<AxisId, number> | null, completed: string[] = []): LearningRoute {
  const goals = new Set(profile.goals);
  const matchesGoal = (m: Module) => m.goals.some((g) => goals.has(g));
  const exp = profile.experience;

  // 1) Ortak Temel
  const coreItems: RouteItem[] = allModules
    .filter((m) => m.track === 'core')
    .map((m) => {
      const mandatory = MANDATORY_CORE.has(m.id);
      const required = exp === 1 || mandatory;
      return {
        module: m,
        required,
        goalMatch: matchesGoal(m),
        note: mandatory ? 'Herkes için zorunlu' : required ? undefined : 'Hızlı tekrar (opsiyonel)',
      };
    });

  // 2) Rolüne özel
  const own = allModules.filter((m) => m.track === profile.role).sort(byLevelThenId);
  const isRequired = (lvl: Level) => (exp === 3 ? lvl >= 2 : lvl <= 2);
  const roleItems: RouteItem[] = own
    .filter((m) => isRequired(m.level) || (exp === 3 && m.level === 1))
    .map((m) => ({
      module: m,
      required: isRequired(m.level),
      goalMatch: matchesGoal(m),
      note: !isRequired(m.level) ? 'Bildiğin konular olabilir, göz at' : undefined,
    }))
    .sort((a, b) => a.module.level - b.module.level || Number(b.goalMatch) - Number(a.goalMatch) || a.module.id.localeCompare(b.module.id));

  // 3) Sonraki adım: kendi rolünün ileri modülleri + komşu rollerden hedefe uyanlar
  const nextItems: RouteItem[] = own
    .filter((m) => !roleItems.some((r) => r.module.id === m.id))
    .map((m) => ({ module: m, required: false, goalMatch: matchesGoal(m), note: 'Temeli bitirince' }));

  const neighbors = ROLE_NEIGHBORS[profile.role];
  const maxLevel = Math.min(3, exp + 1) as Level;
  const neighborPicks = allModules
    .filter((m) => neighbors.includes(m.track as RoleId) && m.level <= maxLevel && matchesGoal(m))
    .map((m) => ({ m, overlap: m.goals.filter((g) => goals.has(g)).length }))
    .sort((a, b) => b.overlap - a.overlap || a.m.level - b.m.level || neighbors.indexOf(a.m.track as RoleId) - neighbors.indexOf(b.m.track as RoleId) || a.m.id.localeCompare(b.m.id))
    .slice(0, 2)
    .map(({ m }) => ({ module: m, required: false, goalMatch: true, note: 'Komşu rolden, hedefinle uyumlu' }));
  nextItems.push(...neighborPicks);
  nextItems.sort((a, b) => Number(b.goalMatch) - Number(a.goalMatch) || a.module.level - b.module.level);

  // 4) Yetkinlik değerlendirmesi: güçlü olduğu eksenlerdeki BAŞLANGIÇ modülleri opsiyonele düşer.
  //    Orta ve ileri modüller değerlendirmeden bağımsız olarak zorunlu kalır; Sorumlu AI her zaman zorunlu.
  //    Bitirilmiş durak rotadan düşmez: kullanıcının emeği sayılmaya devam eder.
  if (assessment) {
    for (const item of [...coreItems, ...roleItems]) {
      if (!item.required || item.module.level !== 1 || MANDATORY_CORE.has(item.module.id) || completed.includes(item.module.id)) continue;
      if ((assessment[axisOfModule(item.module)] ?? 0) >= KNOWN_THRESHOLD) {
        item.required = false;
        item.known = true;
        item.note = 'Değerlendirmene göre bu konuda güçlüsün — göz atman yeterli';
      }
    }
  }

  const phases: RoutePhase[] = [
    {
      id: 'core',
      title: 'Ortak Temel',
      description: exp === 1 ? 'Her rol için ortak başlangıç. Buradan başla.' : 'Bildiklerini tazele; Sorumlu AI herkes için zorunlu.',
      items: coreItems,
    },
    {
      id: 'role',
      title: 'Rolüne özel',
      description: 'Rolünde AI’ın en çok fark yarattığı konular, seviyene göre sıralı.',
      items: roleItems,
    },
    {
      id: 'next',
      title: 'Sonraki adım',
      description: 'Rotanı bitirdikten sonra derinleşmek ya da komşu rollere açılmak için.',
      items: nextItems,
    },
  ];

  const required = phases.flatMap((p) => p.items).filter((i) => i.required);
  const optional = phases.flatMap((p) => p.items).filter((i) => !i.required);

  return {
    phases,
    weeks: planWeeks(required, profile.weeklyHours),
    requiredMinutes: sum(required),
    optionalMinutes: sum(optional),
  };
}

/** Zorunlu modülleri sırayla haftalara yerleştirir (haftalık kapasiteyi aşmadan). */
export function planWeeks(items: RouteItem[], weeklyHours: number): WeekPlan[] {
  const capacity = Math.max(60, weeklyHours * 60);
  const weeks: WeekPlan[] = [];
  let current: WeekPlan = { week: 1, items: [], minutes: 0 };
  for (const item of items) {
    const d = item.module.durationMin;
    if (current.items.length > 0 && current.minutes + d > capacity) {
      weeks.push(current);
      current = { week: current.week + 1, items: [], minutes: 0 };
    }
    current.items.push(item);
    current.minutes += d;
  }
  if (current.items.length) weeks.push(current);
  return weeks;
}

function byLevelThenId(a: Module, b: Module) {
  return a.level - b.level || a.id.localeCompare(b.id);
}

function sum(items: RouteItem[]) {
  return items.reduce((s, i) => s + i.module.durationMin, 0);
}

/** Ekranda geçen süre: ders, prompt, tuzak ve test metni (dakikada ~180 kelime) + test için düşünme payı. */
export function lessonMinutes(m: Module): number {
  const text = [...m.lesson.map((l) => `${l.heading} ${l.body}`), ...m.pitfalls, ...m.exercise.steps, ...m.prompts.map((p) => p.prompt)].join(' ');
  return Math.ceil(text.split(/\s+/).length / 180) + 3;
}

export function formatMinutes(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (h === 0) return `${m} dk`;
  return m === 0 ? `${h} sa` : `${h} sa ${m} dk`;
}
