import { EXPERTS } from '../data/experts';
import { FILES } from '../lib/workshop';
import type { Services, Session } from './ports';

export const GUEST: Session = { user: null, assistant: false };

/** Sunucusuz sürüm: her şey uygulamanın içinde, ağa çıkılmaz. */
export const localServices: Services = {
  mode: 'local',
  session: async () => GUEST,
  workshop: { list: async () => FILES },
  experts: { list: async () => EXPERTS },
  assistant: {
    ask: () => Promise.reject(new Error('LLM bağlı değil')),
  },
};
