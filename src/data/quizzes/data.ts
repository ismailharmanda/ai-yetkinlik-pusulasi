import type { QuizBank } from '../types';

// Veri & Analitik rotası: modül sonu "Kendini sına" soruları (modül başına 3 soru).

export const DATA_QUIZ: QuizBank = {
  'data-01-sql-yazma-dogrulama': [
    {
      q: 'Pazarlama ekibi “Geçen ay ciro ne kadar?” diye soruyor. AI’a yalnızca sipariş tablosunun DDL’ini verdin; gelen sorgu hatasız çalıştı ve makul bir sayı döndürdü. Sonucu raporlamadan önceki en kritik eksik ne?',
      options: [
        'Ciro tanımının verilmemesi; iade ve test hesabı varsayımlarının onaylanmaması',
        'Sorgunun pencere fonksiyonu yerine GROUP BY ile yazılıp büyük tablolarda yavaş çalışması',
        'Prompt’ta örnek olarak birkaç gerçek sipariş satırının paylaşılmamış olması',
        'Sorgunun AI tarafından yazıldığının rapor dipnotunda belirtilmemiş olması',
      ],
      answer: 0,
      explain:
        '“Ciro” gibi terimlerin şirket tanımı tek bir kolondan okunmaz; model iadeleri dahil edebilir veya test hesaplarını dışlamayı unutabilir. Metrik tanımı açıkça verilmeli ve modelin varsayımları listelenip veri sahibine onaylatılmalıdır; gerçek satır paylaşmak ise hem gereksiz hem risklidir.',
    },
    {
      q: 'AI’ın yazdığı sorgu tüm müşterileri sipariş sayılarıyla listelemeli, sipariş vermeyenler 0 ile görünmeli. Sorguda LEFT JOIN var ama WHERE koşulunda sipariş tablosunun tarih kolonu filtreleniyor ve sonuçta hiç 0 yok. Sorun büyük olasılıkla ne?',
      options: [
        'Sipariş tablosundaki NULL tarihler sayımı ve ortalamaları bozuyor',
        'Bire-çok join yüzünden müşteri satırları çoğalıp toplamı şişiriyor',
        'WHERE’deki filtre LEFT JOIN’i fiilen INNER JOIN’e çeviriyor',
        'Tarih aralığının son günü sorgunun sınırlarının dışında kalıyor',
      ],
      answer: 2,
      explain:
        'LEFT JOIN’de sağdaki tabloya WHERE ile koşul koymak, eşleşmeyen satırları elediği için join’i farkında olmadan INNER JOIN’e çevirir; bu yüzden siparişsiz müşteriler kaybolur. Satır çoğalması toplamları şişirir ama eksik müşterileri açıklamaz.',
    },
    {
      q: 'AI’ın yazdığı “bölge bazında yeni müşteri sayısı” sorgusu çalıştı ve makul görünen sayılar verdi. Raporu iş birimine göndermeden önce hangisi en güçlü doğrulamadır?',
      options: [
        'Modelden sorguyu satır satır yeniden gözden geçirip hatasız olduğunu onaylamasını istemek',
        'Sorguyu canlı veritabanında bir kez daha çalıştırıp sonucun aynı çıktığını görmek',
        'Sorgunun çalıştırma planını inceleyip indekslerin kullanıldığından emin olmak',
        'Join öncesi ve sonrası sayıları kontrol edip toplamı bilinen bir raporla kıyaslamak',
      ],
      answer: 3,
      explain:
        'Toplam satır ile join öncesi ve sonrası kayıt sayısı gibi bağımsız kontrol sorguları ve bilinen bir rapordaki toplamla karşılaştırma, sonucun doğruluğunu gösterir. Çalıştırma planı performansı anlatır, doğruluğu değil; aynı sorguyu tekrar çalıştırmak ise aynı hatayı yeniden üretir.',
    },
  ],

  'data-02-veri-temizleme-eda': [
    {
      q: 'Müşteri şikayetleri veri setini temizlemek için AI’dan Python kodu istiyorsun. Veri setinde ad, telefon ve serbest metinli şikayet notu kolonları var. Hangisi en doğru yaklaşım?',
      options: [
        'Veri setini AI aracına yükleyip temizleme adımlarını doğrudan aracın içinde yaptırmak',
        'Kolon tipleri, eksik oranları ve kurgusal satırlarla profil verip kodu kendi ortamında koşmak',
        'Ad ve telefon kolonlarını silip dosyayı serbest metin notlarıyla birlikte yüklemek',
        'İlk 100 satırı örnek olarak paylaşıp kodun gerçek veriye uymasını garanti etmek',
      ],
      answer: 1,
      explain:
        'Temizleme kodu için veri setinin kendisi gerekmez; şema, eksik oranları ve kurgusal örneklerden oluşan bir profil yeterlidir ve kod verinin bulunduğu ortamda çalışır. Ad ve telefonu silmek yetmez, çünkü serbest metin notları beklenmedik kişisel bilgiler içerebilir.',
    },
    {
      q: 'AI’ın yazdığı temizleme kodu, gelir kolonu boş olan satırları sessizce siliyor ve veri setinin yaklaşık beşte biri bu şekilde gidiyor. Ne yapmalısın?',
      options: [
        'Kod hatasız çalıştığı ve veri temizlendiği için analize devam etmek',
        'Eksik gelirleri modele sorup her satır için en olası değeri tahmin ettirmek',
        'Satırları silmek yerine tüm boşlukları kolonun ortalamasıyla doldurmak',
        'Silme, doldurma veya ayrı kategori kararını iş birimiyle verip etkisini raporlatmak',
      ],
      answer: 3,
      explain:
        'Eksik değerleri silmek, doldurmak veya ayrı kategori bırakmak analizin sonucunu değiştiren bir karardır; bu karar işi bilen sana ve iş birimine aittir ve kod her dönüşümden önce ve sonra satır sayısını raporlamalıdır. Ortalamayla doldurmak da etkisi ölçülmeden verilmiş aynı türden otomatik bir karardır.',
    },
    {
      q: 'Keşifsel analizde AI, grafiklere bakıp “Mobil uygulamayı kullanan müşterilerde iptal oranı düşük; uygulama kullanımı iptali azaltıyor” yorumunu yaptı. Bu yorumu analiz notuna nasıl taşımalısın?',
      options: [
        'Yorum grafikle uyumlu olduğu için olduğu gibi analiz notuna eklemek',
        'Yorumu tamamen çıkarıp yalnızca grafiği açıklamasız olarak nota koymak',
        'Farkı sayı ve örneklem büyüklüğüyle verip nedensellik iddiasını çıkarmak',
        'Modelden aynı yorumu “olabilir” gibi daha temkinli bir dille yeniden yazmasını istemek',
      ],
      answer: 2,
      explain:
        'AI yorumları korelasyonu nedensellik gibi sunabilir ve küçük örneklem uyarısını atlayabilir; her bulgu bir sayıyla desteklenmeli ve dayandığı varsayım not edilmelidir. Dili yumuşatmak, sayıyla doğrulanmamış bir nedensel iddiayı ortadan kaldırmaz.',
    },
  ],

  'data-03-rag-veri-hazirligi': [
    {
      q: 'İç yönetmelikler üzerinde çalışan RAG asistanı bazen yürürlükten kalkmış kuralları anlatıyor. İndeks incelendiğinde aynı yönetmeliğin üç sürümünün de yüklü olduğu görülüyor. En etkili ilk düzeltme hangisi?',
      options: [
        'Daha güçlü bir modele geçip sürümler arasındaki farkı ayırt etmesini beklemek',
        'Sistem talimatına “her zaman en güncel sürümü kullan” cümlesini eklemek',
        'Chunk boyutunu büyütüp her parçanın daha fazla bağlam taşımasını sağlamak',
        'Geçersiz sürümleri indeksten çıkarıp parçalara sürüm ve tarih metadata’sı eklemek',
      ],
      answer: 3,
      explain:
        'Model yalnızca retrieval’ın getirdiği parçaları görür; geçerliliğini yitirmiş dokümanları dışarıda bırakmak ve sürüm ile tarih metadata’sıyla filtrelemek birçok model ayarından daha fazla fark yaratır. Talimata cümle eklemek, parçanın hangi sürüme ait olduğunu bilmeyen bir modelden çelişkiyi çözmesini beklemektir.',
    },
    {
      q: 'İK dokümanlarını da içeren bir RAG sisteminde ekip, yetkisiz kişilerin maaş bilgisini görmemesi için sistem talimatına “kullanıcının erişim seviyesine uymayan bilgiyi paylaşma” yazmayı öneriyor. Daha doğru tasarım hangisi?',
      options: [
        'Parçalara erişim seviyesi metadata’sı ekleyip yetkiyi arama katmanında filtrelemek',
        'Maaş içeren dokümanları embedding’den önce özetleyip ayrıntıları çıkarmak',
        'Talimatı korumak ve modelin cevaplarını her hafta düzenli olarak örnekleyip kontrol etmek',
        'İK dokümanları için ayrı bir model kullanıp talimatı daha sıkı yazmak',
      ],
      answer: 0,
      explain:
        'Kullanıcının erişemeyeceği bir dokümanın parçası retrieval sonucuna hiç girmemeli ve bu kontrol modelden önce, arama katmanında uygulanmalıdır. Talimat ve örnekleme yalnızca sızıntıyı sonradan fark etmeye yarar; yetki kararını yine modele bırakır.',
    },
    {
      q: 'Ekip arkadaşın bir blog yazısında önerilen chunk boyutunu kopyalayıp “Standart değer bu” diyor. Sizin dokümanlarınız ise uzun ve başlık hiyerarşisi belirgin prosedürler. Hangisi en doğru yaklaşım?',
      options: [
        'Önerilen değeri kullanıp sorun çıkarsa chunk boyutunu iki katına çıkarmak',
        'Bölüm sınırına göre bölmeyi de deneyip cevabı bilinen bir soru setinde ölçmek',
        'Bağlam kaybolmasın diye her dokümanı tek ve büyük bir parça olarak indekslemek',
        'Parçaları olabildiğince küçük tutup aralarındaki örtüşmeyi tamamen kaldırmak',
      ],
      answer: 1,
      explain:
        'Doğru chunk boyutu dokümana ve soru tipine göre değişir; başlık sınırlarına göre bölme gibi alternatifler, cevabının yeri bilinen bir soru setinde doğru parçanın ilk sonuçlarda gelme oranıyla karşılaştırılmalıdır. Tek büyük parça ise ilgisiz metinle retrieval sinyalini sulandırır.',
    },
  ],

  'data-04-raporlama-icgoru': [
    {
      q: 'Üst yönetim için çeyreklik satış raporu hazırlıyorsun. AI’a elindeki 40 metriği verip “bunlardan bir dashboard tasarla” dedin; her şeyi gösteren kalabalık bir öneri geldi. Prompt’u nasıl iyileştirirsin?',
      options: [
        'Metrik sayısını AI’ın seçeceği en önemli 10 metrikle sınırlandırmak',
        'Modelden her metrik için en dikkat çekici grafik türünü seçmesini istemek',
        'Hedef kitleyi, verecekleri kararı ve rapora bakma sıklıklarını belirtmek',
        'Metrikleri kategorilere ayırıp her kategori için ayrı bir sekme istemek',
      ],
      answer: 2,
      explain:
        'İyi bir rapor “hangi veri var” sorusuyla değil, okuyucunun hangi kararı vereceğiyle başlar; bu bağlam olmadan model her şeyi gösteren ama hiçbir şey söylemeyen bir dashboard önerir. Metrik seçimini AI’a bırakmak, kararı bilmeyen birine önceliklendirme yaptırmaktır.',
    },
    {
      q: 'AI’ın yazdığı yönetici özetinde “İkinci çeyrekte Ege bölgesi satışları yüzde 12 arttı; bu artış yeni kampanyadan kaynaklandı” cümlesi var. Kaynak tabloda artış yüzde 9 ve kampanya etkisine dair bir analiz yok. Ne yapmalısın?',
      options: [
        'Sayıyı yüzde 9 olarak düzeltip kampanya cümlesini olduğu gibi bırakmak',
        'Sayıyı düzeltip nedensel iddiayı, destekleyen analiz olmadığı için çıkarmak',
        'Özeti olduğu gibi bırakıp dipnotta AI tarafından yazıldığını belirtmek',
        'Modelden özeti daha kısa ve sade bir dille yeniden yazmasını istemek',
      ],
      answer: 1,
      explain:
        'AI’ın akıcı yorumları sayılarla çelişebilir ve veride olmayan nedenler uydurabilir; her cümle kaynak tabloyla karşılaştırılmalı, nedensel iddialar ancak destekleyen bir analiz varsa rapora girmelidir. Yalnızca sayıyı düzeltmek, desteksiz kampanya iddiasını yönetici özetinde bırakır.',
    },
    {
      q: 'Beş ürün kategorisinin bu yılki satışlarını karşılaştırıp hangisinin öne çıktığını göstermek istiyorsun. AI üç boyutlu bir pasta grafiği önerdi. Hangisi daha iyi bir seçimdir?',
      options: [
        'Kategorileri büyükten küçüğe sıralanmış bir çubuk grafikte göstermek',
        'Pastayı korumak, üç boyutlu efekti kaldırıp dilim renklerini çeşitlendirmek',
        'Her kategoriyi aylık bir çizgi grafikte ayrı bir seri olarak göstermek',
        'Satış ve kâr marjını çift eksenli tek bir grafikte birleştirerek göstermek',
      ],
      answer: 0,
      explain:
        'Kategoriler arası karşılaştırma için sıralanmış çubuk grafik genellikle en net seçimdir; pasta, üç boyutlu efektler ve çift eksen sık yanlış okunur. Efekti kaldırmak pastayı iyileştirir ama dilimler arasındaki farkı okumak yine çubuk kadar kolay olmaz.',
    },
  ],

  'data-05-bilgi-cikarimi': [
    {
      q: 'Hasar bildirimlerinden “tarih” alanını çıkaran hatta model bazen olay tarihini, bazen bildirim tarihini döndürüyor. En etkili düzeltme hangisi?',
      options: [
        'Alanı şemada “olayın gerçekleştiği tarih, bildirim tarihi değil” diye net tanımlamak',
        'Daha büyük bir modele geçip doğru tarihi bağlamdan kendisinin ayırt etmesini beklemek',
        'İki tarihi de çıkarıp hangisinin doğru olduğuna doğrulama katmanının karar vermesi',
        'Tarih alanını isteğe bağlı yapıp boş gelen kayıtları otomatik olarak kabul etmek',
      ],
      answer: 0,
      explain:
        'Alan tanımı ne kadar netse model o kadar tutarlı olur; “tarih” yerine “olayın gerçekleştiği tarih, bildirim tarihi değil” yazmak bu karışıklığı doğrudan azaltır. Daha büyük bir model belirsiz bir tanımı yine farklı yorumlayabilir; sorun modelde değil, şemadadır.',
    },
    {
      q: 'Structured output kullanan çıkarım hattın artık hiç format hatası vermiyor. Ekip arkadaşın “JSON şemaya uyuyor, demek ki veri doğru; doğrulama katmanını kaldıralım” diyor. En doğru yanıt hangisi?',
      options: [
        'Haklı; şemaya uyan JSON içerik açısından da doğru kabul edilebilir',
        'Doğrulama kalsın ama hatalı kayıtları kod otomatik olarak düzeltip akışa devam ettirsin',
        'Doğrulama kaldırılsın, bunun yerine her kayıt insan incelemesine gönderilsin',
        'Şemaya uygunluk içeriği doğrulamaz; iş kuralı kontrolleri ve hata kuyruğu kalmalı',
      ],
      answer: 3,
      explain:
        'Şemaya uygun bir JSON, içeriğin doğru olduğu anlamına gelmez; tarih aralığı, pozitif tutar ve geçerli il listesi gibi iş kuralları ikinci bir katmanda kontrol edilmeli ve geçemeyen kayıtlar nedeniyle birlikte ayrı bir kuyruğa alınmalıdır. Hatalı kayıtları sessizce düzeltmek sorunun kaynağını gizler.',
    },
    {
      q: 'Etiketli örnek setinde, dokümanda hiç geçmeyen “tahmini tutar” alanının modelin çıktısında sık sık makul görünen değerlerle dolu geldiğini görüyorsun. En doğru iyileştirme hangisi?',
      options: [
        'Tutar alanını zorunlu yapıp modelin her dokümanda bir değer bulmasını sağlamak',
        'Null seçeneği tanıyıp her değer için kodla kontrol edilen bir kanıt alıntısı istemek',
        'Tutar alanını genel doğruluk puanından çıkarıp ölçümü diğer alanlara odaklamak',
        'Modelden tutar için güven puanı isteyip yüksek puanlıları otomatik kabul etmek',
      ],
      answer: 1,
      explain:
        'Model dokümanda olmayan alanı makul görünen bir değerle doldurmaya meyillidir; null veya “bulunamadı” seçeneğine açıkça izin vermek ve dokümanda geçtiği kodla doğrulanabilen bir kanıt alıntısı istemek uydurmayı azaltır. Alanı zorunlu yapmak ise bu eğilimi tam tersine güçlendirir.',
    },
  ],

  'data-06-fine-tuning-karari': [
    {
      q: 'Müşteri, asistanın şirketin güncel ürün ve fiyat bilgisini bilmediğini söyleyip “Modeli kendi dokümanlarımızla fine-tune edelim” diyor. Danışman olarak en doğru yaklaşım hangisi?',
      options: [
        'Fine-tuning’i onaylayıp etiketli veri hazırlığına ve eğitim altyapısının kurulumuna hemen başlamak',
        'Önce klasik bir ML modeliyle ürün bilgisini sınıflandırmayı denemek',
        'Sorunu bilgi erişimi olarak adlandırıp iyi bir prompt temelinin üzerine RAG’i denemek',
        'Few-shot örneklere güncel fiyatları ekleyip prompt’u büyütmekle yetinmek',
      ],
      answer: 2,
      explain:
        'Model şirkete özgü ve güncel bilgiye ihtiyaç duyuyorsa bu bir bilgi erişimi problemidir ve RAG daha uygundur; eksik bilgiyi fine-tuning ile çözmeye çalışmak süregelen yeniden eğitim yükü getirir. Few-shot örnekler format ve tutarlılık için faydalıdır, güncel bilgi ihtiyacını karşılamak için değil.',
    },
    {
      q: 'Prompt’u iyileştirirken her denemeden sonra test setindeki puana bakıp en iyi sonucu veren sürümü seçtin; F1 belirgin şekilde yükseldi. Bu sonuçla ilgili en önemli sorun hangisi?',
      options: [
        'Dengesiz sınıflarda F1 yanıltıcıdır; yalnızca accuracy raporlanmalıydı',
        'Ayarlar test setine bakılarak yapıldığı için puan olduğundan iyi görünür',
        'İyileştirme eğitim setinde yapılmalıydı; doğrulama seti fine-tuning içindir',
        'Test seti her denemede yeniden karıştırılmalıydı; sabit set yanlılık yaratır',
      ],
      answer: 1,
      explain:
        'Test seti en baştan ayrılır ve hiçbir prompt veya model ayarı ona bakılarak yapılmaz; ayarlar doğrulama setinde yapılır, test seti yalnızca son karşılaştırmada kullanılır. Dengesiz sınıflarda yanıltıcı olan accuracy’dir, F1 değil; test setini her denemede karıştırmak ise sızıntıyı büyütür.',
    },
    {
      q: 'Aynı test setinde few-shot prompt F1 0,86, fine-tune edilmiş model F1 0,88 aldı; fine-tune edilen model istek başına çok daha pahalı ve temel model güncellendiğinde yeniden eğitim gerektiriyor. Müşteriye önerini nasıl hazırlamalısın?',
      options: [
        'Daha yüksek F1 aldığı için fine-tuning’i önermek; kalite her zaman önceliklidir',
        'Puanlar yakın olduğu için kararı müşteriye bırakıp yalnızca tabloyu iletmek',
        'Few-shot’ı önermek; fine-tuning’in maliyetinden karar dokümanında hiç söz etmemek',
        'Maliyet, gecikme, bakım yükü ve hata örneklerini de kıyaslayıp kanıtla önermek',
      ],
      answer: 3,
      explain:
        'Küçük bir kalite artışı maliyeti katlayan bir çözümü haklı çıkarmayabilir; maliyet, gecikme, operasyon yükü ve hata örnekleri de karşılaştırılmalı, küçük setlerde puan farkının rastlantısal olabileceği hesaba katılmalıdır. Kararı yalnızca bir tabloyla müşteriye bırakmak, kanıta dayalı öneri sunma görevini yerine getirmemektir.',
    },
  ],
};
