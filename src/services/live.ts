import { useMemo, useSyncExternalStore } from 'react';
import { EXPERTS } from '../data/experts';
import { TAG_BY_ID } from '../data/tags';
import type { Expert } from '../data/types';
import { findExpertsSync, rankExpertsByTags, type FindResult, type RankOptions } from '../lib/matcher';
import { allItems, FILES, type Shown } from '../lib/workshop';
import type { WorkshopItem } from '../lib/workshopItem';
import { useAppState } from '../lib/store';
import { services } from './index';
import { GUEST } from './local';
import type { Session } from './ports';

// Ekranların kullandığı canlı veriler. Yerel sürümde veri ilk anda hazırdır;
// sunuculu sürümde son bilinen kopya gösterilir, yenisi gelince ekran güncellenir.

interface Live<T> {
  data: T;
  /** Sunucuya ulaşılamadı, son bilinen kopya gösteriliyor */
  stale: boolean;
}

/** keep: son kopya cihazda saklanır, internet yokken gösterilir */
export function live<T>(name: string, initial: T, load: (() => Promise<T>) | null, keep = true) {
  const cache = `ai-pusula:${name}`;
  let now: Live<T> = { data: initial, stale: false };
  let askedAt = 0;
  const listeners = new Set<() => void>();
  const set = (next: Live<T>) => {
    now = next;
    listeners.forEach((l) => l());
  };
  if (load && keep) {
    try {
      const raw = localStorage.getItem(cache);
      if (raw) now = { data: JSON.parse(raw) as T, stale: false };
    } catch {
      /* önbellek yoksa ilk değerle başlar */
    }
  }
  async function refresh() {
    if (!load) return;
    askedAt = Date.now();
    try {
      const data = await load();
      set({ data, stale: false });
      if (!keep) return;
      try {
        localStorage.setItem(cache, JSON.stringify(data));
      } catch {
        /* önbelleğe yazılamasa da ekran güncel */
      }
    } catch {
      set({ ...now, stale: true });
    }
  }
  const subscribe = (l: () => void) => {
    listeners.add(l);
    if (!askedAt) void refresh();
    return () => listeners.delete(l);
  };
  // Sekmeye ya da internete dönünce tazelenir: başkasının eklediği de görünür
  if (load && typeof window !== 'undefined') {
    const again = () => askedAt && Date.now() - askedAt > 15_000 && void refresh();
    window.addEventListener('focus', again);
    window.addEventListener('online', () => void refresh());
  }
  return { refresh, use: () => useSyncExternalStore(subscribe, () => now) };
}

const remote = services.mode === 'http';
const session = live<Session>('oturum', GUEST, remote ? services.session : null, false);
const workshop = live<WorkshopItem[]>('atolye', FILES, remote ? services.workshop.list : null);
// Gerçek dizin bağlıysa kurgusal kişiler hiçbir koşulda gösterilmez
const experts = live<Expert[]>('uzmanlar', remote ? [] : EXPERTS, remote ? services.experts.list : null);

export const useSession = () => session.use().data;
export const useExperts = () => experts.use().data;
/** Dizin hiç yüklenemedi: ne sunucu ne saklı kopya var */
export const useExpertsDown = () => {
  const { data, stale } = experts.use();
  return stale && data.length === 0;
};

/** Atölyedeki her şey: yayındakiler, bu cihazda bekleyenler ve derslerdeki prompt'lar. */
export function useWorkshop(): { items: Shown[]; stale: boolean } {
  const { data, stale } = workshop.use();
  const { workshop: mine } = useAppState();
  return useMemo(() => ({ items: allItems(data, mine), stale }), [data, mine, stale]);
}

export const isRemote = remote;
export const reloadWorkshop = () => workshop.refresh();

export async function submitItem(item: WorkshopItem): Promise<WorkshopItem> {
  const saved = await services.workshop.submit!(item);
  await workshop.refresh();
  return saved;
}

export async function takeDownItem(id: string) {
  await services.workshop.remove!(id);
  await workshop.refresh();
}

export async function approveItem(id: string) {
  await services.workshop.approve!(id);
  await workshop.refresh();
}

/** Önce yerel eşleştirici. Konuyu tanıyamazsa ve servis varsa anlamayı ona bırakır. */
export async function findExperts(list: Expert[], query: string, opts?: RankOptions, topics = services.experts.topics): Promise<FindResult> {
  const own = findExpertsSync(list, query, opts);
  if (!own.fallback || !topics) return own;
  try {
    const tags = (await topics(query)).map((tag) => ({ tag, label: TAG_BY_ID[tag].label, weight: 1, matched: query }));
    return tags.length ? { query, tags, matches: rankExpertsByTags(list, tags, opts), fallback: false } : own;
  } catch {
    return own;
  }
}
