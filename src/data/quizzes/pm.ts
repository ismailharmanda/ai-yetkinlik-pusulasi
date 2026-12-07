import type { QuizBank } from '../types';

// Proje Yöneticisi rotası: modül sonu “Kendini sına” soruları (modül başına 3 soru).

export const PM_QUIZ: QuizBank = {
  'pm-01-durum-raporu': [
    {
      q: 'Haftalık durum raporunu AI ile hazırladın. Raporu hem müşterinin üst yönetimi hem de müşteri tarafındaki proje sorumlusu okuyacak. Hangisi en doğru yaklaşım?',
      options: [
        'Tek ve ayrıntılı raporu herkese gönderip ihtiyacı olanın okumasını beklemek',
        'Yönetime kısa özet, proje sorumlusuna ayrıntılı tablo olarak yazdırmak',
        'Raporu teknik terimlerle bırakıp yönetimin sorularını toplantıda yanıtlamak',
        'En kısa versiyonu herkese gönderip ayrıntıyı yalnızca isteyene iletmek',
      ],
      answer: 1,
      explain:
        'Aynı bilgi farklı okuyucular için farklı ayrıntı düzeyinde yazılmalıdır; doğru içeriği bir kez yazıp hedef kitleye göre yeniden yazdırmak AI’ın en pratik kullanımlarındandır. Herkese aynı uzunlukta ve ayrıntıda rapor göndermek sık yapılan bir hatadır.',
    },
    {
      q: 'Teslim tarihinin iki hafta kayacağını müşteriye bildiren e-postayı AI’a yazdırdın. Taslak üç kez özür diliyor ve gecikmenin nedenini “çeşitli faktörler” diye geçiştiriyor. Ne yapmalısın?',
      options: [
        'Kibar ve yumuşak göründüğü için taslağı olduğu gibi göndermek',
        'Özürleri artırıp ilişkiyi korumak için tonu daha da yumuşatmak',
        'Gecikmenin nedenini tamamen çıkarıp e-postada yalnızca yeni tarihi bildirmek',
        'Aşırı özrü azaltıp nedeni, etkisi ve çözüm seçenekleriyle netleştirmek',
      ],
      answer: 3,
      explain:
        'İyi bir kötü haber e-postası durumu açıkça söyler, nedenini kısaca açıklar, etkisini belirtir ve çözüm seçenekleri sunar. Aşırı özür ve sorumluluğu bulanıklaştıran ifadeler düzeltilmelidir; nedeni tamamen çıkarmak ise netliği daha da azaltır.',
    },
    {
      q: 'AI’ın hazırladığı rapor taslağı düzgün görünüyor ve göndermek üzeresin. Taslakta “Test ortamı 12 Mart’ta hazır olacak” cümlesi var; notlarında böyle bir tarih yoktu. Hangisi en doğru hareket?',
      options: [
        'Tarihi ve diğer rakamları kaynağa göre kontrol edip dayanaksızı çıkarmak',
        'Tarih makul göründüğü için bırakıp gerekirse sonradan düzeltmek',
        'Tarihi “yaklaşık” ibaresiyle yumuşatıp raporu zamanında göndermek',
        'Modelden tarihin notlarda geçip geçmediğini kendisinin teyit etmesini istemek',
      ],
      answer: 0,
      explain:
        'AI notlardaki tarihleri karıştırabilir ya da hiç olmayan bir ilerleme cümlesi ekleyebilir; her rakam, tarih ve isim kaynakla karşılaştırılmalıdır. Modelden kendi çıktısını teyit etmesini istemek kaynağa bakmanın yerini tutmaz; paydaşın gözünde rapor senindir.',
    },
  ],
  'pm-02-toplanti-verimliligi': [
    {
      q: 'Haftalık müşteri toplantıların sürekli uzuyor ve somut bir sonuç çıkmıyor. AI’dan yeni bir ajanda istemeden önce yapman gereken en önemli şey hangisi?',
      options: [
        'Katılımcı listesini genişletip her ekibin gündemini ajandaya almak',
        'Önceki toplantıların tüm transkriptlerini AI’a toplu halde yükleyip özetletmek',
        'Toplantının amacını bilgi, karar ya da problem çözme olarak netleştirmek',
        'Madde sayısını artırıp her konuya daha kısa süre ayırmak',
      ],
      answer: 2,
      explain:
        'Verimsiz toplantıların çoğu, sonunda neyin elde edileceği belli olmadığı için uzar; ajanda istemeden önce amacı tek cümleyle yazmak gerekir. Madde eklemek genellikle ters etki yapar; çoğu zaman en iyi düzenleme madde sayısını azaltmaktır.',
    },
    {
      q: 'Önceki toplantının aksiyon listesini yeni notlarla birlikte AI’a verdin; model “API dokümantasyonu güncellendi, aksiyon kapandı” diyor. Hangisi en doğru yaklaşım?',
      options: [
        'Aksiyonu kapatmadan önce sorumlu kişiden teyit almak',
        'Model notlara dayandığı için aksiyonu Jira’da kapatmak',
        'Aksiyonu açık bırakıp bir sonraki toplantıya kadar beklemek',
        'Modelden notlardaki kanıtı alıntılamasını isteyip aksiyonu kapatmak',
      ],
      answer: 0,
      explain:
        'Model yalnızca konuşulanı yorumlar; bir aksiyonun kapandı sayılması için ilgili kişiden teyit alınmalıdır. Notlardan alıntı istemek yorumun dayanağını gösterir ama işin gerçekten bittiğini kanıtlamaz.',
    },
    {
      q: 'Sprint retrosunun notlarını AI ile temalara ayırmak istiyorsun. Notlarda kimin neyi yazdığı isimleriyle duruyor. Hangisi en doğru yaklaşım?',
      options: [
        'İsimleri bırakmak; kimin hangi sorunu yaşadığını bilmek takibi kolaylaştırır',
        'Notları isimleriyle verip yalnızca çıktıyı ekiple isimsiz paylaşmak',
        'Temaları AI’a seçtirip ilk sıradaki deneyi doğrudan uygulamaya almak',
        'İsimleri çıkarıp temaları ve deney önerilerini ekibin kararına sunmak',
      ],
      answer: 3,
      explain:
        'Retro psikolojik güven gerektirir; amaç kişileri değil süreci iyileştirmek olduğu için isimler notlardan çıkarılır ve hangi deneyin seçileceğine ekip karar verir. Çıktıyı isimsiz paylaşmak, isimleri araca vermenin yarattığı güven sorununu çözmez.',
    },
  ],
  'pm-03-planlama-risk': [
    {
      q: 'Yeni bir epik için planlama yapıyorsun. AI epiği kırarken her kaleme gün bazında efor rakamı da yazdı; ekip henüz tahmin yapmadı. Hangisi en doğru yaklaşım?',
      options: [
        'Rakamları başlangıç planı yapıp ekipten yalnızca itirazlarını istemek',
        'Rakamları toplayıp sprint kapasitesine göre doğrudan plana yerleştirmek',
        'AI’ın kırılımını rakamlarıyla ekibe gösterip planning poker’a öyle başlamak',
        'Önce ekip tahmin yapsın; AI tahmini sonra karşılaştırma için kullanılsın',
      ],
      answer: 3,
      explain:
        'AI’ın efor rakamları geçmiş veriye dayanmaz; doğru kullanım, ekip kendi tahminini yaptıktan sonra AI’dan bağımsız bir tahmin alıp farkları konuşmaktır. Rakamları ekibe önceden göstermek, ekibin tahminini modelin rakamlarına çapalar.',
    },
    {
      q: 'Ekibin tahmini ile AI’ın bağımsız tahmini arasında bir entegrasyon kaleminde üç kat fark çıktı. Bu farkı nasıl yorumlamalısın?',
      options: [
        'AI tahmininin hatalı olduğunun kanıtı olarak görüp tamamen yok saymak',
        'Ekipte konuşulması gereken bir belirsizlik sinyali olarak ele almak',
        'İki tahminin ortalamasını alıp plana o rakamı yazmak',
        'Daha temkinli olduğu için yüksek olan tahmini doğrudan seçmek',
      ],
      answer: 1,
      explain:
        'İki tahmin arasındaki büyük fark bir hata değil, konuşulması gereken bir belirsizlik sinyalidir. Ortalama almak ya da yüksek olanı seçmek, belirsizliğin nedenini anlamadan kararı mekanik hale getirir.',
    },
    {
      q: 'Bir yönetici, Jira’dan alınan sprint verisini AI’a verip “Hangi geliştirici daha yavaş, sıralayalım” analizi yaptırmayı öneriyor. Hangisi en doğru cevap?',
      options: [
        'Veriyi anonimleştirirsen bu sıralamanın bir sakıncası kalmadığını söylemek',
        'Analizi yaptırıp sonuçları yalnızca yöneticiyle paylaşmak',
        'Kişi sıralaması yerine iş tipi bazında tahmin sapması analizi önermek',
        'Sonuçları tablolama aracında doğrulamak şartıyla analizi kabul etmek',
      ],
      answer: 2,
      explain:
        'Kişi bazlı hız karşılaştırmasından tamamen kaçınmak gerekir; ekip performansı bireysel sıralamaya dönüşmemelidir. Anonim veriyi “Hangi iş tiplerinde tahminlerimiz sapıyor?” sorusuyla analiz etmek ise hem güvenli hem de tahminleri iyileştiren bir kullanımdır.',
    },
  ],
  'pm-04-ekipte-ai-benimseme': [
    {
      q: 'Ekibindeki bir geliştiricinin müşteri kodunu kişisel AI hesabına yapıştırdığını öğrendin. Benzer durumları önlemek için en etkili yaklaşım hangisi?',
      options: [
        'Onaylı ve kullanışlı bir araç sunup sınırları somut örneklerle anlatmak',
        'Hiçbir alternatif sunmadan tüm AI araçlarını yasaklayıp duyurmak',
        'Olayı ekip toplantısında isim vererek anlatıp herkesi uyarmak',
        'Uzun ve ayrıntılı bir AI politika dokümanı yazıp tüm ekibe okutup imzalatmak',
      ],
      answer: 0,
      explain:
        'Bu riski önlemenin yolu yalnızca yasaklamak değil, onaylı ve kullanışlı bir alternatif sunup sınırları somut örneklerle anlatmaktır. Alternatifsiz yasak işi kişisel araçlara iter; uzun bir politika dokümanı da kısa ve net bir çalışma anlaşması kadar etkili olmaz.',
    },
    {
      q: 'Ekibin için bir AI çalışma anlaşması hazırlıyorsun ve AI ile derli toplu bir taslak çıkardın. Bundan sonraki en doğru adım hangisi?',
      options: [
        'Taslağı kendi adınla yayınlayıp herkesten uymasını istemek',
        'Taslağı önce müşteriye gönderip onay aldıktan sonra ekibe duyurup uygulamak',
        'Taslağı ekiple birlikte düzenleyip bilgi güvenliği ekibine göstermek',
        'Taslağı hemen yürürlüğe koyup sorun çıktıkça güncellemek',
      ],
      answer: 2,
      explain:
        'Çalışma anlaşmasının değeri ekiple birlikte yazılmasından gelir; şirket politikasıyla çelişmediğinden emin olmak için de bilgi güvenliği ekibine gösterilmelidir. Tek taraflı yayınlamak ya da hemen yürürlüğe koymak sahiplenmeyi düşürür.',
    },
    {
      q: 'Yönetim, AI benimsemesini takip etmek için “kişi başı haftalık prompt sayısı” panosu kurmanı istiyor. Hangisi en doğru öneri?',
      options: [
        'Panoyu kurup en çok kullananları ekip toplantısında takdir etmek',
        'Döngü süresi gibi süreç göstergeleri ve kısa anonim bir anket önermek',
        'Panoyu kurup kişi bazlı verileri yalnızca yönetimle paylaşmak',
        'Prompt sayısı yerine kişi başı harcanan token miktarını izlemek',
      ],
      answer: 1,
      explain:
        'Kişi bazlı kullanım sayıları yanlış davranışları teşvik eder ve güveni zedeler; bunun yerine döngü süresi gibi süreç göstergelerine ve anonim ekip anketine bakılmalıdır. Token miktarını kişi bazında izlemek aynı sorunu başka bir metrikle tekrarlar.',
    },
  ],
  'pm-05-ai-projesi-yonetimi': [
    {
      q: 'Müşteri, sözleşme dokümanlarından bilgi çıkaran bir AI PoC’u başlatmak istiyor. Ekip “Önce PoC’u yapalım, sonuçlara bakıp başarılı mı karar veririz” diyor. Neyi gözden kaçırıyor?',
      options: [
        'PoC’un doğrudan canlı ortamda gerçek kullanıcılarla yapılması gerektiğini',
        'Başarı kriterinin PoC başlamadan müşteriyle birlikte yazılması gerektiğini',
        'PoC’un asıl amacının müşteriye etkileyici bir demo göstermek olduğunu',
        'PoC süresinin sonuçlar netleşene kadar açık bırakılması gerektiğini',
      ],
      answer: 1,
      explain:
        'En sık görülen hata, PoC bittikten sonra sonuçlara bakıp başarının tanımını o an yapmaktır; kriter test seti, ölçü ve eşikle önceden yazılmalıdır. PoC’un amacı demo değil, en riskli varsayımı test edip öğrenmektir.',
    },
    {
      q: 'PoC demosu çok etkileyici geçti; müşterinin yöneticisi “Harika, iki ay sonra canlıya alalım, bu performansı bekliyoruz” diyor. Hangisi en doğru cevap?',
      options: [
        'Demo başarılı olduğu için tarihi ve performansı kabul etmek',
        'Tarihi kabul edip performans konusunu canlıya geçince konuşmak',
        'Ekip motivasyonu için canlı tarihini birkaç hafta daha öne çekmeyi önermek',
        'Demo ile canlı arasındaki farkları anlatıp pilot aşaması önermek',
      ],
      answer: 3,
      explain:
        'Etkileyici bir demonun ardından canlı tarih ve performans taahhüdü vermek ciddi bir hatadır; demo ile canlı arasında veri çeşitliliği, ölçek ve uç durum farkları vardır. Pilot, sınırlı sayıda gerçek kullanıcıyla kullanım, güven ve operasyon sorularını cevaplar.',
    },
    {
      q: 'AI özelliği canlıya geçmek üzere. Sözleşmede teslim edilecek kapsam yazıyor ama canlı sonrası bakım belirsiz. Hangisi en kritik eksik?',
      options: [
        'Kalite izleme, model ve prompt güncellemesi sorumluluğunun kimde olduğu',
        'Canlıya geçişte kullanılacak model sürümünün sözleşmede kalıcı olarak sabitlenmesi',
        'Demo ortamındaki ekran tasarımlarının son haliyle sözleşmeye eklenmesi',
        'PoC’taki başarı oranının canlıda garanti edileceğinin yazılması',
      ],
      answer: 0,
      explain:
        'Canlıdaki AI özelliği kalitesi zamanla değişebilen bir servistir; kalite izleme, olay yönetimi ve güncelleme sorumluluğunun kimde olduğu sözleşmede açıkça yazılmalıdır. Model sürümünü sabitlemek, kullanıcı sorularının değişmesini ve veri kaynaklarının eskimesini engellemez.',
    },
  ],
  'pm-06-ai-maliyet': [
    {
      q: 'İç doküman asistanının aylık maliyetini tahmin ediyorsun. Ekip arkadaşın yalnızca “kullanıcı sayısı × soru sayısı × ortalama soru uzunluğu” üzerinden hesap yapmış. Neyi gözden kaçırıyor?',
      options: [
        'Türkçe metnin aynı içerikte İngilizceden daha az token tuttuğunu',
        'Girdi token’larının çıktı token’larından daha pahalı olduğunu',
        'Sistem prompt’u, RAG içeriği ve sohbet geçmişinin her çağrıda eklendiğini',
        'Token fiyatlarının yıl boyunca sabit kalacağını varsayması gerektiğini',
      ],
      answer: 2,
      explain:
        'Kullanıcının sorusu toplam maliyetin küçük bir kısmıdır; her çağrıda gönderilen sistem prompt’u, RAG parçaları ve sohbet geçmişi token sayısını katlayabilir. Diğer seçenekler de yanlıştır: Türkçe genellikle daha fazla token tutar ve çıktı token’ları genellikle daha pahalıdır.',
    },
    {
      q: 'Müşteri, maliyeti düşürmek için asistanda daha küçük bir modele geçmeyi ve RAG ile gönderilen içeriği yarıya indirmeyi istiyor. Hangisi en doğru yaklaşım?',
      options: [
        'Değişiklikleri eval setiyle ölçüp kalite-maliyet seçenekleri sunmak',
        'Maliyet düşerken kalitenin etkilenmeyeceğini varsayıp hemen canlıya almak',
        'Kalite riski taşıdığı için maliyet optimizasyonunu tamamen reddetmek',
        'Küçük modele hemen geçip kullanıcı şikâyeti gelirse geri dönmek',
      ],
      answer: 0,
      explain:
        'Her optimizasyon kaliteyi etkileyebileceği için değişiklikler eval setiyle ölçülmeden canlıya alınmamalıdır. Müşteriye “daha yüksek kalite, daha yüksek maliyet” ve “yeterli kalite, daha düşük maliyet” gibi seçenekler sunmak kararı birlikte vermeyi sağlar; optimizasyonu tamamen reddetmek gereksiz bir katılıktır.',
    },
    {
      q: 'Canlıdaki bir AI özelliğinin faturası beklenenin çok üzerinde geldi ve bunu ancak ay sonunda fark ettiniz. Bundan sonrası için en doğru önlem hangisi?',
      options: [
        'Faturayı her ay sonunda daha dikkatli inceleyip sapmaları raporlamak',
        'Bütçe sayacı, eşik uyarısı ve müşteriyle belirlenen kota politikası kurmak',
        'Kota aşılınca servisi otomatik durduran bir kuralı ekip kendi kararıyla eklemek',
        'Maliyet tahminini ezberdeki fiyatlarla yeniden yapıp bütçeyi artırmak',
      ],
      answer: 1,
      explain:
        'Maliyet kontrolü ay sonu faturasını beklemek yerine bütçe sayacı ve eşik uyarılarıyla sürekli izlenerek yapılır. Kota aşıldığında servisi durdurmak mı, küçük modele geçmek mi yoksa yalnızca uyarmak mı gerektiği bir iş kararıdır ve müşteriyle konuşulmalıdır.',
    },
  ],
};
