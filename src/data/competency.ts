import type { Module } from './types';

// Yetkinlik Pusulası: altı eksenli AI yetkinlik modeli.
// Her modül tek bir eksene katkı verir (bkz. axisOfModule). Değerlendirme soruları
// rolden bağımsız, senaryo temellidir; kişi kendini "ne sıklıkla" değil "ne yapardı" diye değerlendirir.

export type AxisId = 'temel' | 'prompt' | 'sorumlu' | 'verimlilik' | 'uygulama' | 'urun';

export interface Axis {
  id: AxisId;
  label: string;
  short: string;
  description: string;
}

export const AXES: Axis[] = [
  { id: 'temel', label: 'AI temelleri', short: 'Temel', description: 'LLM’lerin nasıl çalıştığını, sınırlarını ve halüsinasyon riskini bilmek.' },
  { id: 'prompt', label: 'Prompt yazma', short: 'Prompt', description: 'İsteği yapılandırmak, örnek vermek, iterasyonla sonucu iyileştirmek.' },
  { id: 'sorumlu', label: 'Sorumlu kullanım', short: 'Sorumlu', description: 'Veri gizliliği, onaylı araçlar, doğrulama ve güvenlik farkındalığı.' },
  { id: 'verimlilik', label: 'Günlük verimlilik', short: 'Verimlilik', description: 'Rolündeki tekrarlayan işleri AI ile hızlandırmak.' },
  { id: 'uygulama', label: 'Rolde derin uygulama', short: 'Uygulama', description: 'Rolünün asıl işinde AI’ı kalite kaybı olmadan kullanmak.' },
  { id: 'urun', label: 'AI ürün ve proje', short: 'Ürün', description: 'AI tabanlı özellik ya da proje tasarlamak, ölçmek ve yönetmek.' },
];

export const AXIS_BY_ID = Object.fromEntries(AXES.map((a) => [a.id, a])) as Record<AxisId, Axis>;

const CORE_AXIS: Record<string, AxisId> = {
  'core-01-llm-temelleri': 'temel',
  'core-02-prompt-101': 'prompt',
  'core-03-sorumlu-ai': 'sorumlu',
  'core-04-gunluk-is-akisi': 'verimlilik',
};

export function axisOfModule(m: Module): AxisId {
  if (m.track === 'core') return CORE_AXIS[m.id] ?? 'temel';
  return m.level === 1 ? 'verimlilik' : m.level === 2 ? 'uygulama' : 'urun';
}

export interface AssessmentQuestion {
  id: string;
  axis: AxisId;
  question: string;
  /** Puan sırası: 0 (henüz değil) → 3 (yetkin) */
  options: [string, string, string, string];
}

