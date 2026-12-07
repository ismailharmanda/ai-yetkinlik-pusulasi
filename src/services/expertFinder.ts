import { EXPERTS } from '../data/experts';
import type { Expert } from '../data/types';
import { findExpertsSync, type FindResult, type RankOptions } from '../lib/matcher';

// Uzman bulucu servisi. Arayüz bu fonksiyonları kullanır; içeride şimdilik çevrimdışı
// kural tabanlı eşleştirici çalışır.
//
// İleride:
//   - Gerçek çalışan dizini → `listExperts` bir API çağrısına dönüşür (çevrimdışıyken önbellekten).
//   - LLM ile sorgu anlama → `findExperts` önce yerel sonucu döndürür, internet varsa
//     LLM/embedding servisinden gelen sonuçla zenginleştirir. Arayüz zaten Promise beklediği
//     için değişiklik gerekmez.

export interface ExpertFinder {
  listExperts(): Promise<Expert[]>;
  findExperts(query: string, opts?: RankOptions): Promise<FindResult>;
}

export const localExpertFinder: ExpertFinder = {
  async listExperts() {
    return EXPERTS;
  },
  async findExperts(query, opts) {
    return findExpertsSync(EXPERTS, query, opts);
  },
};

export const expertFinder: ExpertFinder = localExpertFinder;
