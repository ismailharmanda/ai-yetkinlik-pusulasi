// Topluluk içeriği: hoş geldin rehberi, LLM çalışma grubu, mentor eşleştirme seçenekleri.

export interface WelcomeStep {
  title: string;
  body: string;
  link?: { label: string; to: string };
}

export const WELCOME_GUIDE: WelcomeStep[] = [
  {
    title: '1. Rotanı oluştur',
    body: 'Rolünü, AI tecrübeni, hedeflerini ve haftalık ayırabileceğin süreyi seç. Pusula sana haftalara bölünmüş bir öğrenme rotası çıkarır.',
    link: { label: 'Rotamı oluştur', to: '#/sihirbaz' },
  },
  {
    title: '2. Ortak Temel ile başla',
    body: 'Her rol aynı dört modülle başlar: LLM temelleri, Prompt Engineering 101, Sorumlu AI ve Günlük işte AI. Sorumlu AI modülü tecrübe seviyesinden bağımsız olarak herkes için zorunludur.',
    link: { label: 'Ortak Temel', to: '#/mufredat/core' },
  },
  {
    title: '3. Takıldığında “Kime sorayım?”',
    body: 'Sorunu kendi cümlelerinle yaz; Pusula konuyu tanır ve o alanda deneyimli kişileri, neden önerdiğini göstererek sıralar. Her modülün altında da o konunun uzmanları listelenir.',
    link: { label: 'Uzman bul', to: '#/uzmanlar' },
  },
  {
    title: '4. Topluluğa katıl',
    body: 'AI Community kanalında soru sor, öğrendiğin prompt şablonlarını paylaş, LLM çalışma grubuna katıl. Öğrenmenin en hızlı yolu başkasına anlatmaktır.',
    link: { label: 'Çalışma grubu', to: '#/topluluk' },
  },
  {
    title: '5. Bir mentorla eşleş',
    body: 'Rol değiştiriyorsan ya da bir konuda derinleşmek istiyorsan mentor eşleştirme formunu doldur. Pusula hedefine uygun mentor adaylarını önerir; talebini dışa aktarıp topluluk ekibine iletebilirsin.',
    link: { label: 'Mentor formu', to: '#/topluluk/mentor' },
  },
];

export const COMMUNITY_RULES: string[] = [
  'Müşteri verisi, kişisel veri ve gizli kod topluluk kanalında paylaşılmaz; örnekleri anonimleştir.',
  'Soru sorarken ne denediğini ve nerede takıldığını yaz; cevaplayanın işi kolaylaşsın.',
  'İşe yarayan prompt’ları şablon olarak paylaş; işe yaramayanları da paylaş, o da öğretir.',
  'AI çıktısını paylaşırken doğrulayıp doğrulamadığını belirt.',
];

export interface StudySession {
  week: number;
  title: string;
  goal: string;
  prep: string;
  moduleIds: string[];
}

/** LLM çalışma grubu: 6 haftalık, haftada 1 saatlik oturum planı. Tarihler topluluk ekibi tarafından duyurulur. */
export const STUDY_GROUP = {
  name: 'LLM Çalışma Grubu',
  format: '6 hafta · haftada 1 saat · karma roller · en fazla 12 kişi',
  description:
    'Farklı rollerden kişilerin birlikte öğrendiği, her hafta bir konuyu kısa bir sunum ve uygulamayla işleyen çalışma grubu. Her oturumda bir katılımcı 10 dakikalık bir “sahadan örnek” paylaşır.',
  sessions: [
    { week: 1, title: 'Açılış: LLM’ler nasıl çalışır?', goal: 'Ortak dil oluşturmak: token, bağlam, halüsinasyon.', prep: 'LLM temelleri modülünü bitir.', moduleIds: ['core-01-llm-temelleri'] },
    { week: 2, title: 'Prompt atölyesi', goal: 'Herkes kendi işinden bir prompt’u gruba getirip birlikte iyileştirir.', prep: 'Prompt Engineering 101 egzersizini yap.', moduleIds: ['core-02-prompt-101'] },
    { week: 3, title: 'Sorumlu AI: gerçek vakalar', goal: 'Müşteri projelerinde karşılaşılan veri gizliliği sorularını tartışmak.', prep: 'Kendi işinin veri haritasını çıkar.', moduleIds: ['core-03-sorumlu-ai'] },
    { week: 4, title: 'Rolüme özel kullanım', goal: 'Rol grupları kendi rotalarından bir modülü diğerlerine anlatır.', prep: 'Rotandaki ilk rol modülünü bitir.', moduleIds: [] },
    { week: 5, title: 'Ürüne AI eklemek: RAG ve agent’lara bakış', goal: 'Teknik olan ve olmayan herkes için AI özelliklerinin nasıl kurulduğunu görmek.', prep: 'Rotandan orta seviye bir modüle göz at.', moduleIds: [] },
    { week: 6, title: 'Kapanış: öğrendiklerimizi paylaşıyoruz', goal: 'Her katılımcı bir şablon, bir kazanım ve bir sonraki adımını paylaşır.', prep: '“Bir haftalık AI günlüğü” egzersizini tamamla.', moduleIds: ['core-04-gunluk-is-akisi'] },
  ] as StudySession[],
};

export const MENTOR_FORMATS = ['Haftalık 30 dk görüşme', 'İki haftada bir 1 saat', 'Yazılı (Teams üzerinden soru-cevap)', 'Birlikte kodlama / eşli çalışma'];
export const MENTOR_DURATIONS = ['1 ay', '2 ay', '3 ay'];
