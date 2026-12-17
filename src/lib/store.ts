import { useSyncExternalStore } from 'react';
import type { RoleId } from '../data/types';
import type { Profile } from './route';
import { problems, type WorkshopItem } from './workshopItem';

// Kullanıcı durumu yalnızca bu cihazda (localStorage) tutulur. Sunucu yok, hesap yok.
// Tarayıcı depolamaya izin vermezse (gizli pencere vb.) uygulama bellekte çalışmaya devam eder.

export interface MentorRequest {
  id: string;
  createdAt: string;
  name: string;
  role: RoleId;
  topic: string;
  goal: string;
  format: string;
  duration: string;
  suggestedMentorIds: string[];
}

export interface QuizResult {
  score: number;
  total: number;
  at: string;
}

export interface SavedPrompt {
  id: string;
  title: string;
  text: string;
  createdAt: string;
}

export type ThemeChoice = 'system' | 'light' | 'dark';

export interface AppState {
  version: 1;
  profile: Profile | null;
  completed: string[];
  mentorRequests: MentorRequest[];
  recentQueries: string[];
  quizResults: Record<string, QuizResult>;
  notes: Record<string, string>;
  savedPrompts: SavedPrompt[];
  /** Atölyeye eklenmek üzere bu cihazda hazırlananlar */
  workshop: WorkshopItem[];
  /** Uygulama adımlarında işaretlenenler (modül id → adım sıraları) */
  practice: Record<string, number[]>;
  /** Yetkinlik değerlendirmesi cevapları (soru id → 0–3) */
  assessment: { answers: Record<string, number>; at: string } | null;
  seenBadges: string[];
  theme: ThemeChoice;
}

const KEY = 'ai-pusula:v1';
const EMPTY: AppState = {
  version: 1,
  profile: null,
  completed: [],
  mentorRequests: [],
  recentQueries: [],
  quizResults: {},
  notes: {},
  savedPrompts: [],
  workshop: [],
  practice: {},
  assessment: null,
  seenBadges: [],
  theme: 'system',
};

function load(): AppState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return { ...EMPTY, ...parsed, version: 1 };
  } catch {
    return EMPTY;
  }
}

let state: AppState = load();
const listeners = new Set<() => void>();

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* depolama yoksa bellekte devam */
  }
}

export function setState(update: (s: AppState) => AppState) {
  state = update(state);
  persist();
  listeners.forEach((l) => l());
}

