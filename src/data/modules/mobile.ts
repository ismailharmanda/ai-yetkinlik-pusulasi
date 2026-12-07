import type { Module } from '../types';

// Mobil rotası: AI asistanla native geliştirmeden cihaz üstü modellere, hibrit mimariye ve gizliliğe.

export const MOBILE_MODULES: Module[] = [
  {
    id: 'mobile-01-ai-native-development',
    track: 'mobile',
    level: 1,
    title: 'AI asistanla Swift, Kotlin ve Flutter geliştirme',
    summary:
      'Mobil geliştirmede AI asistanı, platform sürümünü ve mimarini bilen bir eşe dönüştür; eski API önerilerini ve mobile özgü hataları yakalamayı öğren.',
    durationMin: 90,
    goals: ['productivity'],
    tags: ['mobile-ai', 'ai-coding'],
    outcomes: [
      'Asistana platform sürümünü, UI çatısını ve mimariyi vererek güncel ve tutarlı kod üretebilirsin.',
      'Kullanımdan kaldırılmış (deprecated) API önerilerini ve platform uyumsuzluklarını fark edebilirsin.',
      'Üretilen kodda thread, yaşam döngüsü ve bellek sorunlarını kontrol edebilirsin.',
      'Bir ekranı küçük parçalara bölerek asistanla adım adım geliştirebilirsin.',
    ],
    lesson: [
      {
        heading: 'Mobilde AI’ın zayıf noktası: hızlı değişen platformlar',
        body:
          'iOS ve Android her yıl yeni API’ler getirir ve eskilerini kullanımdan kaldırır; Flutter ve React Native ekosistemleri de hızla değişir. Modeller eğitim verilerinde sık gördükleri eski kalıpları önerebilir: SwiftUI beklerken UIKit kodu, Compose yerine XML layout ya da artık önerilmeyen bir izin akışı gibi. Bu yüzden her prompt’ta hedef sürümleri belirt: iOS deployment target, Android minSdk ve targetSdk, Flutter sürümü ve kullandığın UI çatısı. Asistanın önerdiği bir API’den şüphelenirsen resmi dokümantasyonda kontrol et.',
      },
      {
        heading: 'Mimariyi ve desenleri bağlama koy',
        body:
          'Mobil projelerin çoğu belirli bir mimariyle yürür: MVVM, Clean Architecture, TCA ya da Flutter’da Bloc veya Riverpod. Asistana bunu söylemezsen view içinde ağ çağrısı yapan, çalışan ama bakımı zor kodlar alırsın. En etkili yöntem, projendeki benzer bir ekranı (view, view model, repository) örnek olarak göstermektir. Bağımlılık enjeksiyonu, navigation yapısı ve hata gösterme yaklaşımı gibi ekip kararlarını kısa bir bağlam metnine dönüştürüp tekrar tekrar kullanabilirsin.',
      },
      {
        heading: 'Ekranı parçalara böl',
        body:
          'Bir ekranı tek seferde istemek yerine önce model ve durumları, sonra view model’i, en son view’ı yazdır. SwiftUI ve Compose önizlemeleriyle (preview) her parçayı hızla görebilirsin; asistandan farklı durumlar için önizleme verisi de üretmesini iste. View model’i UI’dan bağımsız tutmak, onu birim testleriyle doğrulamayı kolaylaştırır. Bir platformdaki kodu diğerine taşırken (ör. Kotlin’den Swift’e) asistan sözdizimini çevirir, ama yaşam döngüsü ve eşzamanlılık modelindeki farkları senin kontrol etmen gerekir.',
      },
      {
        heading: 'Mobile özgü kontroller',
        body:
          'Derlenen kod, cihazda doğru çalışan kod demek değildir. UI güncellemelerinin ana thread’de yapıldığını, uzun işlerin arka planda çalıştığını ve closure ile listener’larda bellek sızıntısı (ör. Swift’te retain cycle) olmadığını kontrol et. Uygulamanın arka plana alınıp geri gelmesi, ekran döndürme ve süreç sonlandırma gibi yaşam döngüsü olaylarında durumun korunup korunmadığına bak. İzin isteyen kodda iOS’ta Info.plist açıklamalarının, Android’de manifest izinlerinin eksiksiz olduğundan emin ol.',
      },
      {
        heading: 'Mobil projelerde gizli olan ne?',
        body:
          'Müşteri uygulamasının kaynak kodu, backend uç noktaları, sertifika pinleme ayarları ve imzalama (signing) dosyaları gizli bilgidir. Bunları yalnızca şirketin ve müşterinin onayladığı araçlarla paylaş; imzalama sertifikalarını, keystore dosyalarını ve API anahtarlarını hiçbir prompt’a koyma. Asistanın okuyabildiği proje klasöründe bu dosyaların bulunup bulunmadığına ve araç ayarlarında hariç tutulduklarına dikkat et. Ekran görüntüsü paylaşıyorsan gerçek kullanıcı verisini önce maskele.',
      },
    ],
    exercise: {
      title: 'Bir ekranı asistanla katman katman geliştir',
      steps: [
        'Sprintteki küçük bir ekranı seç (ör. profil düzenleme veya liste-detay).',
        'Hedef sürümleri, UI çatısını, mimariyi ve mevcut bir ekranı örnek olarak içeren bir bağlam metni hazırla.',
        'Önce model ve durumları, sonra view model’i ve testlerini, en son view’ı ve önizlemelerini ürettir.',
        'Üretilen kodda kullanımdan kaldırılmış API, ana thread ihlali ve olası bellek sızıntısı olup olmadığını kontrol et.',
        'Ekranı simülatörde ve mümkünse gerçek cihazda arka plana alma, döndürme ve izin reddi senaryolarıyla dene.',
      ],
      outcome: 'Mimarine uygun, testli bir ekran ve sonraki işlerde tekrar kullanabileceğin bir proje bağlam metni.',
    },
    prompts: [
      {
        title: 'Mobil proje bağlamı',
        prompt:
          'Bağlam: [iOS/Android/Flutter] uygulaması. Hedef: [iOS deployment target / minSdk-targetSdk / Flutter sürümü]. UI: [SwiftUI/UIKit/Compose/Flutter]. Mimari: [MVVM/Clean/Bloc vb.]. DI: [kullanılan yapı].\nÖrnek ekran: [mevcut bir ekranın view ve view model kodu].\nGörev: Bu desene uyarak [yeni ekranın kısa tanımı] için önce durum modelini ve view model’i yaz. Henüz view yazma.\nKullanımdan kaldırılmış API kullanma; hedef sürümde bulunmayan bir API gerekirse bunu belirt.',
        tip: 'Bağlam kısmını bir kez yazıp kaydet; her yeni ekranda yalnızca görevi değiştir.',
      },
      {
        title: 'Mobile özgü kod incelemesi',
        prompt:
          'Aşağıdaki [Swift/Kotlin/Dart] kodunu yalnızca şu açılardan incele: ana thread kullanımı, bellek sızıntısı riski, yaşam döngüsü olaylarında durum kaybı, eksik izin tanımı, hedef sürümde bulunmayan veya kullanımdan kaldırılmış API.\nHer bulgu için satır, sorun ve düzeltme öner.\n[kod]',
      },
    ],
    pitfalls: [
      'Hedef platform sürümünü belirtmeyip kullanımdan kaldırılmış API’lerle dolu kod almak.',
      'Yalnızca simülatörde deneyip yaşam döngüsü ve gerçek cihaz davranışını test etmemek.',
      'İmzalama dosyalarını veya API anahtarlarını asistanın okuyabileceği yerde bırakmak.',
    ],
    resources: [
      { title: 'Apple Developer Documentation', type: 'okuma', url: 'https://developer.apple.com/documentation/' },
      { title: 'Android Developers', type: 'okuma', url: 'https://developer.android.com/' },
      { title: 'Flutter dokümantasyonu', type: 'okuma', url: 'https://docs.flutter.dev/' },
    ],
  },
  {
    id: 'mobile-02-ai-testing-crash-analysis',
    track: 'mobile',
    level: 1,
    title: 'AI ile mobil test ve crash/log analizi',
    summary:
      'Mobile özgü test senaryolarını AI ile çıkar, test kodunu hızla yazdır ve crash raporlarından kök neden hipotezleri üretip doğrula.',
    durationMin: 90,
    goals: ['quality', 'productivity'],
    tags: ['testing-ai', 'observability', 'mobile-ai'],
    outcomes: [
      'Ağ, yaşam döngüsü, izin ve cihaz çeşitliliğini kapsayan mobil test senaryoları çıkarabilirsin.',
      'View model ve UI testlerini AI ile yazdırıp kararlı hale getirebilirsin.',
      'Sembolize edilmiş bir crash raporunu ilgili kodla birlikte analiz ettirebilirsin.',
      'Logları kişisel veriyi maskeleyerek AI’a verebilir ve hipotezleri testle doğrulayabilirsin.',
    ],
    lesson: [
      {
        heading: 'Mobile özgü senaryolar',
        body:
          'Mobil uygulamalar web’de pek düşünülmeyen koşullarda çalışır: bağlantı aniden kopar, uygulama arka plana alınıp sistem tarafından sonlandırılır, kullanıcı izni reddeder, ekran döner veya yazı boyutu büyütülür. AI, bir özellik için bu tür senaryoları kısa sürede listelemekte iyidir; senin işin listeyi projenin gerçek riskleriyle önceliklendirmektir. Dil ve bölge ayarları, karanlık mod, küçük ekranlar ve eski işletim sistemi sürümleri de listede yer almalı. Bu liste hem otomasyon testleri hem de QA ekibinin manuel testleri için ortak bir başlangıç olur.',
      },
      {
        heading: 'Test kodunu yazdırmak',
        body:
          'View model ve iş mantığı testleri, AI’ın en güvenilir şekilde üretebildiği testlerdir, çünkü girdi, durum değişimi ve beklenen çıktı nettir. iOS’ta XCTest veya Swift Testing, Android’de JUnit ve Compose test araçları, Flutter’da widget testleri arasından hangisini kullandığını mutlaka belirt. UI testlerinde kırılgan metin veya konum seçicileri yerine erişilebilirlik tanımlayıcılarını (accessibility identifier, test tag) kullanmasını iste; bu hem testleri kararlı hale getirir hem erişilebilirliği iyileştirir. Asenkron kodu test ederken sabit beklemeler yerine test çatısının bekleme mekanizmalarını kullanmasını şart koş.',
      },
      {
        heading: 'Crash raporunu okumak',
        body:
          'Bir crash raporunun değeri sembolize edilmiş olmasına bağlıdır: iOS’ta dSYM dosyaları, Android’de R8 veya ProGuard mapping dosyası olmadan stack trace büyük ölçüde anlamsız adreslerden ve isimlerden oluşur. AI’a yalnızca trace’i değil; ilgili kodu, crash’in görüldüğü işletim sistemi ve cihaz dağılımını ve hangi sürümle başladığını da ver. Böylece model “bu satırda null olabilir” gibi genel tahminler yerine bağlama dayalı hipotezler üretir. Raporu paylaşmadan önce içinde kullanıcı kimliği, e-posta veya token olup olmadığını kontrol et.',
      },
      {
        heading: 'Log analizi ve kişisel veri',
        body:
          'Kullanıcı yolculuğu logları ve breadcrumb kayıtları, bir hatanın hangi adımlardan sonra oluştuğunu gösterir; AI uzun log dökümlerinde örüntü bulmayı hızlandırır. Ancak mobil loglar sıklıkla kişisel veri içerir: telefon numarası, konum, cihaz kimliği, oturum token’ı. Logları AI’a vermeden önce bu alanları maskeleyen basit bir betik kullanmak iyi bir alışkanlıktır. Daha da iyisi, uygulamanın kişisel veriyi hiç loglamadığını kod incelemesinde kontrol etmektir.',
      },
      {
        heading: 'Hipotezden düzeltmeye',
        body:
          'AI’ın önerdiği kök neden bir hipotezdir, kanıt değildir. Önce hatayı yeniden üretmeye çalış: ilgili cihaz veya sürümde, aynı adımlarla ya da hatayı tetikleyen bir birim testiyle. Hatayı yakalayan test kırmızıyken düzeltmeyi yap ve testin yeşile döndüğünü gör; bu test aynı hatanın geri gelmesini de engeller. Yeni sürüm yayınlandıktan sonra crash oranını takip ederek sorunun gerçekten çözüldüğünü doğrula.',
      },
    ],
    exercise: {
      title: 'Gerçek bir crash’i analiz et ve testle kapat',
      steps: [
        'Projenin crash raporlama aracından sembolize edilmiş bir crash seç; yoksa geliştirme ortamında bilerek bir crash oluşturup kendi raporunu üret.',
        'Rapordaki kişisel verileri maskele ve trace’i ilgili kod, sürüm ve cihaz bilgisiyle birlikte onaylı bir AI aracına ver.',
        'AI’dan en olası üç hipotezi ve her birini doğrulamak için ne yapılması gerektiğini iste.',
        'En güçlü hipotezi yeniden üreten bir test yaz, düzeltmeyi yap ve testin yeşile döndüğünü gör.',
        'Aynı özellik için AI’dan mobile özgü test senaryoları listesi alıp eksik testleri backlog’a ekle.',
      ],
      outcome: 'Kök nedeni doğrulanmış ve regresyon testiyle korunan bir düzeltme ile önceliklendirilmiş bir test senaryosu listesi.',
    },
    prompts: [
      {
        title: 'Crash analizi',
        prompt:
          'Rol: Deneyimli bir [iOS/Android/Flutter] geliştiricisisin.\nBağlam: Aşağıdaki sembolize edilmiş crash [sürüm] ile başladı ve en çok [işletim sistemi sürümleri / cihazlar] üzerinde görülüyor.\n[stack trace, kişisel veriler maskelenmiş]\n[ilgili kod]\nGörev: En olası 3 kök neden hipotezini sırala. Her biri için gerekçeyi, hatayı yeniden üretme adımlarını ve doğrulamak için yazılabilecek testi belirt.\nKoddan emin olamadığın noktaları açıkça söyle.',
      },
      {
        title: 'Mobil test senaryoları',
        prompt:
          'Aşağıdaki özellik için mobil test senaryolarını listele: [özellik tanımı].\nŞu kategorileri kapsa: ağ kopması ve yavaş ağ, arka plana alma ve süreç sonlandırma, izin reddi, ekran döndürme ve büyük yazı boyutu, karanlık mod, dil ve bölge, eski işletim sistemi sürümü.\nTablo: senaryo, adımlar, beklenen sonuç, öncelik (yüksek/orta/düşük).',
        tip: 'Listeyi QA ekibiyle paylaşıp hangi senaryoların otomasyona alınacağına birlikte karar verin.',
      },
    ],
    pitfalls: [
      'Sembolize edilmemiş bir stack trace’i AI’a verip uydurma bir kök neden açıklamasına güvenmek.',
      'Kullanıcı verisi içeren logları maskelemeden bir araca yapıştırmak.',
      'Hatayı yeniden üretmeden ve test yazmadan AI’ın önerdiği düzeltmeyi uygulamak.',
    ],
    resources: [
      { title: 'Apple XCTest dokümantasyonu', type: 'okuma', url: 'https://developer.apple.com/documentation/xctest' },
      { title: 'Log maskeleme betiği', type: 'iç-kaynak', note: 'Ekibinde hazır bir betik yoksa AI Community kanalında mobil ekiplere sor.' },
    ],
  },
  {
    id: 'mobile-03-llm-api-integration',
    track: 'mobile',
    level: 2,
    title: 'Mobil uygulamaya LLM API bağlamak',
    summary:
      'LLM özelliğini mobil uygulamaya anahtarı uygulamaya koymadan, kendi backend proxy’n üzerinden bağla; zayıf ağı ve offline durumu baştan tasarla.',
    durationMin: 150,
    goals: ['build-ai-features', 'responsible-ai'],
    tags: ['llm-api', 'mobile-ai', 'llm-security'],
    outcomes: [
      'API anahtarının neden uygulama paketinde güvende olamayacağını açıklayabilirsin.',
      'Kimlik doğrulama, kota ve sunucu tarafı prompt yönetimi içeren bir backend proxy tasarlayabilirsin.',
      'Zayıf ağ, arka plana alma ve kesilen akış durumlarını yönetebilirsin.',
      'AI özelliği kullanılamadığında uygulamanın nasıl davranacağını tasarlayabilirsin.',
    ],
    lesson: [
      {
        heading: 'Anahtar uygulamada tutulmaz',
        body:
          'Kullanıcının cihazına inen her uygulama paketi açılıp incelenebilir; koda gömülü, yapılandırma dosyasına konmuş veya karıştırılmış bir anahtar er geç çıkarılabilir. Keychain ve Keystore, kullanıcıya ait sırları cihazda korumak için tasarlanmıştır; uygulamayla birlikte herkese dağıttığın ortak bir sırrı saklamak için değil. Sızan bir LLM anahtarı, müşterinin hesabından kontrolsüz kullanım ve beklenmedik bir fatura anlamına gelir. Doğru desen, uygulamanın kendi backend’ine kullanıcı oturumuyla bağlanması ve LLM sağlayıcısıyla yalnızca backend’in konuşmasıdır.',
      },
      {
        heading: 'Backend proxy tasarımı',
        body:
          'Proxy kullanıcının oturumunu doğrular, kullanıcı başına rate limit ve kota uygular, girdi uzunluğunu sınırlar ve sağlayıcıya giden isteği kendisi oluşturur. Sistem prompt’u ve model seçimi sunucuda durduğu için uygulamanın yeni sürümünü mağazaya göndermeden davranışı iyileştirebilirsin. Mobilde kullanıcılar güncellemeyi geç yapar; bu yüzden proxy API’sini sürümle ve eski uygulama sürümlerinin de çalışmaya devam ettiğinden emin ol. Ek bir katman olarak isteğin gerçekten senin uygulamandan geldiğini doğrulamaya yardım eden platform hizmetlerini (iOS’ta App Attest, Android’de Play Integrity) değerlendirebilirsin, ama bunlar kullanıcı kimlik doğrulamasının yerine geçmez.',
      },
      {
        heading: 'Mobil ağın gerçekleri',
        body:
          'Mobil kullanıcı asansörde, tünelde veya zayıf bir bağlantıda olabilir; uzun süren bir LLM isteği bu koşullarda kolayca yarıda kalır. Yanıtı streaming ile parça parça göstermek bekleme hissini azaltır, ama akış kesildiğinde gelen kısmı koruyup kullanıcıya “yeniden dene” seçeneği sunmalısın. Uygulama arka plana alındığında işletim sistemi ağ işlemlerini kısıtlayabilir veya durdurabilir; uzun işlerde bu davranışı hesaba kat. Her isteğe makul bir timeout koy ve aynı isteğin tekrar gönderilmesi yan etki yaratmayacak şekilde tasarla.',
      },
      {
        heading: 'Offline ve kademeli düşüş',
        body:
          'AI özelliği kullanılamadığında uygulamanın geri kalanı çalışmaya devam etmelidir; buna kademeli düşüş (graceful degradation) denir. Bağlantı yokken kullanıcıya net bir mesaj göster, mümkünse isteği kuyruğa alıp bağlantı geldiğinde işle ve önceki yanıtları uygun şekilde önbellekte tut. Bazı görevlerde cihaz üstü bir model veya basit bir kural tabanlı çözüm offline yedek olabilir; bu konu ileri modüllerde ele alınıyor. Önbellekte tuttuğun yanıtlar kişisel veri içeriyorsa onları şifreli depolamayı unutma.',
      },
      {
        heading: 'Maliyet ve gözlem',
        body:
          'Mobil uygulamalar çok sayıda kullanıcıya hızla ulaşabilir; kullanıcı başına küçük görünen bir maliyet, ölçeklendiğinde ciddi bir kaleme dönüşür. Proxy’de her isteğin token kullanımını, gecikmesini ve hata durumunu uygulama sürümü ve özellik bazında kaydet. Kötüye kullanımı erken fark etmek için olağandışı kullanım desenlerine alarm kur. Bu metrikleri toplarken prompt ve yanıt içeriğini kişisel veriden arındırmadan loglama.',
      },
    ],
    exercise: {
      title: 'Proxy üzerinden çalışan bir özet özelliği',
      steps: [
        'Uygulamada metin özetleme gibi küçük bir AI özelliği seç ve sentetik test metinleri hazırla.',
        'Kullanıcı oturumunu doğrulayan, kota uygulayan ve sistem prompt’unu sunucuda tutan bir proxy endpoint’i yaz.',
        'Mobil istemcide streaming yanıtı göster; akış kesildiğinde kısmi yanıtı koruyup yeniden deneme seçeneği sun.',
        'Uçak modu, yavaş ağ ve arka plana alma senaryolarını simülatörde veya cihazda dene ve davranışı not et.',
        'Uygulama paketini inceleyerek içinde hiçbir LLM anahtarı veya sistem prompt’u bulunmadığını doğrula.',
      ],
      outcome: 'Anahtarsız istemci ve proxy’den oluşan, zayıf ağda ve offline durumda da öngörülebilir davranan bir AI özelliği.',
    },
    prompts: [
      {
        title: 'Mobil istemci katmanı',
        prompt:
          'Rol: Deneyimli bir [Swift/Kotlin/Dart] geliştiricisisin.\nGörev: Kendi backend’imizdeki [endpoint] adresine kullanıcı oturum token’ıyla istek atan ve yanıtı streaming olarak okuyan bir istemci katmanı yaz.\nGereksinimler: [N] saniye timeout, akış kesilirse o ana kadar gelen metni koruma, kullanıcı iptali, bağlantı yokken anlamlı bir hata tipi döndürme. İstemcide hiçbir LLM sağlayıcı anahtarı veya sistem prompt’u bulunmayacak.\nKullandığın platform API’lerinin hedef sürümde ([sürüm]) mevcut olduğundan emin ol, değilse belirt.',
      },
      {
        title: 'Durum ve hata tasarımı',
        prompt:
          'Mobil uygulamamızdaki [AI özelliği] için şu durumların her birinde kullanıcının ne göreceğini ve uygulamanın ne yapacağını tablo olarak öner: bağlantı yok, yavaş bağlantı, akış yarıda kesildi, kota aşıldı, sunucu hatası, uygulama arka plana alındı.\nHer satırda yeniden deneme davranışını ve kullanıcıya gösterilecek kısa Türkçe metni belirt.',
        tip: 'Tabloyu tasarımcı ve QA ile paylaşıp kabul kriterine dönüştür.',
      },
    ],
    pitfalls: [
      'Anahtarı karıştırarak veya Keychain/Keystore’a koyarak güvende olduğunu varsaymak.',
      'Sistem prompt’unu uygulamaya gömüp her değişiklik için mağaza güncellemesine mahkum olmak.',
      'Akış kesildiğinde kullanıcının o ana kadar gelen yanıtı kaybetmesine izin vermek.',
    ],
    resources: [
      { title: 'OWASP Mobile Top 10', type: 'okuma', url: 'https://owasp.org/www-project-mobile-top-10/' },
      { title: 'Ekip içi LLM proxy örneği', type: 'iç-kaynak', note: 'Backend ekibinle ortak bir proxy varsa onu kullan; yoksa AI Community kanalında örnek sor.' },
    ],
  },
  {
    id: 'mobile-04-on-device-ml',
    track: 'mobile',
    level: 2,
    title: 'Cihaz üstü ML: Core ML ve ML Kit ile hazır modeller',
    summary:
      'Metin tanıma, barkod okuma ve görüntü etiketleme gibi işleri veriyi cihazdan çıkarmadan yapan hazır çözümleri ve özel modelleri uygulamana entegre et.',
    durationMin: 120,
    goals: ['build-ai-features'],
    tags: ['on-device', 'mobile-ai', 'ml-basics'],
    outcomes: [
      'Bir özelliğin cihaz üstünde mi bulutta mı çalışması gerektiğine gerekçeli karar verebilirsin.',
      'Apple ve Google’ın hazır cihaz üstü ML çözümlerinden uygun olanı seçip entegre edebilirsin.',
      'Özel bir modeli mobil formata dönüştürme ve boyutunu küçültme adımlarını açıklayabilirsin.',
      'Cihaz üstü bir özelliği farklı cihazlarda doğruluk ve performans açısından test edebilirsin.',
    ],
    lesson: [
      {
        heading: 'Neden cihaz üstü?',
        body:
          'Cihaz üstü ML’de model kullanıcının telefonunda çalışır: veri cihazdan çıkmaz, ağ gerekmez, gecikme düşüktür ve istek başına sunucu maliyeti yoktur. Bu, kimlik belgesi veya fatura gibi hassas görüntülerle çalışan bankacılık ve sigorta uygulamaları için önemli bir avantajdır. Bedeli ise sınırlı model boyutu, cihazlar arası performans farkı, pil ve ısı tüketimi ve modeli güncellemenin bulut kadar kolay olmamasıdır. Doğru soru “cihaz mı, bulut mu?” değil, “bu görevde hangi gereksinim belirleyici?” sorusudur.',
      },
      {
        heading: 'Önce hazır çözümlere bak',
        body:
          'Birçok yaygın görev için model eğitmene gerek yoktur. Apple tarafında Vision framework’ü metin tanıma, barkod algılama ve görüntü analizi gibi yetenekler sunar; Natural Language ve Speech gibi framework’ler dil ve ses görevlerini kapsar. Google’ın ML Kit’i hem Android hem iOS için barkod tarama, metin tanıma, yüz algılama, görüntü etiketleme ve dil tanıma gibi hazır API’ler sağlar. Hangi özelliğin tamamen cihazda çalıştığını ve hangilerinin model indirmesi gerektirdiğini resmi dokümantasyondan kontrol et; bu ayrıntılar zamanla değişebilir.',
      },
      {
        heading: 'Özel model: dönüştür, küçült, ölç',
        body:
          'Hazır çözümler yetmediğinde kendi modelini kullanabilirsin: iOS için model Core ML formatına dönüştürülür (Apple’ın coremltools aracı bu iş içindir) ya da Create ML ile doğrudan eğitilir. Android ve çapraz platform projelerinde TensorFlow Lite (yeni adıyla LiteRT) formatı yaygındır. Quantization gibi teknikler model boyutunu ve çalışma süresini ciddi ölçüde azaltabilir, ama bir miktar doğruluk kaybına yol açabilir. Bu yüzden dönüştürmeden önce ve sonra aynı test setiyle doğruluğu ölçmeden modeli uygulamaya koyma.',
      },
      {
        heading: 'Uygulamaya entegrasyon',
        body:
          'Modeli uygulama açılırken değil, ilk ihtiyaç duyulduğunda yükle ve çıkarımı (inference) ana thread dışında çalıştır. Kamera akışında her kareyi işlemek yerine belirli aralıklarla kare seçmek pili ve ısınmayı azaltır. Modelin döndürdüğü güven değerlerine göre bir eşik belirle; eşiğin altındaki sonuçlarda kullanıcıdan onay iste veya manuel girişe yönlendir. Büyük modeller uygulama boyutunu şişirir; modeli ilk kullanımda indirme gibi seçenekleri ve bunun offline senaryoya etkisini değerlendir.',
      },
      {
        heading: 'Gerçek cihazda, gerçekçi veriyle doğrula',
        body:
          'Simülatörde veya üst segment bir telefonda iyi çalışan bir model, düşük segment bir Android cihazda yavaş kalabilir; hedef kitlenin kullandığı cihaz yelpazesinde test et. Türkçe karakterler, yerel belge formatları, farklı ışık koşulları ve buruşuk kağıt gibi gerçek kullanım koşullarını içeren bir test seti hazırla. Yüz görüntüsü gibi biyometrik veriler KVKK kapsamında özel nitelikli kişisel veridir; cihazda işlense bile saklama, loglama ve izin konularını hukuk ekibiyle netleştir. Test setinde gerçek müşteri belgeleri değil, sentetik veya kullanım izni alınmış örnekler kullan.',
      },
    ],
    exercise: {
      title: 'Cihaz üstü metin tanıma ile alan okuma',
      steps: [
        'Kişisel veri içermeyen 15–20 belge görüntüsü hazırla (ör. örnek fiş, ürün etiketi); farklı ışık ve açılarda çek.',
        'Platformunun hazır metin tanıma çözümüyle (Vision veya ML Kit) görüntülerden metni çıkaran bir demo ekran yaz.',
        'Çıkan metinden belirli bir alanı (ör. tarih veya toplam tutar) ayıklayan bir kural yaz ve her görüntü için doğru/yanlış sonucu kaydet.',
        'Güven değeri düşük sonuçlarda kullanıcıdan onay isteyen bir akış ekle.',
        'Demoyu en az bir düşük segment cihazda çalıştırıp süre ve doğruluk sonuçlarını tabloya dök.',
      ],
      outcome: 'Tamamen cihazda çalışan bir alan okuma prototipi ve cihaz ve koşul bazında ölçülmüş doğruluk ve süre tablosu.',
    },
    prompts: [
      {
        title: 'Hazır çözüm seçimi',
        prompt:
          'Rol: Mobil ML konusunda deneyimli bir geliştiricisin.\nBağlam: [iOS/Android/Flutter] uygulamamızda şu özelliği istiyoruz: [özellik tanımı]. Veri [hassasiyet düzeyi], kullanıcılar offline da olabilir, hedef cihazlar [cihaz yelpazesi].\nGörev: Bu iş için Apple ve Google’ın hazır cihaz üstü çözümlerinden hangilerinin uygun olabileceğini, cihaz üstü ve bulut seçeneklerinin artı ve eksileriyle birlikte karşılaştır.\nEmin olmadığın API ayrıntılarını belirt ve resmi dokümanda kontrol etmem gereken noktaları listele.',
      },
      {
        title: 'Entegrasyon iskeleti',
        prompt:
          'Aşağıdaki gereksinimlerle [Swift/Kotlin] kodu yaz: kamera akışından saniyede en fazla [N] kare al, [Vision/ML Kit] ile metin tanıma yap, işlemi ana thread dışında çalıştır, güven değeri [eşik] altındaki sonuçları ayrıca işaretle.\nKullandığın her API’nin hangi framework’e ait olduğunu yorum olarak yaz ki dokümandan doğrulayabileyim.',
        tip: 'API adlarını resmi dokümantasyonda doğrulamadan koda güvenme; bu alanda modeller sık yanılır.',
      },
    ],
    pitfalls: [
      'Hazır bir çözüm varken gereksiz yere özel model eğitmeye girişmek.',
      'Modeli yalnızca üst segment bir cihazda ve ideal görüntülerle test etmek.',
      'Cihazda işleniyor diye biyometrik veya kimlik verisinin saklama ve izin gereksinimlerini atlamak.',
    ],
    resources: [
      { title: 'Apple Machine Learning', type: 'okuma', url: 'https://developer.apple.com/machine-learning/' },
      { title: 'Google ML Kit', type: 'okuma', url: 'https://developers.google.com/ml-kit' },
    ],
  },
  {
    id: 'mobile-05-on-device-llm-hybrid',
    track: 'mobile',
    level: 3,
    title: 'Cihaz üstü LLM ve hibrit (cihaz + bulut) mimari',
    summary:
      'Küçük dil modellerini cihazda çalıştırmanın imkan ve sınırlarını öğren; görevleri maliyet, gizlilik ve kaliteye göre cihaz ile bulut arasında yönlendiren hibrit bir mimari tasarla.',
    durationMin: 180,
    goals: ['build-ai-features', 'lead-ai-projects'],
    tags: ['on-device', 'llmops', 'cost', 'mobile-ai'],
    outcomes: [
      'İşletim sistemine gömülü ve uygulamaya paketlenen cihaz üstü LLM seçeneklerini karşılaştırabilirsin.',
      'Hangi görevlerin küçük bir cihaz modeline uygun olduğunu ölçerek belirleyebilirsin.',
      'Görevleri cihaz ile bulut arasında yönlendiren, yedekli bir hibrit akış tasarlayabilirsin.',
      'Hibrit mimarinin maliyetini ve işletme gereksinimlerini müşteriye anlatabilirsin.',
    ],
    lesson: [
      {
        heading: 'Cihaz üstü LLM seçenekleri',
        body:
          'Cihazda dil modeli çalıştırmanın iki ana yolu var. Birincisi işletim sisteminin sunduğu yerleşik modellerdir: Apple’ın Foundation Models framework’ü ve Android’de Gemini Nano gibi modeller, uygulama boyutunu artırmadan küçük bir LLM’e erişim sağlar, ama yalnızca destekleyen cihaz ve işletim sistemi sürümlerinde çalışır. İkincisi, quantize edilmiş küçük bir açık modeli uygulamayla birlikte paketlemek veya ilk kullanımda indirmektir; bu daha fazla kontrol verir ama uygulama boyutu, bellek ve lisans yükü getirir. Hangi yolun hangi cihazlarda mümkün olduğunu güncel resmi dokümantasyondan kontrol et, çünkü bu alan çok hızlı değişiyor.',
      },
      {
        heading: 'Küçük modelden ne beklemeli',
        body:
          'Cihaz üstü modeller büyük bulut modellerinden çok daha küçüktür; bu yüzden geniş genel bilgi ve çok adımlı karmaşık akıl yürütme gerektiren işlerde zayıf kalırlar. Buna karşılık kısa metin özetleme, sınıflandırma, metinden alan çıkarma, yeniden yazma ve basit yapılandırılmış çıktı üretme gibi dar görevlerde işe yarayabilirler. Bağlam pencerelerinin küçük olması uzun belgeleri parçalamanı gerektirebilir. Türkçe performansı modelden modele değiştiği için kararı varsayımla değil, kendi görevin ve verinle yaptığın ölçümle ver.',
      },
      {
        heading: 'Hibrit yönlendirme',
        body:
          'Hibrit mimaride her istek için nerede çalışacağına bir yönlendirici karar verir. Basit kurallar çoğu zaman yeterlidir: hassas veri içeren veya offline yapılması gereken dar görevler cihazda, geniş bilgi veya uzun bağlam gerektirenler bulutta çalışır. Cihaz modeli o cihazda yoksa ya da çıktısı doğrulamadan geçemezse buluta, bağlantı yoksa cihaza düşen bir yedekleme yolu tasarla. Hassas bir veri buluta gidecekse bunu kullanıcıya açıkça anlat ve gerekiyorsa maskele; iki modelin farklı kalitede cevap verebileceğini de arayüzde hesaba kat.',
      },
      {
        heading: 'Maliyet ve performans dengesi',
        body:
          'Bulut modelinde maliyet kullanımla doğrusal artar: aktif kullanıcı sayısı, kullanıcı başına istek ve istek başına token sayısının çarpımı aylık faturayı belirler. Cihaz üstü modelde istek başına sunucu maliyeti yoktur, ama geliştirme ve test eforu, uygulama boyutu, pil tüketimi ve desteklenmeyen cihazlar için ayrı bir yolun bakımı gibi gizli maliyetler vardır. Kararı bir birim ekonomi tablosuyla ver: her senaryoda bulut maliyetini, cihazda karşılanabilecek istek oranını ve kalite farkını yan yana koy. Bu tablo, müşteriyle mimari kararı konuşurken en ikna edici araçlardan biridir.',
      },
      {
        heading: 'Hibrit sistemi işletmek',
        body:
          'İşletim sistemine gömülü modeller OS güncellemeleriyle değişebilir; aynı prompt dünkü kalitede çalışmayabilir. Bu yüzden prompt’larını sürümle ve aynı değerlendirme setini hem cihaz modelinde hem bulut modelinde düzenli olarak çalıştır. Yönlendirme eşiklerini uygulamaya sabit gömmek yerine uzaktan yapılandırmayla yönet; böylece mağaza güncellemesi beklemeden ayar yapabilirsin. Telemetride hangi isteğin nerede çalıştığını, süresini ve başarı durumunu topla, ama kullanıcı içeriğini toplama.',
      },
    ],
    exercise: {
      title: 'Bir özellik için hibrit karar dosyası',
      steps: [
        'Saha personelinin notlarını özetleme gibi, hem gizlilik hem offline ihtiyacı olan bir özellik seç.',
        'Sentetik verilerle 30 örnekten oluşan bir değerlendirme seti ve basit bir puanlama ölçütü hazırla.',
        'Seti erişebildiğin bir cihaz üstü modelde ve şirketin onayladığı bir bulut modelinde çalıştırıp kaliteyi ve süreyi karşılaştır.',
        'Hangi isteklerin cihazda, hangilerinin bulutta çalışacağını ve yedekleme yolunu gösteren bir yönlendirme tablosu yaz.',
        'Varsayımsal kullanıcı ve istek sayılarıyla yalnızca bulut ve hibrit senaryoları için aylık maliyet karşılaştırması hazırla.',
      ],
      outcome: 'Ölçümlere dayalı bir yönlendirme tablosu, maliyet karşılaştırması ve müşteriye sunulabilecek bir mimari karar dosyası.',
    },
    prompts: [
      {
        title: 'Yönlendirme kuralları',
        prompt:
          'Rol: Mobil ve AI mimarisinde deneyimli bir çözüm mimarısın.\nBağlam: [özellik tanımı]. Kullanıcılar [offline olabilir / hassas veri işliyor]. Cihaz modeli: [model veya OS özelliği]. Bulut modeli: [model].\nÖlçüm sonuçlarımız: [görev bazında kalite ve süre özetleri].\nGörev: Bu sonuçlara dayanarak istekleri cihaz ile bulut arasında yönlendiren kuralları tablo olarak öner: koşul, hedef, yedekleme yolu, kullanıcıya gösterilecek bilgi.\nVarsayımlarını ayrı bir başlık altında listele.',
      },
      {
        title: 'Birim ekonomi tablosu',
        prompt:
          'Aşağıdaki varsayımlarla yalnızca bulut ve hibrit mimari için aylık maliyet karşılaştırması yap: aktif kullanıcı [sayı], kullanıcı başı günlük istek [sayı], ortalama girdi/çıktı token [sayı], token birim fiyatı [fiyat], hibritte cihazda karşılanan istek oranı [oran].\nHesabı adım adım göster ve sonucu en çok etkileyen iki varsayımı belirt.',
        tip: 'Fiyatları sağlayıcının güncel fiyat sayfasından al; modelin bildiği fiyatlar eski olabilir.',
      },
    ],
    pitfalls: [
      'Cihaz modelinin her kullanıcıda mevcut olduğunu varsayıp desteklemeyen cihazlar için yol tasarlamamak.',
      'Küçük modelin Türkçe kalitesini ölçmeden bulut modeliyle aynı sonucu vereceğini varsaymak.',
      'Yalnızca token maliyetine bakıp cihaz üstü yolun geliştirme, test ve bakım maliyetini hesaba katmamak.',
    ],
    resources: [
      { title: 'Apple Machine Learning', type: 'okuma', url: 'https://developer.apple.com/machine-learning/' },
      { title: 'Google ML Kit', type: 'okuma', url: 'https://developers.google.com/ml-kit' },
      { title: 'Hibrit mimari karar dosyası örnekleri', type: 'iç-kaynak', note: 'Hazırladığın dosyayı AI Community kanalında mimarlarla paylaşıp geri bildirim iste.' },
    ],
  },
  {
    id: 'mobile-06-privacy-kvkk-store-policies',
    track: 'mobile',
    level: 3,
    title: 'Mobil AI özelliklerinde gizlilik, KVKK ve mağaza politikaları',
    summary:
      'Bir mobil AI özelliğinin veri akışını haritala, veriyi en aza indir, KVKK ve mağaza beyanlarını baştan planla ve mobile özgü güvenlik risklerini kapat.',
    durationMin: 120,
    goals: ['responsible-ai', 'lead-ai-projects'],
    tags: ['responsible-ai', 'llm-security', 'mobile-ai'],
    outcomes: [
      'Bir AI özelliğinde cihazdan çıkan verinin akışını uçtan uca haritalayabilirsin.',
      'Maskeleme ve cihaz üstü ön işlemeyle buluta giden veriyi en aza indirebilirsin.',
      'KVKK ve mağaza politikaları açısından netleştirilmesi gereken soruları proje başında sorabilirsin.',
      'Mobil AI özelliklerine özgü güvenlik risklerini tanıyıp önlem önerebilirsin.',
    ],
    lesson: [
      {
        heading: 'Önce veri akışını çiz',
        body:
          'Bir AI özelliğinin gizlilik değerlendirmesi verinin yolculuğunu çizmekle başlar: hangi veri (metin, ses, fotoğraf, konum) toplanıyor, cihazdan çıkıyor mu, hangi sunuculardan geçiyor ve LLM sağlayıcısı veriyi ne kadar süre saklıyor. Sağlayıcı sözleşmesinde verinin model eğitiminde kullanılıp kullanılmadığı ve hangi bölgede işlendiği mutlaka kontrol edilmeli. KVKK; aydınlatma yükümlülüğü, belirli durumlarda açık rıza ve yurt dışına veri aktarımı konularında kurallar içerir, bu yüzden bulut sağlayıcısının sunucularının nerede olduğu önemlidir. Bu modül hukuki danışmanlık değildir; somut kararları müşterinin ve şirketin hukuk ve veri koruma sorumlularıyla birlikte ver.',
      },
      {
        heading: 'Veriyi en aza indir',
        body:
          'En güvenli veri, hiç gönderilmeyen veridir. Görev için gerçekten gerekli alanları belirle ve buluta göndermeden önce ad, TC kimlik numarası, IBAN ve telefon gibi kişisel verileri cihazda maskele veya yer tutucularla değiştir. Metin tanıma veya sınıflandırma gibi ön işlemleri cihazda yapıp buluta yalnızca gerekli özeti göndermek riski ciddi ölçüde azaltır. Sağlık ve biyometrik veri gibi özel nitelikli kişisel veriler için daha sıkı kurallar geçerlidir; bu tür veriler söz konusuysa tasarımı en baştan buna göre kur.',
      },
      {
        heading: 'Mağaza politikaları ve beyanlar',
        body:
          'App Store ve Google Play, uygulamanın hangi verileri topladığını ve üçüncü taraflarla paylaştığını mağaza sayfasında beyan etmeni ister: Apple’da App Privacy bilgileri, Google Play’de Data safety bölümü. Kullanıcı verisini bir LLM sağlayıcısına göndermek de bir veri paylaşımıdır; beyanların ve uygulama içi açıklamaların bununla tutarlı olmalı ve gerektiğinde kullanıcıdan izin alınmalıdır. Üretken AI içeren uygulamalar için mağazaların içerik ve kullanıcı raporlama konusunda ek beklentileri olabilir. Politikalar sık güncellendiği için yayından önce güncel yönergeleri oku ve inceleme ekibine özelliği açıklayan notlar hazırla.',
      },
      {
        heading: 'Mobile özgü güvenlik riskleri',
        body:
          'Mobilde prompt injection farklı kapılardan gelebilir: başka bir uygulamadan paylaşılan metin, kamerayla taranan bir belge, uygulama içinde açılan bir web içeriği. Model çıktısı uygulama içinde bir aksiyona (derin link açma, form doldurma, mesaj gönderme) dönüşüyorsa bu aksiyonları izinli bir listeyle sınırla ve kritik olanlarda kullanıcı onayı iste. Sohbet geçmişi ve önbellekteki yanıtlar cihazda şifreli saklanmalı, uygulama arka plana alındığında sistemin aldığı anlık görüntüde hassas içerik görünmemelidir. Hassas veriyi asla uygulama loglarına yazma.',
      },
      {
        heading: 'Uyumu sprint işine dönüştür',
        body:
          'Gizlilik ve uyum, yayından önceki son hafta yapılan bir kontrol olarak kalırsa ya mağaza reddiyle ya da pahalı bir yeniden tasarımla sonuçlanabilir. Proje başında veri akışını, hukuki dayanakları ve mağaza beyanlarını konuşan kısa bir değerlendirme yap ve bir veri koruma etki değerlendirmesi gerekip gerekmediğini veri koruma sorumlusuyla netleştir. Maskeleme, izin ekranı ve beyan güncellemesi gibi işleri backlog’a ayrı maddeler ve kabul kriterleri olarak ekle. Hangi kararın kimin sorumluluğunda olduğunu müşteriyle yazılı hale getirmek, danışmanlık projelerinde özellikle önemlidir.',
      },
    ],
    exercise: {
      title: 'Bir AI özelliği için gizlilik ve uyum paketi',
      steps: [
        'Mobil uygulamada kullanıcının fotoğraf veya metin gönderdiği bir AI özelliği seç (mevcut ya da planlanan).',
        'Verinin cihazdan sağlayıcıya ve geri dönüşüne kadar yolculuğunu gösteren bir veri akış diyagramı çiz; saklama süresi ve işlendiği bölge bilinmiyorsa soru olarak işaretle.',
        'Buluta gitmeden önce maskelenmesi gereken alanları belirle ve sentetik verilerle çalışan basit bir maskeleme fonksiyonu yaz.',
        'App Store ve Google Play beyanlarında güncellenmesi gereken maddeleri ve uygulama içi açıklama metnini taslak olarak hazırla.',
        'Hukuk, veri koruma ve müşteri tarafına sorulacak açık soruları içeren bir kontrol listesi oluştur.',
      ],
      outcome: 'Veri akış diyagramı, maskeleme fonksiyonu, beyan taslakları ve paydaşlarla netleştirilecek bir uyum kontrol listesi.',
    },
    prompts: [
      {
        title: 'Veri akışı ve risk analizi',
        prompt:
          'Rol: Mobil uygulamalarda gizlilik ve güvenlik konusunda deneyimli bir çözüm mimarısın.\nBağlam: [AI özelliğinin tanımı]. Toplanan veri: [veri türleri]. Akış: [cihaz → backend → LLM sağlayıcısı].\nGörev: 1) Veri akışındaki gizlilik ve güvenlik risklerini listele. 2) Her risk için veriyi en aza indirme veya koruma önlemi öner. 3) Hukuk ve veri koruma sorumlusuyla netleştirilmesi gereken soruları ayrı listele.\nHukuki yorum yapma; yalnızca sorulması gereken soruları belirt.',
      },
      {
        title: 'Kullanıcıya açıklama metni',
        prompt:
          'Aşağıdaki AI özelliği için uygulama içinde gösterilecek kısa bir Türkçe açıklama metni yaz: [özellik ve veri akışı özeti].\nMetin; hangi verinin nereye gönderildiğini, ne amaçla kullanıldığını ve kullanıcının nasıl vazgeçebileceğini sade bir dille anlatsın ve en fazla 60 kelime olsun.\nBu metin hukuk ekibinin onayından geçecek bir taslaktır; kesin hukuki ifadeler kullanma.',
        tip: 'Metni mağaza beyanlarıyla yan yana koyup tutarlı olduğunu kontrol et.',
      },
    ],
    pitfalls: [
      'Gizlilik ve mağaza beyanlarını yayından önceki son güne bırakmak.',
      'LLM sağlayıcısının veriyi saklama ve eğitimde kullanma koşullarını kontrol etmeden kişisel veri göndermek.',
      'Model çıktısının tetiklediği uygulama içi aksiyonları sınırlamadan ve kullanıcı onayı almadan çalıştırmak.',
    ],
    resources: [
      { title: 'App Store Review Guidelines', type: 'okuma', url: 'https://developer.apple.com/app-store/review/guidelines/' },
      { title: 'Kişisel Verileri Koruma Kurumu (KVKK)', type: 'okuma', url: 'https://www.kvkk.gov.tr/' },
      { title: 'Google Play geliştirici politikaları ve Data safety rehberi', type: 'iç-kaynak', note: 'Güncel metne Play Console içindeki politika merkezinden ulaş.' },
    ],
  },
];
