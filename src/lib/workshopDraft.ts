import type { Kind, WorkshopItem } from './workshopItem';

// Ekleme formunun taslağı. Uygulama açıkken sayfa değişse de kaybolmaz;
// "Prompt kur" ekranı ve saklanan prompt'lar formu buradan doldurur.

export type Draft = Omit<WorkshopItem, 'id' | 'added'> & { id?: string };

let draft: Draft | null = null;

export const emptyDraft = (kind: Kind = 'prompt', by = ''): Draft => ({ kind, title: '', does: '', roles: [], body: '', install: '', access: '', tryWith: '', by, link: '' });
export const startDraft = (d: Partial<Draft>) => {
  draft = { ...emptyDraft(), ...d };
};
export const keepDraft = (d: Draft | null) => {
  draft = d;
};
export const readDraft = () => draft;
