import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Expert, RoleId } from '../src/data/types';
import type { WorkshopItem } from '../src/lib/workshopItem';

// Sunucunun takılıp çıkarılan parçaları. Ürüne geçerken yalnızca bunların içi değişir,
// uç noktalar (app.ts) ve arayüz aynı kalır.

export interface User {
  id: string;
  name: string;
  role?: RoleId;
  canApprove?: boolean;
}

/** Kim bu? Ürün: şirket hesabı (ör. Entra ID). */
export interface Auth {
  user(req: IncomingMessage): Promise<User | null>;
  signInUrl: string;
  /** Yalnızca geliştirme: sahte giriş sayfası */
  route?(url: URL, res: ServerResponse): boolean;
}

/** owner: ekleyen kişinin kimliği. Tarayıcıya gönderilmez. */
export type Stored = WorkshopItem & { owner?: string };

/** Nerede duruyor? Ürün: veritabanı. */
export interface Store {
  list(): Promise<Stored[]>;
  put(item: Stored): Promise<void>;
  remove(id: string): Promise<void>;
}

/** Hangi model? Ürün: şirketin onaylı AI geçidi. Anahtar yalnızca burada durur. */
export interface Llm {
  ask(prompt: string, signal: AbortSignal): AsyncIterable<string>;
}

export interface Parts {
  auth: Auth;
  store: Store;
  /** null: LLM kapalı, arayüzde ilgili düğmeler görünmez */
  llm: Llm | null;
  experts(): Promise<Expert[]>;
}
