import { useMemo } from 'react';
import { AXES, axisOfModule, scoreAssessment, type AxisId } from '../data/competency';
import { MODULES } from '../data/modules';
import type { Module, RoleId } from '../data/types';
import { buildRoute, type LearningRoute } from './route';
import { useAppState, type AppState } from './store';

// Türetilmiş ilerleme bilgisi: rota, eksen puanları, rozetler. Hepsi saf fonksiyon + tek hook.

export const QUIZ_PASS = 2; // 3 sorudan en az 2 doğru

export function quizPassed(state: Pick<AppState, 'quizResults'>, moduleId: string): boolean {
  return (state.quizResults[moduleId]?.score ?? 0) >= QUIZ_PASS;
}

/** Kullanıcının pusulasına giren modüller: Ortak Temel + kendi rolü (rol yoksa yalnızca Ortak Temel) */
export function compassModules(role: RoleId | undefined, modules: Module[] = MODULES): Module[] {
  return modules.filter((m) => m.track === 'core' || m.track === role);
}

/**
 * Eksen başına kazanılmış yetkinlik (0–3): tamamlanan modül 0.8, quiz’i de geçilmişse 1 sayılır.
 */
export function earnedScores(state: Pick<AppState, 'completed' | 'quizResults'>, modules: Module[]): Record<AxisId, number> {
  const out = {} as Record<AxisId, number>;
  for (const a of AXES) {
    const list = modules.filter((m) => axisOfModule(m) === a.id);
    if (list.length === 0) {
      out[a.id] = 0;
      continue;
    }
    const pts = list.reduce((s, m) => s + (state.completed.includes(m.id) ? (quizPassed(state, m.id) ? 1 : 0.8) : 0), 0);
    out[a.id] = (pts / list.length) * 3;
  }
  return out;
}

export interface BadgeDef {
  id: string;
  title: string;
  description: string;
  icon: 'play' | 'layers' | 'shield' | 'target' | 'route' | 'check' | 'compass' | 'users' | 'chat' | 'sparkle' | 'bulb' | 'book';
}

export const BADGES: BadgeDef[] = [
  { id: 'pusula', title: 'Pusulanı ayarladın', description: 'Yetkinlik değerlendirmesini tamamla.', icon: 'compass' },
  { id: 'ilk-adim', title: 'İlk adım', description: 'İlk modülünü tamamla.', icon: 'play' },
  { id: 'temel', title: 'Temeller sağlam', description: 'Ortak Temel’in dört modülünü bitir.', icon: 'layers' },
  { id: 'sorumlu', title: 'Sorumlu kullanıcı', description: 'Sorumlu AI modülünü bitir ve testini geç.', icon: 'shield' },
  { id: 'keskin-goz', title: 'Keskin göz', description: '5 modül testini tam puanla geç.', icon: 'target' },
  { id: 'yari-yol', title: 'Yolun yarısı', description: 'Rotandaki zorunlu modüllerin yarısını bitir.', icon: 'route' },
  { id: 'rota-tamam', title: 'Rota tamam', description: 'Rotandaki tüm zorunlu modülleri bitir.', icon: 'check' },
  { id: 'kasif', title: 'Kaşif', description: 'Başka bir rolün modülünü bitir.', icon: 'sparkle' },
  { id: 'dogru-kisi', title: 'Doğru kişiye sor', description: '“Kime sorayım?” ile 3 farklı soru ara.', icon: 'users' },
  { id: 'not-defteri', title: 'Not defteri', description: '3 modülde kendine not al.', icon: 'book' },
  { id: 'sablon-ustasi', title: 'Şablon ustası', description: 'Prompt oluşturucuda bir şablon kaydet.', icon: 'bulb' },
  { id: 'mentor', title: 'Mentor arayışı', description: 'Mentor eşleştirme talebi oluştur.', icon: 'chat' },
];

export function unlockedBadges(state: AppState, route: LearningRoute | null): Set<string> {
  const u = new Set<string>();
  const done = new Set(state.completed);
  const core = MODULES.filter((m) => m.track === 'core');
  const required = route ? route.phases.flatMap((p) => p.items).filter((i) => i.required) : [];
  const reqDone = required.filter((i) => done.has(i.module.id)).length;
  const fullScores = Object.values(state.quizResults).filter((r) => r.score === r.total).length;
  const role = state.profile?.role;

  if (state.assessment && scoreAssessment(state.assessment.answers)) u.add('pusula');
  if (done.size > 0) u.add('ilk-adim');
  if (core.every((m) => done.has(m.id))) u.add('temel');
  if (done.has('core-03-sorumlu-ai') && quizPassed(state, 'core-03-sorumlu-ai')) u.add('sorumlu');
  if (fullScores >= 5) u.add('keskin-goz');
  if (required.length > 0 && reqDone >= required.length / 2) u.add('yari-yol');
  if (required.length > 0 && reqDone === required.length) u.add('rota-tamam');
  if (role && MODULES.some((m) => done.has(m.id) && m.track !== 'core' && m.track !== role)) u.add('kasif');
  if (state.recentQueries.length >= 3) u.add('dogru-kisi');
  if (Object.keys(state.notes).length >= 3) u.add('not-defteri');
  if (state.savedPrompts.length > 0) u.add('sablon-ustasi');
  if (state.mentorRequests.length > 0) u.add('mentor');
  return u;
}

export interface Learning {
  state: AppState;
  route: LearningRoute | null;
  selfScores: Record<AxisId, number> | null;
  earned: Record<AxisId, number>;
  badges: Set<string>;
  requiredCount: number;
  requiredDone: number;
}

export function useLearning(): Learning {
  const state = useAppState();
  return useMemo(() => {
    const selfScores = state.assessment ? scoreAssessment(state.assessment.answers) : null;
    const route = state.profile ? buildRoute(state.profile, MODULES, selfScores, state.completed) : null;
    const required = route ? route.phases.flatMap((p) => p.items).filter((i) => i.required) : [];
    return {
      state,
      route,
      selfScores,
      earned: earnedScores(state, compassModules(state.profile?.role)),
      badges: unlockedBadges(state, route),
      requiredCount: required.length,
      requiredDone: required.filter((i) => state.completed.includes(i.module.id)).length,
    };
  }, [state]);
}
