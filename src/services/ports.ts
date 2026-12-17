import type { Expert, RoleId, TagId } from '../data/types';
import type { WorkshopItem } from '../lib/workshopItem';

// Uygulamanın dış dünyaya açılan bütün kapıları. Ekranlar yalnızca bu sözleşmeleri bilir;
// arkasında yerel dosya mı, şirket sunucusu mu olduğunu bilmez.
//   local.ts → bugün: sunucusuz, internetsiz
//   http.ts  → ürün: şirketin API'si (sözleşme: docs/MIMARI.md)

export interface Session {
  user: { name: string; role?: RoleId; canApprove?: boolean } | null;
  /** LLM bağlı mı? Değilse ilgili düğmeler hiç görünmez. */
  assistant: boolean;
  signInUrl?: string;
}

export interface WorkshopPort {
  list(): Promise<WorkshopItem[]>;
  /** Yoksa: kişi dosyayı indirip ekibe gönderir. Varsa: öğe doğrudan onaya düşer. */
  submit?(item: WorkshopItem): Promise<WorkshopItem>;
  approve?(id: string): Promise<WorkshopItem>;
  /** Ekleyen geri çeker ya da onaylayan kaldırır */
  remove?(id: string): Promise<void>;
}

export interface ExpertPort {
  list(): Promise<Expert[]>;
  /** Yerel eşleştirici konuyu tanıyamazsa devreye giren anlama servisi (LLM) */
  topics?(query: string): Promise<TagId[]>;
}

export interface AssistantPort {
  /** Cevap geldikçe onText çağrılır; tam metin döner. */
  ask(prompt: string, opts: { signal?: AbortSignal; onText: (soFar: string) => void }): Promise<string>;
}

export interface Services {
  mode: 'local' | 'http';
  session(): Promise<Session>;
  workshop: WorkshopPort;
  experts: ExpertPort;
  assistant: AssistantPort;
}
