import type { Goal, Level, Role } from './types';

export const ROLES: Role[] = [
  {
    id: 'backend',
    title: 'Backend Geliştirici',
    short: 'Backend',
    description: 'Java, .NET veya Node ile servis, API ve veri katmanı geliştirenler.',
    focus: ['AI ile kod yazma ve inceleme', 'Ürüne LLM entegre etme', 'RAG ve agent mimarileri'],
  },
  {
    id: 'frontend',
    title: 'Frontend Geliştirici',
    short: 'Frontend',
    description: 'React, Angular veya Vue ile web arayüzü geliştirenler.',
    focus: ['Tasarımdan koda hızlanma', 'Sohbet ve AI arayüzleri', 'Erişilebilirlik ve kalite'],
  },
  {
    id: 'mobile',
    title: 'Mobil Geliştirici',
    short: 'Mobil',
    description: 'iOS, Android veya cross-platform (Flutter, React Native) uygulama geliştirenler.',
    focus: ['AI asistanla native geliştirme', 'Cihaz üstü modeller', 'Mobilde LLM ve gizlilik'],
  },
  {
    id: 'qa',
    title: 'QA / Test Mühendisi',
    short: 'QA',
    description: 'Manuel ve otomasyon testi yapanlar, kalite süreçlerini yönetenler.',
    focus: ['Test senaryosu ve veri üretimi', 'Otomasyon kodu yazdırma', 'LLM tabanlı sistemleri test etme'],
  },
  {
    id: 'analyst',
    title: 'İş Analisti',
    short: 'Analist',
    description: 'Müşteriyle gereksinim toplayan, süreç ve çözüm tasarlayanlar.',
    focus: ['Gereksinim ve user story üretimi', 'Toplantı/doküman analizi', 'AI fırsatlarını keşfetme'],
  },
  {
    id: 'pm',
    title: 'Proje Yöneticisi / Scrum Master',
    short: 'PM / SM',
    description: 'Proje, ekip ve paydaş yönetimi yapanlar.',
    focus: ['Raporlama ve iletişim', 'Risk ve planlama desteği', 'AI projelerini yönetmek'],
  },
  {
    id: 'ux',
    title: 'UX / UI Tasarımcı',
    short: 'UX / UI',
    description: 'Kullanıcı araştırması, arayüz ve deneyim tasarımı yapanlar.',
    focus: ['Araştırma sentezi', 'Hızlı prototipleme', 'AI ürünleri için deneyim tasarımı'],
  },
  {
    id: 'devops',
    title: 'DevOps / Cloud Mühendisi',
    short: 'DevOps',
    description: 'Altyapı, CI/CD, bulut ve canlı ortam operasyonu yürütenler.',
    focus: ['IaC ve pipeline üretimi', 'Log ve olay analizi', 'LLM servislerini canlıda işletmek'],
  },
  {
    id: 'data',
    title: 'Veri & Analitik',
    short: 'Veri',
    description: 'Veri analizi, raporlama, veri mühendisliği ve ML ile çalışanlar.',
    focus: ['SQL ve analiz hızlandırma', 'Embedding ve RAG verisi', 'Model değerlendirme'],
  },
];

export const ROLE_BY_ID = Object.fromEntries(ROLES.map((r) => [r.id, r])) as Record<Role['id'], Role>;

export const GOALS: Goal[] = [
  { id: 'productivity', label: 'Günlük işimde hızlanmak', description: 'Tekrarlayan işleri AI’a devredip zamana kazanmak.' },
  { id: 'build-ai-features', label: 'Ürüne AI özelliği eklemek', description: 'Müşteri projelerinde LLM tabanlı özellik geliştirmek.' },
  { id: 'quality', label: 'Kaliteyi ve testi güçlendirmek', description: 'Daha iyi test, inceleme ve doğrulama.' },
  { id: 'lead-ai-projects', label: 'AI projesi yönetmek / danışmanlık', description: 'AI fırsatlarını bulmak, projeyi planlamak ve yönetmek.' },
  { id: 'responsible-ai', label: 'Güvenli ve sorumlu kullanmak', description: 'Veri gizliliği, güvenlik ve şirket politikalarına uyum.' },
];

export const GOAL_BY_ID = Object.fromEntries(GOALS.map((g) => [g.id, g])) as Record<Goal['id'], Goal>;

export const LEVEL_LABEL: Record<Level, string> = {
  1: 'Başlangıç',
  2: 'Orta',
  3: 'İleri',
};

/** Sihirbazdaki "AI ile ne kadar tecrübelisin?" sorusunun seçenekleri */
export const EXPERIENCE_OPTIONS: { value: Level; label: string; description: string }[] = [
  { value: 1, label: 'Yeni başlıyorum', description: 'AI araçlarını hiç ya da çok az kullandım.' },
  { value: 2, label: 'Ara sıra kullanıyorum', description: 'ChatGPT/Copilot gibi araçları denedim, düzenli değil.' },
  { value: 3, label: 'Düzenli kullanıyorum', description: 'Her gün kullanıyorum, derinleşmek istiyorum.' },
];

export const WEEKLY_HOURS_OPTIONS = [
  { value: 2, label: 'Haftada 1–2 saat' },
  { value: 4, label: 'Haftada 3–5 saat' },
  { value: 8, label: 'Haftada 5+ saat' },
];
