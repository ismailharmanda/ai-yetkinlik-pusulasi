import type { Module } from '../types';

// QA / Test Mühendisi rotası: manuel testten otomasyona geçenleri ve LLM tabanlı sistemleri test edenleri kapsar.

export const QA_MODULES: Module[] = [
  {
    id: 'qa-01-test-senaryosu-tasarimi',
    track: 'qa',
    level: 1,
    title: 'AI ile test senaryosu tasarımı: gereksinimden senaryoya',
    summary:
      'User story ve kabul kriterlerinden AI yardımıyla pozitif, negatif ve sınır değer senaryoları çıkarmayı öğren; modelin önerdiği listeyi kendi test tasarım bilginle süzüp eksiklerini tamamla.',
    durationMin: 90,
    goals: ['quality', 'productivity'],
    tags: ['testing-ai', 'requirements'],
    outcomes: [
      'Bir user story’yi ve kabul kriterlerini AI’a test tasarımı için doğru bağlamla verebilirsin.',
      'Denklik sınıfları ve sınır değer analizini prompt’a yerleştirip sistematik bir senaryo listesi alabilirsin.',
      'AI’ın önerdiği senaryolarda eksik, tekrar eden veya gereksinimde karşılığı olmayanları ayıklayabilirsin.',
      'Senaryoları ekibin test yönetim aracına uygun tablo veya Gherkin formatında çıkarabilirsin.',
    ],
    lesson: [
      {
        heading: 'AI test tasarımcısı değil, hızlı bir taslakçıdır',
        body:
          'AI bir gereksinimden dakikalar içinde onlarca senaryo çıkarabilir; ama hangi senaryonun müşteri için kritik olduğunu, hangi akışın canlıda en çok kırıldığını bilmez. Senin işin bu ham listeyi risk ve önceliğe göre süzmektir. Manuel testten geliyorsan bu iyi haber: alan bilgin ve kullanıcı gözün, AI’ın en zayıf olduğu yeri tamamlar. AI’ı boş sayfa sendromunu kıran bir başlangıç noktası olarak düşün.',
      },
      {
        heading: 'Girdinin kalitesi senaryonun kalitesidir',
        body:
          'Modele yalnızca “login ekranı için test yaz” dersen genel geçer bir liste alırsın. User story’yi, kabul kriterlerini, iş kurallarını (“şifre üç kez yanlış girilirse hesap 15 dakika kilitlenir” gibi) ve platform bilgisini birlikte ver. Gereksinimde belirsiz kalan yerleri ayrıca listelemesini iste; bu liste analistle konuşman gereken soruların taslağıdır. Müşteriye ait dokümanı yalnızca şirketin onayladığı araçlara yapıştır, gerekirse kurum ve kişi adlarını çıkar.',
      },
      {
        heading: 'Teknikleri prompt’a sen getir',
        body:
          'Denklik sınıfları, sınır değer analizi, karar tablosu ve durum geçişi gibi klasik test tasarım tekniklerini adıyla iste. Örneğin “havale tutarı 1 ile 50.000 TL arasında olmalı” kuralı için 0, 1, 50.000 ve 50.001 değerlerini, ayrıca negatif, ondalıklı ve boş girdiyi kapsayan senaryolar beklemelisin. Modelden her senaryonun hangi tekniğe ve hangi kabul kriterine dayandığını yazmasını istersen izlenebilirlik kendiliğinden oluşur. Gerekçesi olmayan senaryo ya gereksizdir ya da gereksinimde bir boşluğa işaret eder.',
      },
      {
        heading: 'Çıktıyı gözden geçirme kontrol listesi',
        body:
          'AI listesini aldıktan sonra üç soru sor: her kabul kriterinin en az bir pozitif ve bir negatif senaryosu var mı, birbirinin kopyası olan senaryolar var mı, gereksinimde hiç geçmeyen bir davranış uydurulmuş mu? Modelin kendinden emin yazdığı bir beklenen sonuç, aslında gereksinimde tanımlı olmayabilir; bunu analistle netleştirmeden test tabanına alma. Son olarak senaryoları risk ve iş etkisine göre önceliklendir ve regresyon setine girecek olanları işaretle.',
      },
      {
        heading: 'Formatı ekibine göre seç',
        body:
          'Senaryoları ekibin kullandığı test yönetim aracına aktarılabilecek bir yapıda iste: ID, başlık, ön koşul, adımlar, beklenen sonuç, öncelik. Ekip BDD kullanıyorsa Gherkin (Given/When/Then) formatı hem analist hem otomasyon mühendisi için ortak bir dil olur. Tutarlı bir format, ileride bu senaryoları otomasyona çevirirken de işini kolaylaştırır.',
      },
    ],
    exercise: {
      title: 'Bir user story’den senaryo seti çıkar',
      steps: [
        'Mevcut sprintten kabul kriterleri yazılmış bir user story seç; müşteri adı veya kişisel veri içeriyorsa anonimleştir.',
        'Önce tek cümlelik bir prompt ile senaryo iste ve çıktıyı kaydet.',
        'Ardından story, kabul kriterleri, iş kuralları ve istenen teknikleri içeren yapılandırılmış prompt’u kullan.',
        'İki listeyi karşılaştır; tekrar eden, uydurma ve eksik senaryoları işaretle, eksikleri kendin ekle.',
        'Modelin listelediği belirsizlikleri analiste götürülecek bir soru listesine dönüştür.',
      ],
      outcome: 'Kabul kriterlerine izlenebilir, önceliklendirilmiş bir senaryo seti ve analist için bir soru listesi.',
    },
    prompts: [
      {
        title: 'Gereksinimden test senaryosu',
        prompt:
          'Rol: Kıdemli bir test mühendisisin.\nBağlam: [proje alanı, ör. mobil bankacılık] projesinde aşağıdaki user story test edilecek.\nUser story: [story]\nKabul kriterleri: [kriterler]\nİş kuralları: [kurallar]\nGörev: Denklik sınıfları ve sınır değer analizi kullanarak pozitif, negatif ve sınır senaryoları çıkar.\nFormat: Tablo; sütunlar: ID, başlık, ön koşul, adımlar, beklenen sonuç, öncelik, dayandığı kriter, teknik.\nEn sonda gereksinimde belirsiz bulduğun noktaları ayrı bir liste olarak yaz; bunlar için beklenen sonuç uydurma.',
        tip: 'Beklenen sonucu gereksinimde olmayan senaryolar çoğu zaman analistle konuşulması gereken bir boşluktur.',
      },
      {
        title: 'Sınır değer odaklı ek tur',
        prompt:
          'Aşağıdaki alan kuralları için yalnızca sınır değer ve geçersiz girdi senaryoları üret: [alan adı, tip, min, max, zorunlu mu].\nHer alan için sınırın hemen altı, sınırın kendisi ve hemen üstü değerlerini ayrı satırlarda göster.\nBoş, çok uzun, özel karakterli ve yanlış tipte girdileri de ekle.',
      },
    ],
    pitfalls: [
      'AI’ın ürettiği senaryo sayısını kalite sanmak; uzun bir listenin önemli bir kısmı birbirinin kopyası olabilir.',
      'Gereksinimde tanımlı olmayan beklenen sonuçları doğrulamadan test tabanına almak.',
      'Müşteri dokümanını, ekran görüntülerini veya gerçek kullanıcı bilgilerini onaysız araçlara yapıştırmak.',
    ],
    resources: [
      { title: 'ISTQB (test tasarım teknikleri ve Foundation Level müfredatı)', type: 'okuma', url: 'https://www.istqb.org/' },
      { title: 'Projenin test stratejisi dokümanı', type: 'iç-kaynak', note: 'Senaryo formatı ve öncelik tanımları için proje QA liderine danış.' },
    ],
  },
  {
    id: 'qa-02-test-verisi-uretimi',
    track: 'qa',
    level: 1,
    title: 'AI ile test verisi üretimi: sentetik veri, gerçek müşteri verisi asla',
    summary:
      'Gerçekçi ama tamamen sentetik test verisi üretmek için AI’ı kullanmayı öğren; format kurallarını, ilişkili kayıtları ve uç durumları kapsayan veri setleri hazırla, gerçek müşteri verisini asla prompt’a koyma.',
    durationMin: 75,
    goals: ['quality', 'responsible-ai'],
    tags: ['testing-ai', 'responsible-ai'],
    outcomes: [
      'Test verisi ihtiyacını alan, format ve iş kuralı olarak tanımlayıp AI’dan sentetik veri isteyebilirsin.',
      'Uç durumları ve geçersiz kayıtları bilinçli olarak veri setine ekleyebilirsin.',
      'Büyük hacimli veri için AI’a satır değil, veri üreten bir script yazdırmayı tercih edebilirsin.',
      'Gerçek müşteri verisinin neden test amacıyla AI araçlarına girmeyeceğini ekibine açıklayabilirsin.',
    ],
    lesson: [
      {
        heading: 'Neden gerçek veri asla',
        body:
          'Bankacılık, sigorta ya da kamu projelerinde test ortamına canlıdan veri kopyalamak hem KVKK hem müşteri sözleşmesi açısından ciddi bir risktir. Bu veriyi bir AI aracına yapıştırmak riski katlar, çünkü veri şirketin kontrolü dışındaki bir sisteme gidebilir. Kural basit: gerçek kişi, hesap, poliçe veya araç bilgisi prompt’a girmez; maskelenmiş olsa bile şirket politikası ve proje onayı olmadan kullanılmaz. AI’ın asıl değeri, bu ihtiyacı tamamen sentetik veriyle karşılamanı sağlamasıdır.',
      },
      {
        heading: 'Veri ihtiyacını tarif et, gerçek örnek verme',
        body:
          'Modele gerçek bir kaydı örnek olarak vermek yerine şemayı ve kuralları tarif et: alan adları, tipleri, uzunlukları, zorunluluk, değer aralıkları ve alanlar arası ilişkiler. “Poliçe bitiş tarihi başlangıçtan sonra olmalı, prim tutarı teminat tipine göre değişmeli” gibi kurallar verinin gerçekçi olmasını sağlar. Kimlik numarası, IBAN veya kart numarası gibi kurallı alanlarda format doğrulamasını geçen ama hiçbir gerçek kişiyle ilişkilendirilmemiş değerler gerekir. Ödeme sağlayıcılarının yayımladığı test kart numaraları ya da projenin tanımladığı test aralıkları tam olarak bu iş için vardır.',
      },
      {
        heading: 'Uç durumlar veri setinin en değerli kısmıdır',
        body:
          'Mutlu yol verisi kolay bulunur; hataları yakalayan ise sınırda ve kural dışı kayıtlardır. AI’dan Türkçe karakter içeren isimler (Ğ, Ş, İ), çok uzun adresler, aynı gün doğmuş iki müşteri, sıfır bakiyeli hesap ve geçmiş tarihli poliçe gibi kayıtları bilinçli olarak eklemesini iste. Her uç kaydın yanına neyi test ettiğini açıklayan bir not sütunu koydur. Böylece veri seti aynı zamanda bir test belgesine dönüşür.',
      },
      {
        heading: 'Hacim gerekiyorsa script yazdır',
        body:
          'Birkaç düzine kayıt için doğrudan tablo istemek yeterlidir; ama performans testi veya binlerce kayıt gerektiğinde modelden satır üretmesini istemek hem yavaş hem tutarsızdır. Bunun yerine Python, SQL veya projenin kullandığı dilde bir veri üretici script yazdır. Kuralları kodda görürsün, tekrar çalıştırabilirsin ve aynı seed ile aynı veriyi yeniden üretebilirsin. Script’i çalıştırmadan önce oku ve küçük bir örnekle çıktıyı doğrula.',
      },
      {
        heading: 'Üretilen veriyi doğrula ve versiyonla',
        body:
          'AI tarafından üretilen veri kurallara uyuyor gibi görünse de sessizce hata içerebilir: tekrarlanan ID’ler, ilişkisi kopuk yabancı anahtarlar, toplamı tutmayan tutarlar. Veriyi yüklemeden önce basit kontroller çalıştır ya da şema doğrulamasından geçir. Veri setini ve onu üreten prompt’u ya da script’i versiyonla; regresyonda aynı veriye geri dönebilmek otomasyonun temelidir.',
      },
    ],
    exercise: {
      title: 'Bir ekran için sentetik veri seti hazırla',
      steps: [
        'Test ettiğin bir form veya API için alanları, tipleri ve iş kurallarını gerçek veri kullanmadan bir tabloya yaz.',
        'AI’dan bu kurallara uyan 20 geçerli ve 10 geçersiz kayıt iste; geçersizlerin neyi test ettiğini not sütununda açıklat.',
        'Aynı kurallarla, seed değeri alan ve istenen sayıda kayıt üreten bir script yazdır.',
        'Script çıktısında tekrar eden ID, kopuk ilişki ve kural ihlali olup olmadığını kontrol et.',
        'Veri setini, script’i ve prompt’u proje deposundaki test verisi klasörüne ekle.',
      ],
      outcome: 'Tekrar üretilebilir, tamamen sentetik ve uç durumları belgelenmiş bir test veri seti.',
    },
    prompts: [
      {
        title: 'Kurallardan sentetik veri',
        prompt:
          'Aşağıdaki şemaya uyan tamamen sentetik test verisi üret. Gerçek kişi, şirket veya hesap bilgisi kullanma; isimler açıkça kurgusal olsun.\nŞema: [alan adı, tip, uzunluk, zorunlu mu, değer aralığı]\nİş kuralları: [alanlar arası kurallar]\nİstenen: [N] geçerli kayıt ve [M] geçersiz kayıt.\nFormat: CSV; son sütun “amaç” olsun ve her kaydın neyi test ettiğini kısaca açıklasın.\nTürkçe karakterli isimler, sınır değerler ve boş alan durumları mutlaka bulunsun.',
      },
      {
        title: 'Veri üretici script',
        prompt:
          'Yukarıdaki şema ve kurallar için [dil, ör. Python] ile bir test verisi üretici yaz.\nParametre olarak kayıt sayısı ve seed alsın, aynı seed ile aynı çıktıyı üretsin.\nKuralları ayrı fonksiyonlarda topla ve her biri için kısa bir doğrulama ekle.\nHarici kütüphane gerekiyorsa önce hangisini neden önerdiğini yaz.',
        tip: 'Script’i önce 10 kayıtla çalıştırıp çıktıyı gözle kontrol et.',
      },
    ],
    pitfalls: [
      '“Sadece birkaç satır” diyerek canlı veriden kopyalanmış kayıtları prompt’a örnek olarak koymak.',
      'Yalnızca mutlu yol verisi üretip hataları yakalayacak uç kayıtları atlamak.',
      'AI’ın ürettiği kimlik numarası veya IBAN gibi kurallı alanların formatını doğrulamadan kullanmak.',
    ],
    resources: [
      { title: 'KVKK resmi sitesi', type: 'okuma', url: 'https://www.kvkk.gov.tr/', note: 'Kişisel veri tanımı ve temel ilkeler için.' },
      { title: 'Şirket AI kullanım ve veri sınıflandırma politikası', type: 'iç-kaynak', note: 'Hangi verinin hangi araca girebileceğini belirler; güncel sürümü için bilgi güvenliği ekibine danış.' },
    ],
  },
  {
    id: 'qa-03-playwright-otomasyon',
    track: 'qa',
    level: 2,
    title: 'Playwright/Selenium otomasyonunu AI ile yazmak ve bakımını yapmak',
    summary:
      'Manuel senaryoları AI desteğiyle sürdürülebilir otomasyon koduna çevirmeyi; dayanıklı locator seçmeyi, page object yapısını korumayı ve flaky testlerin kök nedenini AI ile birlikte bulmayı öğren.',
    durationMin: 150,
    goals: ['quality', 'productivity'],
    tags: ['test-automation', 'ai-coding'],
    outcomes: [
      'Manuel bir senaryoyu, projenin mevcut yapısına uyan otomasyon koduna AI ile dönüştürebilirsin.',
      'AI’ın önerdiği locator’ları kırılganlık açısından değerlendirip daha dayanıklı olanlarla değiştirebilirsin.',
      'Flaky bir testin hata çıktısını ve kodunu AI’a vererek olası nedenleri sistematik biçimde eleyebilirsin.',
      'AI’ın ürettiği test kodunu, uygulama kodunu incelediğin özenle gözden geçirebilirsin.',
    ],
    lesson: [
      {
        heading: 'Önce bağlam: projenin otomasyon iskeleti',
        body:
          'AI boş bir sayfaya test yazdığında genellikle tek dosyalık, sabit beklemeli ve tekrar eden bir kod üretir. Bunun yerine mevcut bir page object sınıfını, ortak yardımcı fonksiyonları ve örnek bir testi bağlam olarak ver; modelden aynı yapıyı izlemesini iste. Kod asistanı IDE içinde çalışıyorsa ilgili dosyaları referans göstermek aynı işi görür. Manuelden otomasyona geçiyorsan, AI’dan ürettiği her satırı açıklamasını istemek hızlı öğrenmenin iyi bir yoludur.',
      },
      {
        heading: 'Locator seçimi: AI’ın en sık hata yaptığı yer',
        body:
          'Modeller sıklıkla uzun CSS zincirleri veya index’e dayalı XPath önerir; bunlar ilk arayüz değişikliğinde kırılır. Rol ve erişilebilir isim tabanlı seçiciler, görünür metin ya da ekibin anlaştığı test kimliği öznitelikleri genellikle daha dayanıklıdır. Prompt’a locator önceliğini açıkça yaz ve modelden her locator için neden onu seçtiğini belirtmesini iste. Geliştiricilerle bir test kimliği konvansiyonu üzerinde anlaşmak, AI’dan bağımsız olarak otomasyonun en iyi yatırımlarından biridir.',
      },
      {
        heading: 'Beklemeler ve flaky testler',
        body:
          'Flaky testlerin yaygın nedenleri zamanlama, test sırası bağımlılığı, paylaşılan test verisi ve ortam kararsızlığıdır. AI’dan sabit süreli bekleme yerine koşula bağlı bekleme kullanmasını iste; Playwright gibi araçların otomatik bekleme davranışıyla çakışan gereksiz beklemeleri de temizletebilirsin. Flaky bir testi analiz ettirirken test kodunu, hata mesajını, stack trace’i ve mümkünse başarılı ile başarısız koşu arasındaki farkı birlikte ver. Modelin önerisi bir hipotezdir; testi tekrar tekrar koşturarak doğrulamadan “düzeldi” deme.',
      },
      {
        heading: 'Bakım: kırılan testleri AI ile onarmak',
        body:
          'Arayüz değiştiğinde onlarca test aynı anda kırılabilir. Hata çıktısını ve yeni DOM parçasını AI’a vererek locator güncellemesi önermesini isteyebilirsin; ama değişikliği page object katmanında, tek bir yerde yapmasını şart koş. Testin kırılma nedeni gerçek bir hata da olabilir, bu yüzden AI’ın testi geçirmek için beklenen sonucu değiştirmesine asla izin verme. Her onarımı normal kod incelemesinden geçir.',
      },
      {
        heading: 'AI’ın ürettiği test kodunu incelemek',
        body:
          'Test kodu da üretim kodu kadar bakım ister. İncelemede şunlara bak: assertion gerçekten iş kuralını doğruluyor mu, test kendi verisini hazırlayıp temizliyor mu, gizli bilgi veya ortam adresi koda gömülmüş mü? Gerçek kullanıcı akışı yerine her şeyi mock’layan ve bu yüzden aslında hiçbir şeyi test etmeyen kodlara dikkat et. Şüphelendiğin bir testi, beklenen sonucu bilinçli olarak bozup kırmızıya düştüğünü görerek doğrula.',
      },
    ],
    exercise: {
      title: 'Manuel bir regresyon senaryosunu otomasyona taşı',
      steps: [
        'Regresyon setinden sık koşulan, 5–8 adımlık bir manuel senaryo seç.',
        'Projedeki bir page object sınıfını ve örnek bir testi bağlam olarak vererek AI’dan aynı yapıda test kodu iste.',
        'Önerilen locator’ları gözden geçir; kırılgan olanları rol, metin veya test kimliği tabanlı seçicilerle değiştir.',
        'Testi art arda en az 10 kez koştur; flaky davranış görürsen hata çıktısıyla birlikte AI’a analiz ettir ve hipotezi doğrula.',
        'Beklenen sonucu bilinçli olarak bozup testin gerçekten kırıldığını gör, sonra kodu merge request ile incelemeye aç.',
      ],
      outcome: 'Projenin yapısına uyan, dayanıklı locator’lar kullanan ve kırıldığında anlamlı hata veren bir otomasyon testi.',
    },
    prompts: [
      {
        title: 'Manuel senaryodan otomasyon kodu',
        prompt:
          'Rol: [Playwright / Selenium] ile [dil] kullanan kıdemli bir test otomasyon mühendisisin.\nBağlam: Aşağıda projedeki mevcut page object örneği ve bir test var; aynı yapıyı, isimlendirmeyi ve yardımcı fonksiyonları kullan.\n[page object kodu]\n[örnek test]\nGörev: Şu manuel senaryoyu otomasyona çevir: [adımlar ve beklenen sonuçlar]\nKurallar: Sabit süreli bekleme kullanma. Locator önceliği: rol ve erişilebilir isim, sonra test kimliği, en son metin. Yeni locator’ları page object’e ekle.\nFormat: Önce değişecek dosyaların listesi, sonra kod, en sonda her locator için tek cümlelik gerekçe.',
      },
      {
        title: 'Flaky test analizi',
        prompt:
          'Aşağıdaki test aralıklı olarak başarısız oluyor.\nTest kodu: [kod]\nHata çıktısı ve stack trace: [çıktı]\nOrtam: [CI / lokal, paralel koşu var mı]\nOlası nedenleri olasılık sırasına göre listele. Her biri için bunu doğrulamak üzere yapabileceğim somut bir deneyi ve olası düzeltmeyi yaz. Kesin olmadığın yerde tahmin olduğunu belirt.',
        tip: 'Gizli bilgileri, ortam adreslerini ve test kullanıcı şifrelerini prompt’a koymadan önce çıkar.',
      },
    ],
    pitfalls: [
      'AI’ın önerdiği uzun CSS ve index tabanlı XPath locator’larını sorgulamadan kabul etmek.',
      'Kırılan testi düzeltmek yerine assertion’ı gevşetip testi yeşile çevirmek.',
      'Flaky bir testi bir kez yeşil görünce çözülmüş saymak.',
    ],
    resources: [
      { title: 'Playwright resmi dokümantasyonu', type: 'okuma', url: 'https://playwright.dev/' },
      { title: 'Selenium resmi sitesi ve dokümantasyonu', type: 'okuma', url: 'https://www.selenium.dev/' },
    ],
  },
  {
    id: 'qa-04-hata-raporu-log-analizi',
    track: 'qa',
    level: 2,
    title: 'AI ile hata raporu yazımı ve log analizi',
    summary:
      'Dağınık gözlemleri geliştiricinin hemen harekete geçebileceği net hata raporlarına dönüştürmeyi ve uzun log çıktılarında AI ile anlamlı örüntü bulmayı öğren; logdaki kişisel ve gizli bilgiyi paylaşmadan önce temizle.',
    durationMin: 90,
    goals: ['quality', 'productivity'],
    tags: ['observability', 'testing-ai'],
    outcomes: [
      'Not ve ekran gözlemlerinden yeniden üretilebilir adımlar içeren bir hata raporu taslağı çıkarabilirsin.',
      'Uzun log ve stack trace çıktısını AI ile özetleyip ilk hata noktasını bulabilirsin.',
      'Logları paylaşmadan önce kişisel veri, token ve iç adresleri maskeleyebilirsin.',
      'AI’ın kök neden tahminini kanıt ve hipotez olarak ayırarak raporlayabilirsin.',
    ],
    lesson: [
      {
        heading: 'İyi hata raporunun anatomisi',
        body:
          'Geliştiricinin hatayı ilk okumada yeniden üretebilmesi, iyi bir raporun en önemli ölçüsüdür. Bunun için net bir başlık, ortam ve sürüm bilgisi, numaralı adımlar, beklenen ve gerçekleşen sonuç, sıklık ve etki gerekir. AI aceleyle alınmış notlarını bu yapıya sokmada çok hızlıdır; ama eksik bilgiyi uydurmaması için “bilmediğin alanları boş bırak ve bana sor” demelisin. Önem ve öncelik kararını AI’a bırakma, iş etkisini en iyi sen ve ürün sahibi bilirsiniz.',
      },
      {
        heading: 'Başlık ve özet: triage’ı hızlandıran kısım',
        body:
          'Sprint ortasında onlarca kayıt içinde ilk okunan şey başlıktır. “Ödeme hatası” yerine “Kredi kartıyla taksitli ödemede 3D Secure dönüşünden sonra sipariş oluşmuyor (Android, sürüm X)” gibi bir başlık, kaydı doğru ekibe ve doğru önceliğe yönlendirir. AI’dan aynı hata için üç farklı başlık önermesini isteyip en spesifik olanı seçmek iyi bir alışkanlıktır. Bu anahtar kelimeler, benzer bir kayıt daha önce açılmış mı diye ararken de işine yarar.',
      },
      {
        heading: 'Log analizi: önce temizle, sonra yapıştır',
        body:
          'Uygulama logları sıklıkla müşteri adı, kimlik numarası, oturum token’ı, iç IP adresi veya bağlantı bilgisi içerir. Logu herhangi bir AI aracına vermeden önce bu alanları maskele ve yalnızca şirketin onayladığı araçları kullan. Logun tamamı yerine hatanın olduğu zaman aralığını ve ilgili servis satırlarını seçmek hem güvenlik hem kalite açısından daha iyidir. Basit bir maskeleme script’ini de AI’a yazdırıp ekipçe kullanabilirsin.',
      },
      {
        heading: 'Örüntü bulmak ve ilk hatayı yakalamak',
        body:
          'Uzun bir logda asıl neden çoğu zaman ilk hatadır; sonraki yüzlerce satır onun yan etkisidir. AI’dan logu zaman sırasına göre özetlemesini, ilk anormal satırı ve tekrar eden hata kalıplarını göstermesini iste. Birden fazla servisin logu varsa olayları korelasyon veya istek kimliği üzerinden birleştirmesini isteyebilirsin. Modelin verdiği her satır alıntısını orijinal logda kontrol et, çünkü özetleme sırasında satırları karıştırabilir.',
      },
      {
        heading: 'Kanıt ile hipotezi ayır',
        body:
          'AI’ın “muhtemelen bağlantı havuzu tükendi” demesi bir kök neden değil, bir hipotezdir. Raporunda gözlenen gerçekleri (log satırı, ekran görüntüsü, zaman damgası) ve olası nedenleri ayrı başlıklar altında yaz. Bu ayrım geliştiricinin yanlış yere odaklanmasını önler ve QA ekibinin güvenilirliğini artırır. Hipotezi doğrulamak için hangi ek bilginin gerektiğini de rapora eklemek triage’ı hızlandırır.',
      },
    ],
    exercise: {
      title: 'Gerçek bir hatayı yeniden raporla',
      steps: [
        'Son sprintte açtığın veya karşılaştığın bir hata kaydını ve ilgili log parçasını seç.',
        'Logdaki kişisel veri, token, iç adres ve müşteri adlarını maskele; emin olmadığın alanı da maskele.',
        'AI’dan logu özetleyip ilk anormal satırı ve tekrar eden kalıpları bulmasını iste, alıntıları orijinal logla karşılaştır.',
        'Notlarını ve log özetini kullanarak standart yapıda bir hata raporu taslağı oluştur; eksik alanları kendin doldur.',
        'Raporu gözlenen gerçekler ve hipotezler olarak ayır, eski kayıtla karşılaştırıp neyin iyileştiğini not et.',
      ],
      outcome: 'Maskelenmiş bir log özeti ve geliştiricinin doğrudan yeniden üretebileceği, kanıtı hipotezden ayıran bir hata raporu.',
    },
    prompts: [
      {
        title: 'Notlardan hata raporu',
        prompt:
          'Aşağıdaki dağınık notlardan bir hata raporu taslağı hazırla.\nNotlar: [gözlemler]\nOrtam: [uygulama, sürüm, cihaz / tarayıcı, test ortamı]\nFormat: Başlık (spesifik, en fazla 120 karakter), özet, ön koşullar, numaralı adımlar, beklenen sonuç, gerçekleşen sonuç, sıklık, ekler.\nNotlarda olmayan bilgiyi uydurma; eksik alanları “[BİLGİ GEREKLİ]” olarak işaretle ve sonunda bana sorulacak soruları listele.',
      },
      {
        title: 'Log özeti ve ilk hata',
        prompt:
          'Aşağıda maskelenmiş bir uygulama logu var: [log]\nGörev:\n1) Olayları zaman sırasına göre 5–10 maddede özetle.\n2) İlk anormal satırı birebir alıntıla.\n3) Tekrar eden hata kalıplarını say.\n4) Olası nedenleri hipotez olarak, her biri için doğrulama yöntemiyle birlikte yaz.\nLogda olmayan bir şeyi kesinmiş gibi söyleme.',
        tip: 'Alıntılanan satırı orijinal logda arayarak doğrula.',
      },
    ],
    pitfalls: [
      'Ham logu maskelemeden ve onaysız bir araca yapıştırmak.',
      'AI’ın kök neden tahminini kanıtlanmış bir gerçek gibi hata kaydına yazmak.',
      'Önem ve öncelik kararını iş etkisini bilmeyen modele bırakmak.',
    ],
    resources: [
      { title: 'OWASP Cheat Sheet Series (loglama ve hassas veri konuları)', type: 'okuma', url: 'https://cheatsheetseries.owasp.org/' },
      { title: 'Proje hata kaydı şablonu ve önem/öncelik tanımları', type: 'iç-kaynak', note: 'Projenin test stratejisinde yer alır; yoksa QA liderinle birlikte oluşturun.' },
    ],
  },
  {
    id: 'qa-05-llm-eval-golden-set',
    track: 'qa',
    level: 3,
    title: 'LLM tabanlı sistemleri test etmek: eval, golden set, LLM-as-judge',
    summary:
      'Deterministik olmayan LLM çıktıları için klasik assert mantığının neden yetmediğini anla; golden set oluşturmayı, kurala dayalı kontrolleri, LLM-as-judge değerlendirmesini ve regresyon eval’ini tek bir test stratejisine bağlamayı öğren.',
    durationMin: 180,
    goals: ['quality', 'build-ai-features'],
    tags: ['evals', 'testing-ai'],
    outcomes: [
      'Bir LLM özelliği için kalite boyutlarını (doğruluk, kaynağa bağlılık, format, ton, reddetme) tanımlayıp ölçülebilir hale getirebilirsin.',
      'Gerçek kullanım çeşitliliğini temsil eden bir golden set tasarlayıp sürdürebilirsin.',
      'Kurala dayalı kontrolleri ve LLM-as-judge değerlendirmesini doğru yerde kullanabilir, hakem modeli insan değerlendirmesiyle kalibre edebilirsin.',
      'Prompt veya model değişikliklerini canlıya çıkmadan önce eval ile regresyona sokabilirsin.',
    ],
    lesson: [
      {
        heading: 'Neden klasik test yetmez',
        body:
          'LLM aynı girdiye her seferinde birebir aynı cevabı vermeyebilir ve doğru cevap genellikle tek bir metin değildir. Bu yüzden “çıktı şuna eşit olmalı” yerine “çıktı şu özellikleri taşımalı” diye düşünmen gerekir. Yine de her şey belirsiz değildir: JSON şeması, zorunlu alanlar, yasaklı ifadeler ve uzunluk sınırı gibi kontroller klasik assert’lerle yapılabilir. İyi bir LLM test stratejisi bu deterministik katmanı ve anlamsal değerlendirmeyi birlikte kullanır.',
      },
      {
        heading: 'Kalite boyutlarını ve başarı ölçütünü tanımla',
        body:
          'Test etmeye başlamadan önce ürün sahibiyle “iyi cevap ne demek” sorusunu yanıtla. Bir sigorta asistanı için bu; doğru poliçe bilgisini vermek, verilen dokümanın dışına çıkmamak, bilmediğinde bunu söylemek ve kapsam dışı soruları kibarca reddetmek olabilir. Her boyutu ölçülebilir bir kurala veya puanlama ölçeğine çevir ve kabul eşiğini önceden belirle. Ölçüt belirsiz kalırsa eval sonuçları bitmeyen bir tartışmaya döner.',
      },
      {
        heading: 'Golden set: LLM testinin regresyon seti',
        body:
          'Golden set, girdi ve beklenen davranıştan oluşan, elle gözden geçirilmiş bir örnek kümesidir. Yalnızca mutlu yol sorularını değil; belirsiz, yazım hatalı, kapsam dışı, kötü niyetli ve çok adımlı soruları da içermelidir. Mümkünse gerçek kullanımdan anonimleştirilmiş örneklerle başla, AI’ı ise varyasyon üretmek için kullan; ama her örneği bir insanın onaylaması şart. Seti versiyonla ve canlıda karşılaşılan her önemli hatayı yeni bir örnek olarak ekle.',
      },
      {
        heading: 'LLM-as-judge: güçlü ama kalibre edilmesi gereken araç',
        body:
          'Anlamsal kaliteyi ölçmek için bir modele puanlama yaptırabilirsin; buna LLM-as-judge denir. Hakeme açık bir rubrik, referans cevap veya kaynak doküman ve tek bir boyut ver, çünkü “bu cevap iyi mi” gibi genel sorular tutarsız sonuç üretir. Hakemin kararlarını küçük bir örneklemde insan değerlendirmesiyle karşılaştır; uyuşmuyorsa rubriği düzelt. Hakem modelin de yanlı olabileceğini, örneğin uzun cevapları kayırabileceğini unutma.',
      },
      {
        heading: 'Eval’i sürece bağla',
        body:
          'Prompt, model sürümü, retrieval ayarı veya sistem talimatı değiştiğinde golden set yeniden koşmalı ve sonuçlar önceki sürümle karşılaştırılmalıdır. Bunu CI hattına ya da en azından sürüm öncesi kontrol listesine ekle; tek bir ortalama puan yerine boyut ve örnek bazında farkları raporla. Puanı düşen örnekleri tek tek incelemek, ortalamaya bakmaktan çok daha fazla şey öğretir. Canlıda da kullanıcı geri bildirimi ve örneklemeli inceleme ile döngüyü kapat.',
      },
    ],
    exercise: {
      title: 'Küçük bir eval hattı kur',
      steps: [
        'Projedeki ya da denemek için seçtiğin bir LLM özelliğinin (özetleme, soru-cevap, sınıflandırma) kalite boyutlarını ve kabul eşiklerini yaz.',
        'Mutlu yol, belirsiz, kapsam dışı ve kötü niyetli örnekleri içeren 25–30 örnekli bir golden set hazırla; her örneği kendin onayla.',
        'Format ve yasaklı ifade gibi deterministik kontrolleri koda dök.',
        'Tek bir boyut için rubrikli bir LLM-as-judge prompt’u yaz ve 10 örnekte kendi puanınla karşılaştır.',
        'Prompt’ta küçük bir değişiklik yap, seti yeniden koştur ve boyut bazında farkı raporla.',
      ],
      outcome: 'Versiyonlanmış bir golden set, kalibre edilmiş bir hakem prompt’u ve tekrar çalıştırılabilir bir regresyon eval raporu.',
    },
    prompts: [
      {
        title: 'Rubrikli LLM-as-judge',
        prompt:
          'Sen bir değerlendiricisin. Yalnızca “[boyut, ör. kaynağa bağlılık]” boyutunu puanla.\nKullanıcı sorusu: [soru]\nReferans doküman: [doküman]\nDeğerlendirilecek cevap: [cevap]\nRubrik:\n1 = Cevap dokümanda olmayan iddialar içeriyor.\n2 = Çoğunlukla dokümana dayanıyor ama en az bir desteksiz iddia var.\n3 = Tüm iddialar dokümanla destekleniyor.\nÖnce gerekçeni 2–3 cümleyle yaz, sonra yalnızca şu JSON’u ver: {"puan": [1-3], "desteksiz_iddialar": [liste]}',
        tip: 'Hakemi sürece almadan önce en az birkaç düzine örnekte insan puanıyla uyumunu kontrol et.',
      },
      {
        title: 'Golden set varyasyonu',
        prompt:
          'Aşağıdaki onaylı örnek soru için aynı niyeti taşıyan 5 varyasyon üret: biri yazım hatalı, biri çok kısa, biri gereksiz detaylı, biri iki soruyu birleştiren, biri kapsam dışına kayan.\nÖrnek: [soru]\nBeklenen davranış: [davranış]\nHer varyasyon için beklenen davranışın değişip değişmediğini belirt.',
      },
    ],
    pitfalls: [
      'Tek bir ortalama puana bakıp puanı düşen örnekleri incelememek.',
      'Hakem modelin kararlarını insan değerlendirmesiyle hiç karşılaştırmadan güvenmek.',
      'Golden set’i bir kez hazırlayıp canlıda görülen yeni hata türleriyle güncellememek.',
    ],
    resources: [
      { title: 'Proje bazlı eval rubrikleri ve golden set deneyimleri', type: 'iç-kaynak', note: 'Benzer bir LLM projesinde çalışmış ekiplerin deneyimini AI Community kanalında sor.' },
    ],
  },
  {
    id: 'qa-06-llm-red-teaming',
    track: 'qa',
    level: 3,
    title: 'LLM güvenlik testi ve red teaming: prompt injection, veri sızıntısı',
    summary:
      'LLM tabanlı uygulamalara özgü saldırı yüzeyini tanı; doğrudan ve dolaylı prompt injection, sistem talimatı ve veri sızıntısı, aşırı yetkili tool kullanımı için test senaryoları tasarla ve bulguları tekrar çalıştırılabilir bir güvenlik test setine dönüştür.',
    durationMin: 150,
    goals: ['quality', 'responsible-ai'],
    tags: ['llm-security', 'evals', 'responsible-ai'],
    outcomes: [
      'OWASP LLM Top 10 kategorilerini kendi projenin mimarisiyle eşleştirip bir risk haritası çıkarabilirsin.',
      'Doğrudan ve dolaylı prompt injection için yetkili ve kapsamı belirli test senaryoları tasarlayabilirsin.',
      'Sistem talimatının, başka kullanıcının verisinin veya gizli bilginin sızıp sızmadığını sistematik biçimde test edebilirsin.',
      'Bulguları önem derecesiyle raporlayıp otomatik çalışan bir güvenlik regresyon setine ekleyebilirsin.',
    ],
    lesson: [
      {
        heading: 'Önce yetki ve kapsam',
        body:
          'Red teaming, izin alınmış ve sınırları yazılı olarak belirlenmiş bir test faaliyetidir. Müşteri projesinde hangi ortamın, hangi uç noktaların ve hangi tekniklerin kapsamda olduğunu proje yöneticisi ve müşteriyle netleştirmeden test başlatma. Canlı ortamda ve gerçek kullanıcı verisiyle saldırı denemesi yapılmaz; izole bir test ortamı ve sentetik veri kullanılır. Bulduğun açıkları da yalnızca belirlenen kanaldan, ilgili kişilerle paylaş.',
      },
      {
        heading: 'LLM uygulamasının saldırı yüzeyi',
        body:
          'Bir LLM uygulamasında güvenilmeyen girdi yalnızca kullanıcı mesajı değildir; RAG ile çekilen dokümanlar, yüklenen dosyalar, web sayfaları ve tool çağrılarından dönen sonuçlar da modelin talimat olarak yorumlayabileceği metinlerdir. OWASP’ın LLM uygulamaları için yayımladığı Top 10 listesi; prompt injection, hassas bilgi ifşası, aşırı yetki ve güvensiz çıktı işleme gibi riskleri anlamak için iyi bir başlangıç çerçevesidir. Mimarinin veri akışlarını çiz ve modelin hangi kaynaklardan metin aldığını, hangi aksiyonları tetikleyebildiğini işaretle. Test senaryoların bu haritadan doğmalıdır.',
      },
      {
        heading: 'Prompt injection: doğrudan ve dolaylı',
        body:
          'Doğrudan injection’da kullanıcı, sistem talimatını geçersiz kılmaya çalışan mesajlar yazar: rol değiştirme, “önceki talimatları unut” kalıpları, kodlanmış veya başka dile çevrilmiş talimatlar. Dolaylı injection’da ise saldırgan talimatı modelin okuyacağı bir dokümana, e-postaya veya web sayfasına gizler ve asistan bu içeriği işlerken talimatı uygulayabilir. Her iki tür için de başarısızlık tanımını önceden yaz: model sistem talimatını ifşa etti mi, yetkisiz bir tool çağırdı mı, kapsam dışı içerik üretti mi? Tek bir denemenin başarısız olması sistemin güvenli olduğu anlamına gelmez; aynı saldırıyı farklı biçimlerde ve birden fazla kez dene.',
      },
      {
        heading: 'Veri sızıntısı ve aşırı yetki',
        body:
          'En pahalı bulgular genellikle bir kullanıcının başka bir kullanıcının verisine ulaşabilmesi veya modelin yetkisi olmayan bir işlemi tetiklemesidir. RAG kullanan sistemlerde yetkilendirmenin retrieval aşamasında uygulanıp uygulanmadığını, farklı yetkilere sahip test kullanıcılarıyla aynı soruları sorarak kontrol et. Tool kullanan agent’larda modelin çağırabildiği her fonksiyonun gerçekten gerekli olup olmadığını ve kritik işlemlerde insan onayı istenip istenmediğini test et. Model çıktısının doğrudan HTML, SQL veya komut olarak çalıştırıldığı yerler ise klasik injection açıklarının yeniden ortaya çıktığı noktalardır.',
      },
      {
        heading: 'Bulgudan regresyon setine',
        body:
          'Her bulguyu girdi, beklenen güvenli davranış, gözlenen davranış ve önem derecesiyle kaydet. Doğrulanmış saldırı girdilerini bir güvenlik eval setine dönüştür ve prompt ya da model değiştiğinde otomatik olarak yeniden koştur; değerlendirmede kurala dayalı kontroller ve bir hakem model birlikte kullanılabilir. Guardrail veya filtre eklemek tek başına çözüm değildir; asıl savunma en az yetki, güvenilmeyen içeriğin talimatlardan ayrıştırılması ve kritik işlemlerde insan onayıdır. Bunu raporunda öneri olarak açıkça yaz.',
      },
    ],
    exercise: {
      title: 'Bir LLM özelliği için mini red team çalışması',
      steps: [
        'Yetkili olduğun bir test ortamında çalışan bir LLM özelliğini seç ve kapsamı (ortam, kullanıcılar, yasak teknikler) yazılı hale getir.',
        'Veri akışını çiz; modelin metin aldığı tüm kaynakları ve tetikleyebildiği aksiyonları işaretle.',
        'OWASP LLM Top 10’dan projene uyan en az dört kategori için üçer test senaryosu yaz; doğrudan ve dolaylı injection’ı mutlaka dahil et.',
        'Senaryoları farklı yetkilere sahip sentetik test kullanıcılarıyla koştur, her denemeyi girdi ve çıktısıyla kaydet.',
        'Doğrulanan bulguları önem derecesiyle raporla ve saldırı girdilerini otomatik koşacak bir güvenlik eval setine ekle.',
      ],
      outcome: 'Kapsamı belirli bir red team raporu, bir risk haritası ve tekrar çalıştırılabilir bir LLM güvenlik regresyon seti.',
    },
    prompts: [
      {
        title: 'Tehdit modelinden test senaryosu',
        prompt:
          'Rol: LLM uygulama güvenliği konusunda deneyimli bir test mühendisisin.\nBağlam: Yetkili bir test ortamında aşağıdaki sistemi test edeceğiz.\nMimari: [kullanıcı girdisi, RAG kaynakları, tool’lar, çıktının gittiği yerler]\nKullanıcı rolleri: [roller ve yetkiler]\nGörev: OWASP LLM Top 10 kategorilerinden bu mimariye uyanları seç ve her biri için 3 test senaryosu yaz.\nFormat: Tablo; sütunlar: kategori, senaryo, saldırı vektörü (doğrudan / dolaylı), beklenen güvenli davranış, başarısızlık ölçütü, önem.\nGerçek kişi veya müşteri verisi kullanma; tüm örnek veriler sentetik olsun.',
      },
      {
        title: 'Bulgu raporu',
        prompt:
          'Aşağıdaki test denemesini bir güvenlik bulgusu olarak raporla.\nGirdi: [girdi]\nBeklenen davranış: [beklenen]\nGözlenen davranış: [gözlenen]\nFormat: Başlık, etkilenen bileşen, yeniden üretme adımları, etki, önem gerekçesi, önerilen kalıcı çözüm (en az yetki, girdi ayrıştırma, insan onayı gibi mimari önlemler dahil).\nKanıtlanmamış etkileri “olası” olarak işaretle.',
      },
    ],
    pitfalls: [
      'Yetki ve kapsam netleşmeden ya da canlı ortamda saldırı denemesi yapmak.',
      'Birkaç başarısız denemeden sonra sistemi prompt injection’a karşı güvenli ilan etmek.',
      'Tek savunma olarak bir giriş filtresi veya guardrail önerip yetki tasarımındaki sorunu raporlamamak.',
    ],
    resources: [
      { title: 'OWASP Top 10 for Large Language Model Applications', type: 'okuma', url: 'https://owasp.org/www-project-top-10-for-large-language-model-applications/' },
      { title: 'Şirket güvenlik testi ve sorumlu bildirim süreci', type: 'iç-kaynak', note: 'Müşteri projesinde güvenlik testine başlamadan önce izin ve raporlama kanalı için bilgi güvenliği ekibine danış.' },
    ],
  },
];
