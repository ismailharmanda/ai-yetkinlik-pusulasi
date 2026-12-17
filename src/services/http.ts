import { TAG_BY_ID } from '../data/tags';
import type { Expert, TagId } from '../data/types';
import { problems, type WorkshopItem } from '../lib/workshopItem';
import type { Services, Session } from './ports';

export class ApiError extends Error {
  constructor(public status: number) {
    super(status === 401 ? 'Giriş yapman gerekiyor.' : status === 403 ? 'Bunun için yetkin yok.' : status === 422 ? 'Sunucu bu içeriği kabul etmedi. Eksik ya da gizli bilgi olabilir.' : status === 429 ? 'Çok hızlı gidiyorsun, bir dakika bekle.' : status === 409 ? 'Bu adla bir öğe zaten var.' : 'Sunucuya ulaşılamadı.');
  }
}

/**
 * Şirketin API'si. Oturum çerezle taşınır; LLM anahtarı dahil hiçbir gizli bilgi tarayıcıya gelmez.
 * Sunucudan gelen öğeler de aynı kurallardan geçer, geçmeyen gösterilmez.
 */
export function httpServices(api: string, fetcher: typeof fetch = (...a) => fetch(...a)): Services {
  const base = api.replace(/\/+$/, '');

  async function call(path: string, body?: unknown, signal: AbortSignal = AbortSignal.timeout(15000), method = body === undefined ? 'GET' : 'POST'): Promise<Response> {
    let res: Response;
    try {
      res = await fetcher(base + path, {
        method,
        credentials: 'include',
        headers: body === undefined ? {} : { 'content-type': 'application/json' },
        body: body === undefined ? undefined : JSON.stringify(body),
        signal,
      });
    } catch (e) {
      if (e instanceof DOMException && e.name === 'AbortError') throw e;
      throw new ApiError(0);
    }
    if (!res.ok) throw new ApiError(res.status);
    return res;
  }
  const json = async <T>(path: string, body?: unknown) => (await call(path, body)).json() as Promise<T>;

  return {
    mode: 'http',
    session: () => json<Session>('/session'),
    workshop: {
      list: async () => (await json<WorkshopItem[]>('/workshop')).filter((i) => problems(i).length === 0),
      submit: (item) => json<WorkshopItem>('/workshop', item),
      remove: async (id) => void (await call(`/workshop/${encodeURIComponent(id)}`, undefined, undefined, 'DELETE')),
      approve: (id) => json<WorkshopItem>(`/workshop/${encodeURIComponent(id)}/approve`, {}),
    },
    experts: {
      list: () => json<Expert[]>('/experts'),
      topics: async (query) => (await json<string[]>('/topics', { query })).filter((t): t is TagId => t in TAG_BY_ID),
    },
    assistant: {
      async ask(prompt, { signal, onText }) {
        const res = await call('/assistant', { prompt }, signal ?? AbortSignal.timeout(120000));
        const reader = res.body!.getReader();
        const decoder = new TextDecoder();
        let text = '';
        for (;;) {
          const { done, value } = await reader.read();
          text += decoder.decode(value, { stream: !done });
          onText(text);
          if (done) return text;
        }
      },
    },
  };
}
