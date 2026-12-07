import type { QuizBank } from '../types';

// Frontend rotası: modül sonu "Kendini sına" soruları (modül başına 3 soru).

export const FRONTEND_QUIZ: QuizBank = {
  'frontend-01-ai-component-development': [
    {
      q: 'Yeni bir müşteri paneli ekranını AI ile hızlıca kodlamak istiyorsun. Ekip arkadaşın “tasarımı ver, tüm sayfayı tek seferde yazdır” diyor. Hangisi en doğru yaklaşım?',
      options: [
        'Tüm sayfayı tek prompt’la üretip sonra elle küçük bileşenlere ayırmak',
        'Sayfayı ekran görüntüsünden ürettirip piksel mükemmelliğine ulaşana dek düzeltmek',
        'Önce ekranı bileşen ağacına bölüp parçaları ayrı ayrı tarif ederek yazdırmak',
        'Bileşen ayrımını tamamen AI’a bırakıp önerdiği yapıyı olduğu gibi uygulamak',
      ],
      answer: 2,
      explain:
        'Tek prompt’la tüm ekranı istemek yeniden kullanılamayan dev bir bileşen üretir; önce bileşen ağacını çıkarmak daha küçük, daha doğru ve review’ı kolay bileşenler sağlar. Ayrımı AI ile birlikte yapabilirsin, ama projenin mimarisini bilen sen olduğun için son karar sende olmalıdır.',
    },
    {
      q: 'AI’a bir “müşteri listesi” bileşeni yazdırdın; veri geldiğinde kusursuz görünüyor. Storybook’ta incelerken öncelikle neyi kontrol etmelisin?',
      options: [
        'Yükleniyor, boş, hata, devre dışı ve uzun içerik durumlarının nasıl göründüğünü',
        'Ekranın tasarım görseliyle piksel piksel birebir aynı olup olmadığını',
        'Kodun en az satırla, tek dosyada ve tek bileşen olarak yazılıp yazılmadığını',
        'Bileşenin ekipte yaygınlaşan en güncel state yönetimi kütüphanesiyle yazılıp yazılmadığını',
      ],
      answer: 0,
      explain:
        'Durumlar bileşen isteklerinde en çok unutulan kısımdır ve yalnızca verinin geldiği mutlu yolu görmek tipik bir hatadır. Hedef piksel mükemmelliği değil; tasarım sistemine uyum ve tüm durumların kapsanmasıdır.',
    },
    {
      q: 'Tasarım dosyasından üretilen kodda sabit piksel değerleri, tasarım sisteminde olmayan renkler ve gereksiz sarmalayıcı div’ler var. Bir sonraki üretimde bunu azaltmak için ne yapmalısın?',
      options: [
        'Kodu olduğu gibi alıp CSS’i sprint sonunda toplu olarak temizlemek',
        'Prompt’ta tasarım token’larını ve kullanılacak hazır bileşenleri açıkça belirtmek',
        'Daha yüksek çözünürlüklü bir görsel verip aracın renkleri doğru okumasını sağlamak',
        'Üretilen yeni renkleri tasarım sistemine token olarak ekleyip tutarlılık sağlamak',
      ],
      answer: 1,
      explain:
        'Prompt’ta tasarım token’larını ve Button, Card gibi hazır bileşenleri açıkça belirtmek, kodun baştan tasarım sistemine uymasını sağlar. Daha net bir görsel renkleri doğru okutabilir, ama tasarım sistemi dışı değer ve gereksiz div sorununu çözmez.',
    },
  ],

  'frontend-02-ai-accessibility-quality': [
    {
      q: 'Bir kamu projesinde başvuru formu AI incelemesinden ve axe taramasından hatasız geçti. Proje yöneticisi “erişilebilirlik tamam” demek istiyor. Neyi gözden kaçırıyor?',
      options: [
        'Taramanın yalnızca masaüstünde yapıldığını; mobil görünümde de koşulması gerektiğini',
        'AI’ın raporda verdiği WCAG kriter numaralarının bazen hatalı olabileceğini',
        'Lint kuralları CI hattına eklenmeden tarama sonucunun geçerli sayılamayacağını',
        'Odak sırası ve ekran okuyucu deneyiminin ancak denenerek anlaşılabileceğini',
      ],
      answer: 3,
      explain:
        'Ne AI ne de otomatik tarama tüm sorunları bulur; akışın mantığı, odak sırası ve ekran okuyucunun neyi nasıl okuduğu ancak klavye ve ekran okuyucuyla denenerek anlaşılır. Kriter numarasının hatalı olabilmesi doğru bir uyarıdır, ama asıl eksik manuel kontroldür.',
    },
    {
      q: 'AI, div ile yapılmış tıklanabilir bir öğeyi düzeltmek için role="button", tabindex ve birkaç aria-* niteliği eklemeyi öneriyor. En doğru tepki hangisi?',
      options: [
        'Öneriyi uygulamak; ARIA niteliği eklemek erişilebilirliği her durumda artırır',
        'Div yerine yerleşik button öğesini kullanmak ve gereksiz ARIA eklememek',
        'Öğeyi div olarak bırakıp yalnızca açıklayıcı bir aria-label eklemek',
        'Nitelikleri ekleyip ekran okuyucu kontrolünü bir sonraki sprinte bırakmak',
      ],
      answer: 1,
      explain:
        'Temel kural, yerleşik bir HTML öğesi işi görüyorsa ARIA’ya başvurmamaktır; button öğesi klavye ve ekran okuyucu desteğini zaten getirir. Yanlış kullanılan ARIA, hiç kullanılmamasından daha kötü sonuç verebilir.',
    },
    {
      q: 'Zamanla çok büyümüş, karışık state içeren bir form bileşenini AI ile sadeleştirmek istiyorsun; bileşenin hiç testi yok. Hangisi en doğru başlangıç?',
      options: [
        'Önce davranışı koruyan birkaç temel test yazdırıp sonra küçük adımlarla bölmek',
        'AI’dan bileşeni tek seferde hook’lara ve alt bileşenlere bölmesini istemek',
        'Bileşeni sıfırdan yeniden yazdırıp eskisiyle ekranda yan yana karşılaştırmak',
        'Tipleri sıkılaştırıp derleyici hata vermiyorsa refaktörü tamamlanmış saymak',
      ],
      answer: 0,
      explain:
        'Davranışı korumak için refaktörden önce test olmalıdır; yoksa birkaç temel test yazdırıp küçük adımlarla ilerlemek ve her adımda testleri çalıştırmak gerekir. Testsiz, tek seferlik büyük bir refaktör sık yapılan hatalardandır ve neyin bozulduğunu görmeni engeller.',
    },
  ],

  'frontend-03-streaming-chat-ui': [
    {
      q: 'Sohbet arayüzünde fetch ile akışı okuyorsun. Türkçe yanıtlarda arada bir bozuk karakterler ve yarım kalmış olaylar görünüyor. En olası neden ve çözüm hangisi?',
      options: [
        'Parçalar karakter ya da olay ortasından bölünüyor; akış modlu decoder ve tampon kullanmak',
        'Sunucu yanlış karakter kodlaması kullanıyor; yanıtın tamamını bekleyip öyle göstermek',
        'Olaylar fetch ile kayboluyor; isteği EventSource kullanarak GET isteğine çevirmek',
        'Render çok sık yapılıyor; güncellemeleri kısa aralıklarla toplamak sorunu çözer',
      ],
      answer: 0,
      explain:
        'Ağdan gelen bir parça çok baytlı bir karakterin veya bir olayın ortasında bölünmüş olabilir; decoder akış moduyla kullanılmalı, veri tamponda biriktirilmeli ve yalnızca tamamlanmış olaylar işlenmelidir. Güncellemeleri toplamak performansı iyileştirir ama bölünmüş parça sorununu çözmez.',
    },
    {
      q: 'Sohbet arayüzüne bir “durdur” düğmesi ekledin; tıklanınca metin ekranda duruyor. Ancak maliyet raporlarında iptal edilen yanıtların da sonuna kadar üretildiği görülüyor. Eksik olan ne?',
      options: [
        'Düğmeye basıldığında o ana kadar gelen kısmi yanıtı da ekrandan tamamen silmek',
        'Durdurulan yanıtları önbelleğe alıp tekrar istenirse oradan göstermek',
        'İsteği AbortController ile kesip backend’de sağlayıcı isteğini de bitirmek',
        'Düğmeden sonra yeni mesaj gönderimini birkaç saniyeliğine engellemek',
      ],
      answer: 2,
      explain:
        'İptal yalnızca arayüzde uygulanırsa backend ve sağlayıcı isteği açık kalır ve kimsenin okumadığı token’lar için ödeme yapılır. İstek AbortController ile kesilmeli, backend de bağlantı kapandığında sağlayıcı isteğini sonlandırmalıdır.',
    },
    {
      q: 'Sohbet bileşeninin testlerini yazıyorsun. Ekip arkadaşın “gerçek modele bağlanalım, en gerçekçi test o olur” diyor. En doğru yaklaşım hangisi?',
      options: [
        'Gerçek modele bağlanıp maliyeti azaltmak için testleri yalnızca gece koşturmak',
        'Akış kısmını atlayıp yalnızca tamamlanmış mesajın render’ını test etmek',
        'Gerçek yanıtları bir kez kaydedip testlerde bu kaydı tek parça halinde döndürmek',
        'Sabit metni gecikmeli, bölünmüş parçalarla gönderen sahte bir akışla test etmek',
      ],
      answer: 3,
      explain:
        'Sahte akış testleri hızlı, ücretsiz ve tekrarlanabilir kılar; bölünmüş parça, hata ve iptal senaryolarını bilerek üretebilirsin. Kaydı tek parça döndürmek tekrarlanabilirlik sağlar, ama akışın parça parça gelmesinden kaynaklanan hataları hiç sınamaz.',
    },
  ],

  'frontend-04-ai-ux-patterns': [
    {
      q: 'Sigorta tazminat başvurularını değerlendiren bir AI özelliği tasarlıyorsunuz. Ürün sahibi, hız kazandırmak için AI’ın kararını doğrudan “onaylandı / reddedildi” olarak göstermek istiyor. Hangisi en doğru yaklaşım?',
      options: [
        'AI kararını göstermek, yanına da modelin güven yüzdesini şeffaflık için eklemek',
        'AI’ın dayanaklarıyla birlikte öneri sunması, kararı yetkili bir kişinin vermesi',
        'AI kararını uygulamak, itiraz eden kullanıcılar için manuel inceleme açmak',
        'AI kararını göstermek ve ilk kullanımda yanılabileceğini bir kez belirtmek',
      ],
      answer: 1,
      explain:
        'Kredi, tazminat veya sağlık gibi yüksek etkili kararlarda AI yalnızca öneri sunmalı, kararı yetkili bir insan vermelidir. Güven yüzdesi eklemek çözüm değildir, çünkü bu sayılar çoğu zaman gerçek doğruluk olasılığını yansıtmaz.',
    },
    {
      q: 'Belge okuyan bir form doldurma özelliğinde model, her alan için bir güven puanı döndürüyor. Tasarımcı bu puanları her alanın yanında yüzde olarak göstermeyi öneriyor. En iyi alternatif hangisi?',
      options: [
        'Yüzdeleri göstermek ve yalnızca yüksek puanlı alanları yeşil renkle vurgulamak',
        'Puanları tamamen yok sayıp tüm alanları kullanıcıya aynı şekilde sunmak',
        'Puanları gizleyip düşük puanlı alanları kullanıcıya bildirmeden boş bırakmak',
        'Düşük güvenli alanlarda “Bu alan okunamadı, lütfen kontrol et” gibi uyarı göstermek',
      ],
      answer: 3,
      explain:
        'Model güven puanları çoğu zaman kalibre değildir ve ham yüzde olarak göstermek yanıltıcı olabilir; belirsizliği somut ve eyleme dönük bir dille ifade etmek kullanıcıya neyi kontrol etmesi gerektiğini söyler. Puanları tamamen yok saymak ise bu değerli sinyali boşa harcar.',
    },
    {
      q: 'Doküman özeti özelliğinde beğendim/beğenmedim düğmeleri aylardır duruyor, ama ürün kalitesinde bir iyileşme olmadı. En olası sorun ve çözüm hangisi?',
      options: [
        'Düğmeler yeterince görünür değil; daha büyük ve dikkat çekici yapılmalılar',
        'Kullanıcılar az oy veriyor; her yanıttan sonra zorunlu bir anket açılmalı',
        'Az bilgi taşıyor ve kimse incelemiyor; neden seçimi ve düzenli inceleme eklenmeli',
        'Olumsuz oy alan yanıtlar otomatik olarak yeniden üretilip kullanıcıya hemen yeniden sunulmalı',
      ],
      answer: 2,
      explain:
        'Beğendim/beğenmedim tek başına az bilgi verir; olumsuz geri bildirimde kısa bir neden seçimi çok daha işe yarar. Toplanan geri bildirimi düzenli inceleyen bir süreç yoksa ne kadar veri toplandığının önemi kalmaz ve düğmeler göstermelik olur.',
    },
  ],

  'frontend-05-secure-llm-integration': [
    {
      q: 'Müşteriye yarın gösterilecek bir demo için ekip arkadaşın LLM API anahtarını VITE_ önekli bir ortam değişkenine koymuş ve “sadece demo, kod da karıştırılıyor” diyor. Neyi gözden kaçırıyor?',
      options: [
        '.env dosyasının repoya girmemesi gerektiğini; .gitignore’a eklemenin yeterli olduğunu',
        'Anahtarı Base64 ile kodlayıp bundle’a öyle koymanın daha güvenli olacağını',
        'İstemciye açılan değişkenlerin bundle’a gömüldüğünü; anahtarın BFF’te durması gerektiğini',
        'Demo bitince anahtarın yenilenmesi gerektiğini; bunun dışında bir risk olmadığını',
      ],
      answer: 2,
      explain:
        'VITE_ gibi önekli değişkenler bundle’a gömülür ve tarayıcıdaki herkes tarafından okunabilir; kod karıştırma bunu yalnızca geciktirir. .gitignore repoyu korur, ama anahtar yine de dağıtılan JavaScript içinde herkese açık kalır.',
    },
    {
      q: 'BFF endpoint’in istemciden mesajla birlikte model adını ve sistem prompt’unu da parametre olarak alıyor; “frontend ekibi esnek denesin” diye böyle yapılmış. Bu tasarımdaki asıl sorun ne?',
      options: [
        'İstemci bu alanlarla sistem talimatlarını ve maliyet kontrolünü aşabilir',
        'Parametreler fazla olduğu için istek boyutu büyür ve yanıt süresi uzar',
        'Sistem prompt’u ağ isteğinde görünür, ama sunucuda loglandığı sürece sorun olmaz',
        'Model adı yanlış yazılabilir; bu alana enum doğrulaması eklemek yeterli olur',
      ],
      answer: 0,
      explain:
        'Anahtar, sistem prompt’u, model ve parametreler BFF’te sabitlenmelidir; istemcinin bunları göndermesine izin vermek kapıyı açık bırakmak demektir. Enum doğrulaması model adını kısıtlar ama istemcinin sistem prompt’unu değiştirebilmesi sorununu çözmez.',
    },
    {
      q: 'LLM çıktısını sanitize edilmiş markdown olarak render ediyorsun ve script çalışmadığını doğruladın. Güvenlik ekibi yine de bir risk görüyor. Hangisi en olası endişe?',
      options: [
        'Kod bloklarındaki kopyala düğmesinin panoya zararlı kod kopyalayabilmesi',
        'Yönlendirilen modelin hassas veriyi bir görsel adresine koyup dışarı sızdırması',
        'Sanitize işleminin uzun yanıtlarda render’ı yavaşlatıp arayüzü dondurabilmesi',
        'Modelin sistem prompt’unu tekrarlayabilmesi; bu yüzden markdown’un kapatılması',
      ],
      answer: 1,
      explain:
        'Markdown görselleri ve bağlantıları sinsi bir sızdırma yoludur: injection ile yönlendirilen model veriyi görsel adresine koyar, tarayıcı görseli yüklerken veriyi dışarı gönderir. Çözüm, görsel ve bağlantıları izinli alan adlarıyla sınırlamak ve Content Security Policy ile istek atılabilecek kaynakları daraltmaktır.',
    },
  ],

  'frontend-06-generative-ui-evals': [
    {
      q: 'Bankacılık asistanında “son üç ayki harcamalarım” sorusuna harcama grafiği gösteren bir generative UI kuruyorsun. Grafikteki rakamlar nereden gelmeli?',
      options: [
        'Modelin sohbet geçmişinden çıkarıp bileşenin props’una kendisinin yazdığı değerlerden',
        'Modelin ürettiği metin yanıtından ayrıştırılan tutar ve tarihlerden',
        'Modelin grafik için doğrudan ürettiği HTML ve SVG kodundan',
        'Modelin çağırdığı harcamalariGetir gibi bir veri aracının sonucundan',
      ],
      answer: 3,
      explain:
        'Model hangi veriyi göstereceğini seçmeli, rakamlar ise doğrudan güvenilir kaynaktan, yani modelin çağırdığı veri araçlarından gelmelidir. Rakamları modelin metninden ya da props’a kendi yazdığı değerlerden almak, hatalı veya uydurma sayıların grafiğe girmesine yol açar.',
    },
    {
      q: 'Generative UI akışında model bazen katalogda olmayan bir bileşen adı çağırıyor ya da şemaya uymayan props gönderiyor. Arayüz nasıl davranmalı?',
      options: [
        'Bilinmeyen bileşen için modelden HTML üretmesini isteyip onu doğrudan render etmek',
        'Props’u şemaya göre doğrulayıp geçersiz çağrıda düz metin yedeğine düşmek',
        'Eksik props’ları tahmini değerlerle doldurup bileşeni yine de göstermek',
        'Kullanıcıya teknik bir hata mesajı gösterip sohbeti sonlandırmak',
      ],
      answer: 1,
      explain:
        'Her çağrıda props şemaya göre doğrulanmalı; bilinmeyen bileşen veya geçersiz props gelirse düz metin gibi güvenli bir yedek görünüme düşülmelidir. Modele HTML ürettirmek tasarım, erişilebilirlik ve güvenlik kontrolünü kaybettirir.',
    },
    {
      q: 'Generative UI asistanının kalitesini ölçmek için bir değerlendirme planı hazırlıyorsun. Hangisi en doğru yaklaşım?',
      options: [
        'Beklenen bileşen ve props’ları belli bir golden seti kodla kontrol etmek',
        'Tüm yanıtları LLM-as-judge’a verip her biri için genel bir kalite puanı toplamak',
        'Birkaç örnek isteği ekipte deneyip görünüm hoşsa sürümü onaylamak',
        'Yalnızca seçilen bileşenin hatasız render edilip edilmediğini test etmek',
      ],
      answer: 0,
      explain:
        'Doğru bileşen seçimi, şema uyumu ve doğru veri aracı çağrısı gibi ölçümlerin çoğu kodla deterministik olarak kontrol edilebilir; LLM-as-judge yalnızca metin kalitesi gibi öznel kısımlar için kullanılmalıdır. Hatasız render kontrolü, yanlış bileşenin veya yanlış verinin gösterilmesini yakalamaz.',
    },
  ],
};