export function getState() {
  return state;
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useAppState(): AppState {
  return useSyncExternalStore(subscribe, getState, getState);
}

// ---- Eylemler ----

export function saveProfile(profile: Profile) {
  setState((s) => ({ ...s, profile }));
}

const OWN = 'ai-pusula:kendi';

/** Örnek kişiyle gez: kullanıcının kendi verisi kenara alınır, çıkınca geri gelir. */
export function enterDemo(profile: Profile) {
  if (!state.profile?.demo) {
    try {
      localStorage.setItem(OWN, JSON.stringify(state));
    } catch {
      /* depolama yoksa yalnızca bu oturumda gezilir */
    }
  }
  setState((s) => ({ ...EMPTY, theme: s.theme, profile: { ...profile, demo: true } }));
}

export function exitDemo() {
  let own = EMPTY;
  try {
    const raw = localStorage.getItem(OWN);
    if (raw) own = { ...EMPTY, ...(JSON.parse(raw) as Partial<AppState>), version: 1 };
    localStorage.removeItem(OWN);
  } catch {
    /* kendi verisi yoksa boş başlar */
  }
  setState((s) => ({ ...own, theme: s.theme }));
}

export function toggleCompleted(moduleId: string) {
  setState((s) => ({
    ...s,
    completed: s.completed.includes(moduleId) ? s.completed.filter((id) => id !== moduleId) : [...s.completed, moduleId],
  }));
}

export function rememberQuery(q: string) {
  const query = q.trim();
  if (!query) return;
  setState((s) => ({ ...s, recentQueries: [query, ...s.recentQueries.filter((x) => x !== query)].slice(0, 6) }));
}

export function addMentorRequest(r: MentorRequest) {
  setState((s) => ({ ...s, mentorRequests: [r, ...s.mentorRequests] }));
}

export function removeMentorRequest(id: string) {
  setState((s) => ({ ...s, mentorRequests: s.mentorRequests.filter((r) => r.id !== id) }));
}

export function saveQuizResult(moduleId: string, score: number, total: number) {
  setState((s) => {
    const prev = s.quizResults[moduleId];
    // En iyi sonucu sakla
    if (prev && prev.score >= score) return s;
    return { ...s, quizResults: { ...s.quizResults, [moduleId]: { score, total, at: new Date().toISOString() } } };
  });
}

export function markCompleted(moduleId: string) {
  setState((s) => (s.completed.includes(moduleId) ? s : { ...s, completed: [...s.completed, moduleId] }));
}

export function saveNote(moduleId: string, text: string) {
  setState((s) => {
    const notes = { ...s.notes };
    if (text.trim()) notes[moduleId] = text;
    else delete notes[moduleId];
    return { ...s, notes };
  });
}

export function savePractice(moduleId: string, steps: number[]) {
  setState((s) => ({ ...s, practice: { ...s.practice, [moduleId]: steps } }));
}

export function savePrompt(title: string, text: string) {
  const p: SavedPrompt = { id: `p-${Date.now().toString(36)}`, title: title.trim() || 'Adsız şablon', text, createdAt: new Date().toISOString() };
  setState((s) => ({ ...s, savedPrompts: [p, ...s.savedPrompts] }));
}

export function removeSavedPrompt(id: string) {
  setState((s) => ({ ...s, savedPrompts: s.savedPrompts.filter((p) => p.id !== id) }));
}

export function saveWorkshopItem(item: WorkshopItem) {
  setState((s) => ({ ...s, workshop: [item, ...s.workshop.filter((i) => i.id !== item.id)] }));
}

export function removeWorkshopItem(id: string) {
  setState((s) => ({ ...s, workshop: s.workshop.filter((i) => i.id !== id) }));
}

export function saveAssessment(answers: Record<string, number>) {
  setState((s) => ({ ...s, assessment: { answers, at: new Date().toISOString() } }));
}

export function clearAssessment() {
  setState((s) => ({ ...s, assessment: null }));
}

export function markBadgesSeen(ids: string[]) {
  setState((s) => ({ ...s, seenBadges: [...new Set([...s.seenBadges, ...ids])] }));
}

export function setTheme(theme: ThemeChoice) {
  setState((s) => ({ ...s, theme }));
}

export function resetAll() {
  setState((s) => ({ ...EMPTY, theme: s.theme }));
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

export function exportState(): string {
  return JSON.stringify({ ...state, exportedAt: new Date().toISOString() }, null, 2);
}

export function importState(json: string): boolean {
  try {
    const parsed = JSON.parse(json) as Partial<AppState>;
    if (typeof parsed !== 'object' || parsed === null || !Array.isArray(parsed.completed)) return false;
    setState(() => ({
      ...EMPTY,
      profile: parsed.profile ?? null,
      completed: parsed.completed!.filter((x): x is string => typeof x === 'string'),
      mentorRequests: Array.isArray(parsed.mentorRequests) ? parsed.mentorRequests : [],
      recentQueries: Array.isArray(parsed.recentQueries) ? parsed.recentQueries.filter((x): x is string => typeof x === 'string') : [],
      quizResults: isRecord(parsed.quizResults) ? (parsed.quizResults as AppState['quizResults']) : {},
      notes: isRecord(parsed.notes) ? (parsed.notes as AppState['notes']) : {},
      savedPrompts: Array.isArray(parsed.savedPrompts) ? parsed.savedPrompts : [],
      workshop: Array.isArray(parsed.workshop) ? parsed.workshop.filter((i) => problems(i).length === 0) : [],
      practice: isRecord(parsed.practice) ? (parsed.practice as AppState['practice']) : {},
      assessment: isRecord(parsed.assessment) ? (parsed.assessment as AppState['assessment']) : null,
      seenBadges: Array.isArray(parsed.seenBadges) ? parsed.seenBadges : [],
      theme: getState().theme,
    }));
    return true;
  } catch {
    return false;
  }
}
