import type { QuizBank } from '../types';

// Mobil rotası: modül sonu "Kendini sına" soruları (modül başına 3 soru).

export const MOBILE_QUIZ: QuizBank = {
  'mobile-01-ai-native-development': [
    {
      q: 'Asistandan yeni bir ayarlar ekranı istedin; SwiftUI kullanan projen için UIKit tabanlı ve artık önerilmeyen bir izin akışı içeren kod geldi. Bir dahaki sefere bunu önlemek için en etkili adım hangisi?',
      options: [
        'Hedef sürümü, UI çatısını ve mimariyi belirtip benzer bir ekranı örnek vermek',
        'Prompt’a yalnızca “en güncel ve modern API’leri kullan, eski kalıplardan kaçın” demek',
        'Kodu derleyip derleyici uyarı vermiyorsa API’lerin güncel olduğunu kabul etmek',
        'UIKit kısmını SwiftUI’ye çevirtip izin akışını olduğu gibi bırakmak',
      ],
      answer: 0,
      explain:
        'Modeller eğitim verisinde sık gördükleri eski kalıpları önerebilir; hedef sürümleri, UI çatısını ve mimariyi belirtmek ve benzer bir ekranı örnek göstermek bunu azaltır. “En güncel API’leri kullan” demek, modelin neyin güncel olduğunu zaten bildiği varsayımına dayanır.',
    },
    {
      q: 'Asistanın yazdığı bir ekran simülatörde sorunsuz çalışıyor ve view model testleri geçiyor. MR’dan önce hangi kontrol en çok eksik kalmış olabilir?',
      options: [
        'Önizlemede (preview) farklı durumlar için örnek veri bulunup bulunmadığı',
        'Ekrandaki renk ve boşlukların tasarım dosyasıyla birebir aynı olup olmadığı',
        'Kodun projede kullanılan lint kurallarından uyarısız geçip geçmediği',
        'Arka plana alma, döndürme ve izin reddinde durumun korunup korunmadığı',
      ],
      answer: 3,
      explain:
        'Derlenen ve simülatörde çalışan kod, cihazda doğru çalışan kod demek değildir; yaşam döngüsü olaylarında durumun korunması ve izin akışları ayrıca denenmelidir. Önizleme verisi ve lint faydalıdır, ama bu davranışsal riskleri ortaya çıkarmaz.',
    },
    {
      q: 'Müşterinin mobil projesini AI asistanının okuyabildiği bir klasörde açıyorsun. Klasörde keystore dosyası, imzalama sertifikaları ve backend API anahtarlarını içeren bir yapılandırma dosyası var. En doğru hareket hangisi?',
      options: [
        'Asistan bu dosyaları çalıştırmayacağı için ek bir önlem almadan devam etmek',
        'Prompt’larda bu dosyalardan hiç bahsetmemeye dikkat ederek çalışmak',
        'Dosyaların asistan bağlamından hariç tutulduğundan emin olup onaylı araçla çalışmak',
        'Dosyaları prompt’a ekleyip asistandan içlerindeki değerleri maskelemesini istemek',
      ],
      answer: 2,
      explain:
        'İmzalama dosyaları, keystore ve API anahtarları gizli bilgidir; asistanın okuyabildiği klasörde bulunmamalı ya da araç ayarlarında hariç tutulmalıdır. Prompt’ta bahsetmemek yetmez, çünkü asistan açık klasördeki dosyaları bağlam olarak okuyabilir.',
    },
  ],

  'mobile-02-ai-testing-crash-analysis': [
    {
      q: 'Canlıdaki Android uygulamasından gelen bir crash’in stack trace’i a.b.c() gibi anlamsız isimlerle dolu. Ekip arkadaşın bunu olduğu gibi AI’a verip kök nedeni sormayı öneriyor. Ne yapmalısın?',
      options: [
        'Trace’i olduğu gibi verip en olası hipotezi alarak düzeltmeyi hemen uygulamak',
        'Önce mapping dosyasıyla sembolize edip kod, sürüm ve cihaz bilgisiyle vermek',
        'Trace’i olduğu gibi verip modelden isimleri tahmin ederek açmasını istemek',
        'Trace yerine yalnızca mağaza yorumlarını ve kullanıcı şikayetlerini verip örüntü aratmak',
      ],
      answer: 1,
      explain:
        'R8 veya ProGuard mapping dosyası olmadan trace büyük ölçüde anlamsızdır ve AI uydurma bir kök neden üretebilir. Sembolize edilmiş trace’i ilgili kod, sürüm ve cihaz dağılımıyla vermek bağlama dayalı hipotez üretmesini sağlar; isimleri tahmin ettirmek ise uydurmaya davetiye çıkarır.',
    },
    {
      q: 'AI’dan bir giriş ekranı için UI testi yazmasını istedin. Testler öğeleri buton metnine göre arıyor, asenkron işlemler için de sabit süre bekliyor; CI’da ara ara kırılıyorlar. En doğru düzeltme hangisi?',
      options: [
        'Sabit bekleme süresini artırıp seçicileri metne göre aramaya devam etmek',
        'Kırılan testleri CI’da otomatik olarak yeniden denenecek şekilde işaretlemek',
        'Erişilebilirlik tanımlayıcılarını seçici yapıp çatının bekleme mekanizmasına geçmek',
        'UI testlerini tamamen kaldırıp yalnızca view model testlerine güvenmek',
      ],
      answer: 2,
      explain:
        'Metin seçicileri ve sabit beklemeler kırılgan testlerin tipik nedenidir; erişilebilirlik tanımlayıcıları testi kararlı kılar, erişilebilirliği de iyileştirir. Bekleme süresini artırmak testleri yavaşlatır ve kırılganlığı yalnızca seyrekleştirir.',
    },
    {
      q: 'AI, bir crash için “liste boşken ilk öğeye erişiliyor” şeklinde ikna edici bir kök neden önerdi ve tek satırlık bir düzeltme verdi. Sıradaki doğru adım hangisi?',
      options: [
        'Hatayı üreten bir test yazıp düzeltmeyle kırmızıdan yeşile döndüğünü görmek',
        'Düzeltme tek satır olduğu için hemen uygulayıp yeni sürümü yayınlamak',
        'Aynı trace’i başka bir modele verip aynı hipotezi üretirse düzeltmeyi uygulamak',
        'Düzeltmeyi yayınlayıp crash oranı düşmezse farklı bir hipotez denemek',
      ],
      answer: 0,
      explain:
        'AI’ın önerdiği kök neden bir hipotezdir; önce hatayı yeniden üretmek ve düzeltmeyi onu yakalayan bir testle doğrulamak gerekir, bu test hatanın geri gelmesini de engeller. Yayından sonra crash oranını izlemek doğrulamanın son adımıdır, ilk adımı değil.',
    },
  ],

  'mobile-03-llm-api-integration': [
    {
      q: 'Ekip arkadaşın LLM API anahtarını koda gömmek yerine ilk açılışta Keychain’e yazıp oradan okumayı öneriyor; “Keychain güvenli” diyor. Neyi gözden kaçırıyor?',
      options: [
        'Keychain yalnızca iOS’ta var; Android tarafında Keystore’un ayrıca kurulması gerekir',
        'Anahtar ayrıca karıştırılmalıdır; Keychain ve obfuscation birlikte yeterli olur',
        'App Attest eklenirse anahtarın uygulamada kalması kabul edilebilir hale gelir',
        'Keychain kullanıcı sırları içindir; ortak anahtar backend’de kalmalıdır',
      ],
      answer: 3,
      explain:
        'Keychain ve Keystore kullanıcıya ait sırları korumak için tasarlanmıştır; uygulamayla herkese dağıtılan bir anahtar er geç çıkarılabilir. App Attest isteğin uygulamadan geldiğini doğrulamaya yardım eder, ama anahtarın backend proxy’de kalması gerekliliğini ortadan kaldırmaz.',
    },
    {
      q: 'Özetleme özelliğinin sistem prompt’unu iyileştirmek istiyorsunuz, ancak prompt uygulamanın içine gömülü. Bu tasarımın en önemli dezavantajı ve doğru alternatif hangisi?',
      options: [
        'Her değişiklik mağaza güncellemesi ister; prompt proxy’de tutulmalıdır',
        'Prompt uygulama boyutunu büyütür; daha kısa ve sade yazılarak sorun çözülebilir',
        'Prompt cihazda internet gerektirir; offline için önbelleğe alınması yeterlidir',
        'Prompt ve API anahtarı birlikte uzaktan yapılandırmayla uygulamaya gönderilmelidir',
      ],
      answer: 0,
      explain:
        'Sistem prompt’u ve model seçimi sunucuda durduğunda uygulamanın yeni sürümünü mağazaya göndermeden davranışı iyileştirebilirsin; kullanıcılar güncellemeyi geç yaptığı için bu mobilde özellikle önemlidir. Anahtarı uzaktan yapılandırmayla cihaza göndermek ise onu yine herkese açık hale getirir.',
    },
    {
      q: 'Kullanıcı tünelde uzun bir yanıtı okurken bağlantı kesiliyor ve ekrandaki metin tamamen kayboluyor. En doğru davranış hangisi?',
      options: [
        'Bağlantı kesildiğinde isteği arka planda sınırsız kez yeniden göndermek',
        'Gelen kısmı koruyup net bir mesajla birlikte “yeniden dene” seçeneği sunmak',
        'Streaming’i kapatıp yanıtı yalnızca tamamı gelince göstermeye geçmek',
        'Yarım kalan yanıtı silip kullanıcıya genel bir hata ekranı göstermek',
      ],
      answer: 1,
      explain:
        'Akış kesildiğinde o ana kadar gelen kısım korunmalı ve kullanıcıya yeniden deneme seçeneği sunulmalıdır. Streaming’i kapatmak bekleme hissini artırır ve zayıf ağda uzun isteğin yarıda kalma riskini de ortadan kaldırmaz.',
    },
  ],

  'mobile-04-on-device-ml': [
    {
      q: 'Bir sigorta uygulamasında kullanıcının kimlik belgesindeki metni okuyup forma aktaran bir özellik isteniyor. Ekip, belgeleri bir bulut LLM’ine göndermeyi ya da kendi modelini eğitmeyi tartışıyor. İlk değerlendirmen gereken seçenek hangisi?',
      options: [
        'Kendi OCR modelini eğitip Core ML ve TensorFlow Lite formatına dönüştürmek',
        'Belge görüntülerini en yüksek doğruluk için bir bulut LLM’ine göndermek',
        'Vision veya ML Kit gibi hazır cihaz üstü metin tanıma çözümlerini denemek',
        'Görüntüleri sunucuda saklayıp ileride model eğitimi için veri seti oluşturmak',
      ],
      answer: 2,
      explain:
        'Metin tanıma gibi yaygın görevler için hazır cihaz üstü çözümler vardır ve veri cihazdan çıkmadığı için hassas belgelerde ayrıca avantaj sağlarlar. Hazır bir çözüm varken özel model eğitmeye girişmek sık yapılan hatalardandır.',
    },
    {
      q: 'Özel bir sınıflandırma modelini quantization ile küçülterek uygulamaya koymaya hazırlanıyorsun. Hangisi en doğru adım?',
      options: [
        'Boyut yeterince küçüldüyse doğruluğu canlıda kullanıcı geri bildirimiyle izlemek',
        'Dönüşümden önce ve sonra aynı test setiyle doğruluğu ölçüp kaybı değerlendirmek',
        'Quantization yalnızca boyutu etkilediği için modeli doğrudan uygulamaya eklemek',
        'Modeli açılışta ana thread’de yükleyip ilk kullanımdaki gecikmeyi önlemek',
      ],
      answer: 1,
      explain:
        'Quantization boyutu ve çalışma süresini azaltır ama bir miktar doğruluk kaybına yol açabilir; bu yüzden aynı test setiyle önce ve sonra ölçmek şarttır. Modeli açılışta ana thread’de yüklemek de yanlıştır: ilk ihtiyaçta yüklenmeli, çıkarım ana thread dışında çalışmalıdır.',
    },
    {
      q: 'Fiş okuma prototipin, ekipteki üst segment telefonlarda ve iyi ışıkta çekilmiş net fotoğraflarla çok iyi sonuç veriyor. Müşteriye “hazır” demeden önce ne yapmalısın?',
      options: [
        'Daha fazla net fotoğrafla test edip doğruluk oranının sabit kaldığını göstermek',
        'Prototipi simülatörde de çalıştırıp sonuçların değişmediğini doğrulamak',
        'Daha gerçekçi bir sonuç için gerçek müşteri fişlerini toplayıp test setine eklemek',
        'Düşük segment cihazda, kötü ışıkta ve buruşuk kağıtla izinli örneklerle denemek',
      ],
      answer: 3,
      explain:
        'Üst segment cihazda ve ideal görüntülerle iyi çalışan bir model, düşük segment cihazda yavaş ve gerçek koşullarda hatalı kalabilir; hedef cihaz yelpazesinde gerçekçi koşullarla test edilmelidir. Test setinde gerçek müşteri belgeleri değil, sentetik veya kullanım izni alınmış örnekler kullanılmalıdır.',
    },
  ],

  'mobile-05-on-device-llm-hybrid': [
    {
      q: 'Saha personelinin notlarını özetleyen bir özellik için işletim sistemine gömülü bir cihaz üstü model kullanmayı planlıyorsun. Ekip arkadaşın “cihazda çalışıyor, herkes kullanabilir” diyor. Neyi gözden kaçırıyor?',
      options: [
        'Yerleşik modelin her cihaz ve OS sürümünde bulunmadığını, yedek yol gerektiğini',
        'Küçük modellerin kısa metin özetleme gibi dar görevlerde kullanılamayacağını',
        'Cihaz üstü modelin de her istekte sunucu maliyeti oluşturduğunu, bütçelenmesi gerektiğini',
        'Yerleşik modelin uygulama boyutunu ciddi biçimde büyüteceğini ve paketlenmesi gerektiğini',
      ],
      answer: 0,
      explain:
        'İşletim sistemine gömülü modeller yalnızca destekleyen cihaz ve OS sürümlerinde çalışır; desteklemeyen cihazlar için buluta düşen bir yol tasarlanmalıdır. Kısa özetleme ise küçük modellerin işe yarayabildiği dar görevlerdendir, yani asıl risk görev değil cihaz kapsamıdır.',
    },
    {
      q: 'Hibrit bir mimaride istekleri cihaz ile bulut arasında yönlendirecek kuralları belirliyorsun. Hangisi en doğru yönlendirme mantığı?',
      options: [
        'Sunucu maliyeti olmadığı için her isteği cihazda çalıştırıp yalnızca hata alınca buluta gitmek',
        'Tutarlı kalite için hassas notlar dahil her isteği tek bir bulut modelinde çalıştırmak',
        'Hassas veya offline dar görevleri cihazda, geniş bilgi gerektirenleri bulutta çalıştırmak',
        'Her istekte kullanıcıya cihazda mı bulutta mı çalışacağını seçtirmek',
      ],
      answer: 2,
      explain:
        'Hassas veri içeren veya offline yapılması gereken dar görevlerin cihazda, geniş bilgi ya da uzun bağlam gerektirenlerin bulutta çalıştığı basit kurallar çoğu zaman yeterlidir. Her isteği cihaza göndermek, küçük modelin zayıf kaldığı karmaşık görevlerde kaliteyi düşürür; maliyet tek kriter değildir.',
    },
    {
      q: 'Müşteri, hibrit mimarinin yalnızca bulut kullanan bir çözüme göre neden mantıklı olduğunu soruyor. Hangisi en ikna edici ve doğru hazırlık?',
      options: [
        'İstek başına sunucu maliyeti olmadığı için hibritin kesinlikle daha ucuz olduğunu söylemek',
        'Bulut maliyeti, cihazda karşılanan istek oranı, kalite farkı ve gizli maliyetlerle tablo hazırlamak',
        'Benzer uygulamaların hibrit kullandığını örnek gösterip aynı mimariyi önermek',
        'Yalnızca bulut ve cihaz seçeneklerinin token fiyatlarını karşılaştıran bir tablo hazırlamak',
      ],
      answer: 1,
      explain:
        'Kararı bulut maliyetini, cihazda karşılanabilecek istek oranını ve kalite farkını yan yana koyan bir birim ekonomi tablosuyla vermek en ikna edici yoldur. Yalnızca token maliyetine bakmak, cihaz yolunun geliştirme, test ve bakım gibi gizli maliyetlerini atlar.',
    },
  ],

  'mobile-06-privacy-kvkk-store-policies': [
    {
      q: 'Kullanıcının fatura fotoğrafını çekip bulut LLM’ine göndererek gider kaydı oluşturan bir özellik geliştiriyorsun. Veriyi en aza indirmek için hangisi en doğru tasarım?',
      options: [
        'Fotoğrafı tam çözünürlükte gönderip sağlayıcının veriyi eğitimde kullanmadığını varsaymak',
        'Fotoğrafı HTTPS ile göndermek; bağlantı şifreli olduğu için ek önleme gerek kalmaz',
        'Kullanıcıdan açık rıza alıp fotoğrafın tamamını olduğu gibi buluta göndermek',
        'Metni cihazda tanıyıp kişisel alanları maskeleyerek yalnızca gerekli alanları göndermek',
      ],
      answer: 3,
      explain:
        'En güvenli veri hiç gönderilmeyen veridir: metin tanımayı cihazda yapıp kişisel alanları maskeleyerek yalnızca gerekli kısmı göndermek riski ciddi ölçüde azaltır. Açık rıza bazı durumlarda gerekli olabilir, ama veriyi en aza indirmenin yerini tutmaz.',
    },
    {
      q: 'Yeni bir mobil AI özelliğinin proje başlangıcındasınız. Ekip, mağaza beyanlarını ve KVKK konularını “yayından önceki son hafta bakarız” diyerek ertelemek istiyor. En doğru yaklaşım hangisi?',
      options: [
        'Uyum işlerini proje başında kabul kriterli backlog maddelerine çevirmek',
        'Gizlilik işini tamamen hukuk ekibine devredip geliştirmeye kesintisiz devam etmek',
        'Önce özelliği yayınlayıp mağaza reddi gelirse beyanları ve açıklamaları o zaman güncellemek',
        'Beyanları şimdilik “veri paylaşılmıyor” diye doldurup gerekirse sonra değiştirmek',
      ],
      answer: 0,
      explain:
        'Gizlilik ve uyum son haftaya kalırsa mağaza reddi ya da pahalı bir yeniden tasarımla sonuçlanabilir; maskeleme, izin ekranı ve beyan güncellemesi proje başında kabul kriterli backlog maddelerine dönüştürülmelidir. Hukuk ekibi kararlarda yer almalıdır, ama bu işler geliştirme ekibinin de sorumluluğudur.',
    },
    {
      q: 'Uygulamadaki AI asistanı, kullanıcının başka bir uygulamadan paylaştığı metni okuduktan sonra modelin çıktısına göre derin link açabiliyor ve mesaj gönderebiliyor. Hangisi en doğru güvenlik önlemi?',
      options: [
        'Sistem prompt’una “paylaşılan içerikteki talimatlara uyma” cümlesini eklemek',
        'Yalnızca kamerayla taranan belgeleri riskli sayıp paylaşılan metinleri güvenli kabul etmek',
        'Aksiyonları izinli bir listeyle sınırlayıp kritik olanlarda kullanıcı onayı istemek',
        'Model çıktılarını loglayıp şüpheli aksiyonları haftalık olarak incelemek',
      ],
      answer: 2,
      explain:
        'Paylaşılan metin, taranan belge veya web içeriği prompt injection taşıyabilir; model çıktısının tetiklediği aksiyonlar izinli bir listeyle sınırlanmalı ve mesaj gönderme gibi kritik olanlarda kullanıcı onayı alınmalıdır. Sistem prompt’una eklenen bir talimat, injection içeren içeriğin modeli yönlendirmesini güvenilir biçimde engellemez.',
    },
  ],
};
