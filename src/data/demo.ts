import type { GoalId, Level, RoleId } from './types';

// Demo senaryoları. Başarı kriteri: "demoda 3 rol için rota + doğru uzman önerisi".
// tests/demo.test.ts her personanın sorusunun beklenen uzmanı ilk sırada getirdiğini doğrular.

export interface DemoPersona {
  id: string;
  name: string;
  story: string;
  role: RoleId;
  experience: Level;
  goals: GoalId[];
  weeklyHours: number;
  question: string;
  expectedExpertId: string;
}

export const DEMO_PERSONAS: DemoPersona[] = [
  {
    id: 'elif',
    name: 'Elif',
    story: 'İki ay önce Frontend Geliştirici olarak katıldı. AI araçlarını neredeyse hiç kullanmadı; projesinde bir sohbet asistanı arayüzü yapılacak.',
    role: 'frontend',
    experience: 1,
    goals: ['productivity', 'build-ai-features'],
    weeklyHours: 4,
    question: 'React’te streaming sohbet arayüzünü nasıl yaparım?',
    expectedExpertId: 'deniz-aksoy',
  },
  {
    id: 'burak',
    name: 'Burak',
    story: 'Beş yıldır manuel test yapıyor, şimdi test otomasyonuna geçiyor. ChatGPT’yi ara sıra kullanmış.',
    role: 'qa',
    experience: 2,
    goals: ['quality', 'productivity'],
    weeklyHours: 4,
    question: 'Playwright testlerini AI ile nasıl yazdırırım?',
    expectedExpertId: 'selin-kaya',
  },
  {
    id: 'zeynep',
    name: 'Zeynep',
    story: 'Kamu projesinde İş Analisti. Haftada çok sayıda müşteri toplantısı yapıyor ve analiz dokümanlarına yetişemiyor.',
    role: 'analyst',
    experience: 1,
    goals: ['productivity', 'lead-ai-projects'],
    weeklyHours: 2,
    question: 'Müşteri toplantısının transkriptinden user story ve kabul kriteri çıkarmak istiyorum',
    expectedExpertId: 'mert-yildiz',
  },
];