export const ASSESSMENT: AssessmentQuestion[] = [
  {
    id: 'temel-1',
    axis: 'temel',
    question: 'Bir AI aracı, sorduğun bir kütüphane fonksiyonu için çok emin bir dille cevap verdi. Ne yaparsın?',
    options: [
      'Emin konuştuğu için doğrudan kullanırım.',
      'Genelde doğru çıkıyor, çalışmazsa bakarım.',
      'Kodu denerim; çalışıyorsa yeterli sayarım.',
      'Resmi dokümandan fonksiyonun var olduğunu ve imzasını kontrol ederim; modelin uydurabileceğini bilirim.',
    ],
  },
  {
    id: 'temel-2',
    axis: 'temel',
    question: 'Uzun bir sohbetin sonunda model, başta verdiğin kuralları uygulamamaya başladı. Bunu nasıl açıklarsın?',
    options: [
      'Bir fikrim yok; araç bozulmuş olabilir.',
      'Model yoruldu ya da tembelleşti.',
      'Belki sohbet çok uzadı, emin değilim.',
      'Bağlam penceresi doldukça eski talimatların etkisi azalır; özetleyip yeni sohbette baştan veririm.',
    ],
  },
  {
    id: 'prompt-1',
    axis: 'prompt',
    question: 'Müşteriye gönderilecek bir durum e-postası için AI’dan taslak istiyorsun. Prompt’un neye benzer?',
    options: [
      '“Müşteriye e-posta yaz.”',
      '“Proje gecikmesiyle ilgili kibar bir e-posta yaz.”',
      'Durumu ve tonu anlatırım, uzunluk sınırı veririm.',
      'Rol, bağlam, tek net görev ve format veririm; eksik bilgi varsa önce bana soru sormasını isterim.',
    ],
  },
  {
    id: 'prompt-2',
    axis: 'prompt',
    question: 'İlk cevap beklediğin gibi değil. Sonraki adımın ne olur?',
    options: [
      'Aracın bu işte iyi olmadığına karar veririm.',
      'Aynı soruyu tekrar sorarım, belki farklı çıkar.',
      'Soruyu biraz farklı kelimelerle yeniden yazarım.',
      'Neyin eksik olduğunu hedefli söylerim, gerekirse örnek veririm; işe yarayanı şablon olarak saklarım.',
    ],
  },
  {
    id: 'sorumlu-1',
    axis: 'sorumlu',
    question: 'Canlı ortamdaki bir hatanın logunu AI’a yapıştırıp analiz ettirmek istiyorsun. Önce ne yaparsın?',
    options: [
      'Hemen yapıştırırım, zaman kritik.',
      'Sadece ilgili satırları yapıştırırım.',
      'Müşteri adını silerim, gerisini olduğu gibi veririm.',
      'Logda kişisel veri, token ya da gizli bilgi var mı bakar, maskelerim ve yalnızca onaylı aracı kullanırım.',
    ],
  },
  {
    id: 'sorumlu-2',
    axis: 'sorumlu',
    question: 'Yeni bir müşteri projesine başladın. AI kullanımı konusunda ne yaparsın?',
    options: [
      'Kendi kullandığım araçları kullanmaya devam ederim.',
      'Ekipte kimse bir şey demediyse sorun yoktur.',
      'Şirket politikasını bilirim, müşteriye özel bir kural olacağını düşünmem.',
      'Müşterinin AI kurallarını proje yöneticisine sorar, ekipte açıkça konuşulmasını sağlarım.',
    ],
  },
  {
    id: 'verimlilik-1',
    axis: 'verimlilik',
    question: 'Haftada birkaç kez tekrarladığın, yaklaşık 30 dakikalık bir işin var (rapor, test senaryosu, özet…). Bugün nasıl yapıyorsun?',
    options: [
      'Elle yapıyorum, AI ile denemedim.',
      'Bir kez denedim, sonuç kötüydü, bıraktım.',
      'Bazen AI’dan taslak alıp düzeltiyorum.',
      'Bunun için kayıtlı bir prompt şablonum var; çıktıyı kontrol edip dakikalar içinde bitiriyorum.',
    ],
  },
  {
    id: 'verimlilik-2',
    axis: 'verimlilik',
    question: 'Bir saatlik toplantının transkripti elinde. Ondan ne çıkarabilirsin?',
    options: [
      'Transkripti okumam, notlarıma bakarım.',
      'AI’dan genel bir özet isterim.',
      'Özet ve aksiyon listesi isterim.',
      'Kararları, açık soruları ve aksiyonları kaynağa bağlatarak ayrı listeler halinde çıkarır, göndermeden önce kontrol ederim.',
    ],
  },
  {
    id: 'uygulama-1',
    axis: 'uygulama',
    question: 'Rolünün asıl işinde (kod, test, analiz, tasarım, altyapı…) AI çıktısını nasıl kullanıyorsun?',
    options: [
      'Asıl işimde kullanmıyorum.',
      'Arada bir kopyalayıp kullanıyorum.',
      'Düzenli kullanıyorum, gözden geçirip düzeltiyorum.',
      'Düzenli kullanıyorum ve kalite için açık bir kontrol adımım var (review, test, kaynak kontrolü).',
    ],
  },
  {
    id: 'uygulama-2',
    axis: 'uygulama',
    question: 'Bir ekip arkadaşın, AI ile ürettiği büyük bir çıktıyı (kod, doküman, test seti) inceleme için sana gönderdi. Ne yaparsın?',
    options: [
      'AI yazdıysa doğrudur, onaylarım.',
      'Göz gezdirip onaylarım.',
      'Normal bir çıktı gibi incelerim.',
      'Normal incelemeye ek olarak AI’ın tipik hatalarını (uydurma API, eksik kenar durum, tutarsızlık) özellikle ararım.',
    ],
  },
  {
    id: 'urun-1',
    axis: 'urun',
    question: 'Müşteri “ürünümüze bir AI asistanı ekleyelim” dedi. İlk sorun ne olur?',
    options: [
      'Hangi modeli kullanacağımızı sorarım.',
      'Ne kadar sürede bitmesi gerektiğini sorarım.',
      'Hangi verilerle çalışacağını sorarım.',
      'Hangi kullanıcı problemini çözeceğini ve başarıyı nasıl ölçeceğimizi sorarım; sonra veri, risk ve maliyete geçerim.',
    ],
  },
  {
    id: 'urun-2',
    axis: 'urun',
    question: 'Bir AI özelliğinin “yeterince iyi” olduğuna nasıl karar verirsin?',
    options: [
      'Bu kararı vermek benim işim değil.',
      'Birkaç örnekte denerim, iyi görünüyorsa tamamdır.',
      'Kullanıcılardan geri bildirim toplarız.',
      'Önceden tanımlı bir değerlendirme seti (eval) ve kabul kriterleriyle ölçer, her değişiklikte tekrar çalıştırırız.',
    ],
  },
];

/** Cevaplardan eksen başına 0–3 puan */
export function scoreAssessment(answers: Record<string, number>): Record<AxisId, number> | null {
  const result = {} as Record<AxisId, number>;
  for (const a of AXES) {
    const qs = ASSESSMENT.filter((q) => q.axis === a.id);
    const vals = qs.map((q) => answers[q.id]).filter((v): v is number => typeof v === 'number');
    if (vals.length !== qs.length) return null;
    result[a.id] = vals.reduce((s, v) => s + v, 0) / vals.length;
  }
  return result;
}

/** Değerlendirmede bu puan ve üstü "biliyor" sayılır; rotada o eksenin başlangıç modülleri opsiyonele düşer. */
export const KNOWN_THRESHOLD = 2.5;
