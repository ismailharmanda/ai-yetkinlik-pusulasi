// İçerik modeli. Tüm veri statik ve uygulamanın içine gömülüdür (internetsiz çalışma).
// İleride API'ye taşınırsa aynı tipler sunucu sözleşmesi olarak kullanılabilir.

/** 1 = Başlangıç, 2 = Orta, 3 = İleri */
export type Level = 1 | 2 | 3;

export type RoleId =
  | 'backend'
  | 'frontend'
  | 'mobile'
  | 'qa'
  | 'analyst'
  | 'pm'
  | 'ux'
  | 'devops'
  | 'data';

export type TrackId = 'core' | RoleId;

export type GoalId =
  | 'productivity' // Günlük işimde hızlanmak
  | 'build-ai-features' // Ürüne AI özelliği eklemek
  | 'quality' // Kaliteyi ve testi güçlendirmek
  | 'lead-ai-projects' // AI projesi yönetmek / müşteriye danışmanlık
  | 'responsible-ai'; // Güvenli ve sorumlu kullanım

/** tags.ts içindeki bir etiket kimliği. */
export type TagId = string;

export interface Tag {
  id: TagId;
  label: string;
  /** Türkçe + İngilizce eş anlamlılar. Uzman bulucu bunlarla eşleştirir. */
  synonyms: string[];
}

export interface Role {
  id: RoleId;
  title: string;
  short: string;
  description: string;
  /** Bu rolde AI'ın en çok fark yarattığı alanlar */
  focus: string[];
}

export interface Goal {
  id: GoalId;
  label: string;
  description: string;
}

export type ResourceType = 'okuma' | 'video' | 'kurs' | 'araç' | 'iç-kaynak';

export interface Resource {
  title: string;
  type: ResourceType;
  /** Dış bağlantılar internet gerektirir; uygulama bunu kullanıcıya belirtir. */
  url?: string;
  note?: string;
}

export interface LessonSection {
  heading: string;
  /** 2–5 cümlelik gerçek ders içeriği (madde değil, düz metin). */
  body: string;
}

export interface Exercise {
  title: string;
  steps: string[];
  /** Egzersiz bitince elinde ne olacak */
  outcome: string;
}

export interface PromptExample {
  title: string;
  prompt: string;
  tip?: string;
}

export interface Module {
  /** Benzersiz, kebab-case: `<track>-<2 haneli sıra>-<kısa-ad>` ör. `qa-02-test-verisi` */
  id: string;
  track: TrackId;
  level: Level;
  title: string;
  /** 1–2 cümle */
  summary: string;
  durationMin: number;
  goals: GoalId[];
  tags: TagId[];
  /** "Bu modülün sonunda…" 3–4 madde */
  outcomes: string[];
  /** 3–5 bölüm */
  lesson: LessonSection[];
  exercise: Exercise;
  /** 1–2 örnek prompt */
  prompts: PromptExample[];
  /** 2–3 sık yapılan hata */
  pitfalls: string[];
  /** 1–3 kaynak */
  resources: Resource[];
}

export interface ExpertSkill {
  tag: TagId;
  /** 1 = bilgili, 2 = deneyimli, 3 = uzman */
  level: 1 | 2 | 3;
}

export interface Expert {
  id: string;
  name: string;
  title: string;
  unit: string;
  location: string;
  /** Hangi rollerdeki kişilere yardımcı olmayı seviyor */
  roles: RoleId[];
  skills: ExpertSkill[];
  /** "Bana şunları sorabilirsin" */
  askMe: string[];
  bio: string;
  languages: string[];
  availability: string;
  channel: string;
  mentoring: boolean;
  /** MVP kapsamında tüm uzmanlar sentetiktir; gerçek çalışan dizini kapsam dışı. */
  synthetic: true;
}

// ---- Kendini sına (modül sonu mini test) ----

export interface QuizQuestion {
  /** Senaryo/uygulama odaklı soru */
  q: string;
  /** 3–4 seçenek; "hepsi / hiçbiri" yok */
  options: string[];
  /** Doğru seçeneğin sırası (0'dan başlar) */
  answer: number;
  /** Doğru cevabın neden doğru olduğu (ve en güçlü çeldiricinin neden yanlış olduğu), 1–3 cümle */
  explain: string;
}

/** modül id → tam 3 soru */
export type QuizBank = Record<string, QuizQuestion[]>;

// ---- Sözlük ----

export type GlossaryCategory = 'temel' | 'gelistirme' | 'kalite' | 'is';

export interface GlossaryTerm {
  /** kebab-case, a-z0-9- */
  id: string;
  term: string;
  category: GlossaryCategory;
  /** Modül metninde terimi bulmak için kök biçimler (küçük harf, önek olarak eşleşir) */
  aliases: string[];
  /** ≤ 140 karakter, tek cümle */
  short: string;
  /** 2–4 cümle, danışmanlık bağlamından örnekle */
  long: string;
  /** tags.ts kimlikleri (1–3) — "Kime sorayım?" bağlantısı */
  tags: TagId[];
  /** İlgili modül id'leri (1–4) */
  moduleIds: string[];
}
