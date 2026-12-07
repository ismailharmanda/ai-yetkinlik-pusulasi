import type { Module } from '../types';

// Veri & Analitik rotası: SQL ve analizden RAG verisine, bilgi çıkarımına ve model değerlendirmeye.

export const DATA_MODULES: Module[] = [
  {
    id: 'data-01-sql-yazma-dogrulama',
    track: 'data',
    level: 1,
    title: 'AI ile SQL yazma ve doğrulama',
    summary:
      'Bir iş sorusunu AI’ın doğru SQL yazabileceği bir isteğe dönüştürmeyi öğren; şemayı paylaş ama veriyi paylaşma, üretilen sorguyu kontrol sorguları ve bilinen toplamlarla doğrula.',
    durationMin: 90,
    goals: ['productivity', 'quality'],
    tags: ['sql-data', 'ai-coding'],
    outcomes: [
      'Şema, ilişki ve metrik tanımlarını vererek AI’dan doğru SQL dialect’inde sorgu alabilirsin.',
      'Üretilen sorgudaki yaygın hataları (satır çoğaltan join, NULL davranışı, tarih sınırları) yakalayabilirsin.',
      'Sorgu sonucunu bağımsız kontrol sorgularıyla ve bilinen toplamlarla doğrulayabilirsin.',
      'Devraldığın karmaşık bir sorguyu AI’a açıklatıp performans iyileştirmesi önerisi alabilirsin.',
    ],
    lesson: [
      {
        heading: 'Şemayı paylaş, veriyi değil',
        body:
          'AI’ın doğru SQL yazabilmesi için tablo ve kolon adlarını, tipleri, birincil ve yabancı anahtarları ve tabloların neyi temsil ettiğini bilmesi gerekir. Bu bilgiyi DDL veya kısa bir tablo açıklaması olarak ver; gerçek müşteri satırlarını örnek diye yapıştırma. Kolon adları bile hassas bir iş bilgisini açığa çıkarabiliyorsa yalnızca şirketin onayladığı araçları kullan. Kullandığın veritabanını ve sürümünü de belirt, çünkü tarih fonksiyonları ve pencere fonksiyonu sözdizimi motorlar arasında farklıdır.',
      },
      {
        heading: 'İş tanımları, en sık hata kaynağı',
        body:
          '“Aktif müşteri”, “ciro” veya “iptal oranı” gibi terimlerin şirketteki tanımı genellikle tek bir kolondan okunmaz. Model bu tanımları bilmediği için mantıklı ama yanlış bir varsayım yapar: iadeleri ciroya dahil eder ya da test hesaplarını dışlamayı unutur. Prompt’ta her metrik tanımını açıkça yaz ve modelden yaptığı varsayımları sorgunun altında listelemesini iste. Bu liste, veri sahibinin veya iş biriminin onaylaması gereken noktaları gösterir.',
      },
      {
        heading: 'Sorguyu oku: tipik hatalar',
        body:
          'AI’ın ürettiği SQL sözdizimsel olarak doğru olup yanlış sonuç verebilir. En sık hatalar; bire-çok join’den sonra satırların çoğalıp toplamları şişirmesi, LEFT JOIN’in WHERE koşuluyla farkında olmadan INNER JOIN’e dönmesi, NULL değerlerin karşılaştırmalarda ve ortalamalarda beklenmedik davranması ve tarih aralığında son günün dışarıda kalmasıdır. Sorguyu çalıştırmadan önce her join’in kardinalitesini kendine sor. Anlamadığın bir satırı modele açıklat; açıklama mantıksız geliyorsa sorun büyük olasılıkla oradadır.',
      },
      {
        heading: 'Sonucu doğrula',
        body:
          'Doğrulama için bağımsız kontrol sorguları yaz: toplam satır sayısı, join öncesi ve sonrası kayıt sayısı, bilinen bir rapordaki toplamla karşılaştırma. Küçük bir alt küme üzerinde sonucu elle hesaplayıp sorgunun aynı sonucu verdiğini gör. Ağır bir sorguyu canlı veritabanında çalıştırmadan önce test veya rapor kopyasında dene, gerekirse sonucu sınırla ve çalıştırma planını incele. AI’ın yazdığı ve veri değiştiren bir komut, incelenmeden asla canlıda çalıştırılmamalıdır.',
      },
      {
        heading: 'Açıklatmak ve iyileştirmek',
        body:
          'Devraldığın uzun bir sorguyu AI’a adım adım açıklatmak, legacy raporları anlamanın en hızlı yollarından biridir. Yavaş bir sorgu için çalıştırma planını ve indeks bilgisini vererek iyileştirme önerisi isteyebilirsin. Önerilen her değişiklikten sonra sonucun değişmediğini bir kontrol sorgusuyla doğrula; performans kazanımı yanlış sonuca değmez.',
      },
    ],
    exercise: {
      title: 'Bir iş sorusunu sorguya çevir ve doğrula',
      steps: [
        'İş biriminden gelen veya kendi raporlarından bir soru seç (ör. son çeyrekte bölge bazında yeni müşteri sayısı).',
        'İlgili tabloların şemasını ve metrik tanımlarını yaz; gerçek veri satırı ekleme.',
        'AI’dan sorguyu ve yaptığı varsayımların listesini iste; varsayımları kendi bilginle veya iş birimiyle doğrula.',
        'Join kardinalitesini, NULL ve tarih sınırlarını kontrol et; en az iki bağımsız kontrol sorgusu yaz.',
        'Sorguyu test veya rapor kopyasında çalıştır, sonucu bilinen bir toplamla karşılaştır ve sorguyu açıklamasıyla birlikte kaydet.',
      ],
      outcome: 'Varsayımları onaylanmış, kontrol sorgularıyla doğrulanmış ve belgelenmiş bir SQL sorgusu.',
    },
    prompts: [
      {
        title: 'Şemadan sorgu',
        prompt:
          'Rol: [veritabanı ve sürüm] konusunda deneyimli bir veri analistisin.\nŞema: [DDL veya tablo/kolon açıklamaları, anahtarlar]\nMetrik tanımları: [ör. aktif müşteri = son 90 günde en az bir işlem yapan, test hesapları hariç]\nSoru: [iş sorusu]\nGörev: Bu soruyu yanıtlayan sorguyu yaz.\nFormat: Önce sorgu, sonra her join’in kardinalitesi, sonra yaptığın varsayımların listesi ve sonucu doğrulamak için iki kontrol sorgusu.',
        tip: 'Varsayımlar listesini veri sahibine göstermeden sorguyu rapora bağlama.',
      },
      {
        title: 'Sorgu açıklama ve iyileştirme',
        prompt:
          'Aşağıdaki sorguyu adım adım, teknik olmayan birinin de anlayacağı şekilde açıkla: [sorgu]\nArdından şu çalıştırma planı ve indeks bilgisine göre performans iyileştirmesi öner: [plan, indeksler]\nHer önerinin sonucu değiştirip değiştirmeyeceğini belirt.',
      },
    ],
    pitfalls: [
      'Örnek olsun diye gerçek müşteri satırlarını prompt’a yapıştırmak.',
      'Sözdizimi doğru diye join’in satırları çoğaltıp çoğaltmadığını kontrol etmemek.',
      'Metrik tanımını vermeyip modelin varsayımını şirket tanımı sanmak.',
    ],
    resources: [
      { title: 'PostgreSQL resmi dokümantasyonu', type: 'okuma', url: 'https://www.postgresql.org/docs/', note: 'Farklı bir motor kullanıyorsan o motorun resmi dokümanına bak; tarih ve pencere fonksiyonları motorlar arasında farklıdır.' },
      { title: 'Şirket veya proje metrik sözlüğü', type: 'iç-kaynak', note: 'Metrik tanımlarının onaylı sürümü için veri sahibine veya BI ekibine danış.' },
    ],
  },
  {
    id: 'data-02-veri-temizleme-eda',
    track: 'data',
    level: 1,
    title: 'AI ile veri temizleme ve keşifsel analiz',
    summary:
      'Veri temizleme ve keşifsel analiz kodunu AI’a yazdırmayı öğren; veriyi değil veri profilini paylaş, kişisel veriyi maskele ve her dönüşümün etkisini ölç.',
    durationMin: 120,
    goals: ['productivity', 'responsible-ai'],
    tags: ['sql-data', 'responsible-ai'],
    outcomes: [
      'Ham veri yerine şema ve özet istatistik paylaşarak AI’dan temizleme ve analiz kodu alabilirsin.',
      'Kişisel veri içeren kolonları tespit edip çıkarma, takma ad verme veya genelleştirme kararı verebilirsin.',
      'Eksik değer, tekrar, aykırı değer ve format tutarsızlıkları için bilinçli temizleme kuralları tanımlayabilirsin.',
      'AI’ın yorumladığı örüntüleri kendi hesaplarınla doğrulayıp bir keşifsel analiz notu yazabilirsin.',
    ],
    lesson: [
      {
        heading: 'Veriyi değil, profilini paylaş',
        body:
          'AI’dan veri temizleme kodu almak için veri setinin kendisini yüklemen gerekmez. Kolon adları, tipler, eksik değer oranları, benzersiz değer sayıları ve birkaç kurgusal örnek satırdan oluşan bir profil, modelin doğru kodu yazması için genellikle yeterlidir. Kodu kendi ortamında, verinin bulunduğu yerde çalıştırırsın; böylece veri hiçbir zaman kontrolünün dışına çıkmaz. Veri yükleme özelliği olan bir araç kullanacaksan bile o aracın ve o verinin şirket politikasında onaylı olduğundan emin ol.',
      },
      {
        heading: 'Kişisel veriyi önce ayıkla',
        body:
          'Analize başlamadan önce kişisel veri içeren kolonları belirle: ad, kimlik numarası, telefon, e-posta, adres, plaka, IBAN ve serbest metin alanları. Analizin bu kolonlara gerçekten ihtiyacı yoksa çıkar; birleştirme için gerekiyorsa tek yönlü takma adlarla değiştir; yaş grubu veya il gibi genelleştirilmiş sürümler çoğu zaman yeterlidir. Serbest metin alanları en sinsi olanlardır, çünkü müşteri notlarında beklenmedik kişisel bilgiler bulunabilir. AI’dan bu kolonları tespit eden ve maskeleyen kodu yazmasını isteyebilirsin, ama sonucu kendin kontrol etmelisin.',
      },
      {
        heading: 'Temizleme kuralları birer karardır',
        body:
          'Eksik değerleri silmek, doldurmak veya ayrı bir kategori olarak bırakmak analizin sonucunu değiştirir; bu karar AI’a değil, işi bilen sana ve iş birimine aittir. Tekrar eden kayıtların gerçekten tekrar mı yoksa aynı gün yapılmış iki ayrı işlem mi olduğunu iş bağlamıyla değerlendir. Aykırı değerleri otomatik silmek yerine önce incele; bazen en değerli içgörü ya da bir veri hatası tam oradadır. AI’dan her dönüşümden önce ve sonra satır sayısını ve etkilenen kayıt sayısını raporlayan kod yazmasını iste.',
      },
      {
        heading: 'Keşifsel analiz: soru sor, sonra doğrula',
        body:
          'Keşifsel analizde AI; dağılımları, korelasyonları ve segment karşılaştırmalarını hızlıca kodlamanı ve grafiklemeni sağlar. Modelden “ilginç ne var” diye sormak yerine bir iş sorusuyla başla: hangi müşteri grubunda iptal artıyor, hangi kanalda başvurular yarıda kalıyor? AI’ın grafiklerden çıkardığı yorumlar ikna edici görünebilir ama korelasyonu nedensellik gibi sunabilir veya küçük örneklem uyarısını atlayabilir. Her bulguyu bir sayıyla destekle ve hangi varsayıma dayandığını not et.',
      },
    ],
    exercise: {
      title: 'Bir veri setini güvenle temizle ve keşfet',
      steps: [
        'Erişim yetkin olan bir veri seti seç ve kolon adları, tipler, eksik oranları ve benzersiz değer sayılarından oluşan bir profil çıkar.',
        'Kişisel veri içeren kolonları işaretle; her biri için çıkar, takma ad ver veya genelleştir kararını yaz.',
        'Profili ve kararları vererek AI’dan her adımda satır sayısını raporlayan bir temizleme kodu iste ve kendi ortamında çalıştır.',
        'İki iş sorusu belirle ve AI’dan bunları inceleyen analiz ve grafik kodunu iste.',
        'Bulguları sayılarla doğrula; varsayımları ve sınırlılıkları içeren kısa bir keşifsel analiz notu yaz.',
      ],
      outcome: 'Kişisel verisi ayıklanmış, adım adım belgelenmiş bir temizleme kodu ve doğrulanmış bulgular içeren bir analiz notu.',
    },
    prompts: [
      {
        title: 'Profilden temizleme kodu',
        prompt:
          'Rol: [Python/pandas veya SQL] kullanan deneyimli bir veri analistisin.\nVeri profili: [kolon adı, tip, eksik oranı, benzersiz değer sayısı, kurgusal örnek değerler]\nKişisel veri kararları: [kolon → çıkar / takma ad / genelleştir]\nTemizleme kuralları: [eksik değer, tekrar, format kuralları]\nGörev: Bu kuralları uygulayan, her adımdan önce ve sonra satır sayısını ve etkilenen kayıt sayısını yazdıran bir kod yaz.\nKurallar: Gerçek veriyi görmediğini varsay, kolon adları dışında değer tahmini yapma. Belirsiz kuralları kod yazmadan önce soru olarak sor.',
      },
      {
        title: 'Bulguyu sorgula',
        prompt:
          'Aşağıdaki analiz bulgusunu şüpheci bir gözle incele: [bulgu ve ilgili sayılar]\nBu sonucu açıklayabilecek alternatif nedenleri, örneklem büyüklüğü veya seçim yanlılığı riskini ve bulguyu doğrulamak için yapmam gereken ek analizleri listele.',
        tip: 'Bu prompt’u, bulguyu paydaşa sunmadan önce son kontrol olarak kullan.',
      },
    ],
    pitfalls: [
      'Ham veri setini analiz etsin diye onaysız bir araca yüklemek.',
      'Serbest metin alanlarındaki kişisel bilgileri gözden kaçırmak.',
      'Eksik veya aykırı değerleri etkisini ölçmeden toptan silmek.',
    ],
    resources: [
      { title: 'pandas resmi dokümantasyonu', type: 'okuma', url: 'https://pandas.pydata.org/docs/' },
      { title: 'KVKK resmi sitesi', type: 'okuma', url: 'https://www.kvkk.gov.tr/', note: 'Kişisel veri, anonimleştirme ve temel ilkeler için.' },
    ],
  },
  {
    id: 'data-03-rag-veri-hazirligi',
    track: 'data',
    level: 2,
    title: 'Embedding ve RAG için veri hazırlığı: chunk, metadata, kalite',
    summary:
      'Bir RAG sisteminin kalitesinin büyük ölçüde veri hazırlığında belirlendiğini gör; dokümanları temizlemeyi, anlamlı parçalara bölmeyi, metadata ve yetki bilgisiyle zenginleştirmeyi ve retrieval kalitesini ölçmeyi öğren.',
    durationMin: 150,
    goals: ['build-ai-features', 'quality'],
    tags: ['rag', 'sql-data', 'evals'],
    outcomes: [
      'Kaynak dokümanları RAG’e uygun hale getirmek için temizleme ve normalleştirme adımlarını tasarlayabilirsin.',
      'Doküman tipine göre chunk boyutu, örtüşme ve bölme stratejisi seçebilirsin.',
      'Filtreleme, yetkilendirme ve güncellik için gereken metadata şemasını tanımlayabilirsin.',
      'Küçük bir soru-kaynak setiyle retrieval kalitesini ölçüp veri hazırlığı kararlarını karşılaştırabilirsin.',
    ],
    lesson: [
      {
        heading: 'Çöp girerse çöp çıkar, RAG’de de',
        body:
          'RAG sisteminde model yalnızca retrieval adımının getirdiği parçaları görür; doğru bilgi o parçalarda yoksa en iyi model bile doğru cevap veremez. PDF’ten çıkarılmış bozuk tablolar, her sayfada tekrar eden üstbilgi ve altbilgiler, eski ve yeni sürümü birlikte duran yönetmelikler retrieval kalitesini sessizce düşürür. Bu yüzden ilk iş kaynak envanterini çıkarmaktır: hangi doküman, hangi sürüm, kimin sahipliğinde ve ne sıklıkla güncelleniyor? Geçerliliğini yitirmiş dokümanları dışarıda bırakmak, birçok model ayarından daha fazla fark yaratabilir.',
      },
      {
        heading: 'Temizleme ve normalleştirme',
        body:
          'Metin çıkarma aşamasında başlık hiyerarşisini, listeleri ve tabloları mümkün olduğunca koru; bu yapı hem bölme hem de modelin anlaması için değerlidir. Tekrar eden üstbilgileri, sayfa numaralarını ve anlamsız karakterleri temizle, Türkçe karakter kodlama sorunlarını kontrol et. Dokümanlarda kişisel veri veya gizli bilgi varsa bunların embedding’e girmeden önce maskelenmesi ya da erişim kurallarıyla korunması gerekir. AI’dan temizleme script’i yazmasını isteyebilirsin; çıktıyı rastgele seçilmiş örnek dokümanlarda gözle kontrol et.',
      },
      {
        heading: 'Chunk stratejisi',
        body:
          'Çok küçük parçalar bağlamı kaybeder, çok büyük parçalar ise ilgisiz metinle retrieval sinyalini sulandırır. Sabit uzunluklu bölme basit bir başlangıçtır; başlık ve bölüm sınırlarına göre bölmek ise genellikle daha anlamlı parçalar üretir. Parçalar arasında küçük bir örtüşme bırakmak cümlelerin ortadan bölünmesinin etkisini azaltır; her parçaya doküman başlığını ve bölüm yolunu eklemek de parçanın tek başına anlaşılmasını sağlar. Doğru boyut dokümana ve soru tipine göre değişir, bu yüzden tahmin etme, ölç.',
      },
      {
        heading: 'Metadata ve yetki',
        body:
          'Her parçaya kaynak doküman, sürüm, tarih, bölüm, dil, doküman tipi ve erişim seviyesi gibi metadata ekle. Bu bilgiler hem filtrelemeyi (“yalnızca güncel yönetmelikler”) hem de cevapta kaynak göstermeyi mümkün kılar. En önemlisi yetkidir: kullanıcının erişemeyeceği bir dokümanın parçası retrieval sonucuna girmemelidir ve bu kontrol modelden önce, arama katmanında uygulanmalıdır. Kaynak doküman güncellendiğinde eski parçaların nasıl silineceğini de baştan tasarla.',
      },
      {
        heading: 'Retrieval kalitesini ölç',
        body:
          'Gerçek kullanıcı sorularına benzeyen bir soru seti hazırla ve her soru için cevabın hangi doküman ve bölümde olduğunu işaretle. Farklı temizleme, chunk ve metadata kararlarını bu sette, doğru parçanın ilk birkaç sonuçta gelip gelmediğine bakarak karşılaştır. AI soru varyasyonları üretmekte yardımcı olabilir, ama doğru kaynağı işaretleme işini alanı bilen birinin yapması gerekir. Bu set, ileride embedding modeli veya veri kaynağı değiştiğinde regresyon testi işlevi görür.',
      },
    ],
    exercise: {
      title: 'Bir doküman koleksiyonunu RAG’e hazırla',
      steps: [
        'Erişim yetkin olan 10–20 dokümanlık bir koleksiyon seç (ör. iç prosedürler) ve sürüm, sahip ve erişim seviyesi envanterini çıkar.',
        'AI’a bir temizleme ve bölme script’i yazdır; çıktıyı rastgele beş dokümanda gözle kontrol et.',
        'Her parçaya kaynak, bölüm yolu, tarih ve erişim seviyesi metadata’sı ekle.',
        'Cevabının yeri bilinen 20 soruluk bir set hazırla ve iki farklı chunk stratejisini doğru parçanın ilk sonuçlarda gelme oranıyla karşılaştır.',
        'Seçtiğin stratejiyi, gerekçesini ve güncelleme sürecini kısa bir veri hazırlık dokümanında belgeleyip ekiple paylaş.',
      ],
      outcome: 'Temizlenmiş ve metadata ile zenginleştirilmiş bir parça seti, retrieval ölçüm sonuçları ve gerekçeli bir veri hazırlık dokümanı.',
    },
    prompts: [
      {
        title: 'Bölme stratejisi önerisi',
        prompt:
          'Rol: RAG sistemleri için veri hazırlığı yapan bir veri mühendisisin.\nBağlam: Koleksiyon: [doküman tipleri, ortalama uzunluk, yapı: başlıklar, tablolar]. Beklenen soru tipleri: [örnek sorular]. Kullanılacak embedding modelinin girdi sınırı: [sınır].\nGörev: Bu koleksiyon için iki alternatif chunk stratejisi öner (boyut, örtüşme, bölme kuralı, parçaya eklenecek bağlam).\nFormat: Her strateji için gerekçe, olası zayıflık ve bunu ölçmek için kullanacağım soru tipi.\nKesin bir “en iyi boyut” iddia etme; ölçülmesi gerektiğini varsay.',
      },
      {
        title: 'Metadata şeması',
        prompt:
          'Aşağıdaki doküman koleksiyonu için bir metadata şeması öner: [koleksiyon açıklaması, kullanıcı rolleri, güncelleme sıklığı]\nFiltreleme, kaynak gösterme, erişim kontrolü ve sürüm yönetimi için gereken alanları adı, tipi ve örnek değeriyle tablo halinde ver.\nKaynak doküman güncellendiğinde eski parçaların nasıl temizleneceğini de açıkla.',
        tip: 'Erişim seviyesi alanını şemanın zorunlu bir parçası yap; sonradan eklemek tüm indeksi yeniden kurmayı gerektirebilir.',
      },
    ],
    pitfalls: [
      'Eski ve yeni sürümleri aynı indekste bırakıp modelin çelişkili parçalar almasına yol açmak.',
      'Yetki kontrolünü arama katmanında değil, modelin talimatına bırakmak.',
      'Chunk boyutunu ölçmeden, bir blog yazısındaki değeri kopyalayarak seçmek.',
    ],
    resources: [
      { title: 'Kullanılan vektör veritabanının resmi dokümantasyonu', type: 'okuma', note: 'Metadata filtreleme ve silme davranışı ürünler arasında farklıdır; projede kullanılan ürünün güncel dokümanını esas al.' },
      { title: 'RAG projelerinden veri hazırlık deneyimleri', type: 'iç-kaynak', note: 'Benzer RAG projelerinde çalışmış ekiplerle AI Community kanalı üzerinden deneyim paylaşabilirsin.' },
    ],
  },
  {
    id: 'data-04-raporlama-icgoru',
    track: 'data',
    level: 2,
    title: 'Raporlama, dashboard ve içgörüyü anlatmak',
    summary:
      'Analiz sonuçlarını karar vericinin anlayacağı bir hikayeye dönüştürmek için AI’ı kullanmayı öğren; doğru grafiği seç, dashboard’u amaca göre tasarla ve AI’ın yazdığı yorumların sayılarla tutarlı olduğunu doğrula.',
    durationMin: 90,
    goals: ['productivity', 'lead-ai-projects'],
    tags: ['sql-data', 'meetings'],
    outcomes: [
      'Bir raporun hedef kitlesini ve desteklemesi gereken kararı netleştirip yapıyı buna göre kurabilirsin.',
      'Veri tipine ve mesaja göre grafik seçimini AI ile birlikte değerlendirebilirsin.',
      'AI’dan yönetici özeti ve içgörü metni alıp her cümleyi kaynak sayıyla eşleştirebilirsin.',
      'Dashboard tasarımında metrik tanımlarını, filtreleri ve kullanım senaryolarını belgeleyebilirsin.',
    ],
    lesson: [
      {
        heading: 'Önce karar, sonra grafik',
        body:
          'İyi bir rapor “elimizde hangi veri var” sorusuyla değil, “bu raporu okuyan kişi hangi kararı verecek” sorusuyla başlar. Bir operasyon yöneticisi günlük sapmaları görmek isterken, üst yönetim çeyreklik trendi ve hedefe uzaklığı görmek ister. AI’dan rapor yapısı isterken hedef kitleyi, verecekleri kararı ve bilgiye ne sıklıkla baktıklarını belirt. Bu bağlam olmadan model, her şeyi gösteren ama hiçbir şey söylemeyen bir dashboard önerir.',
      },
      {
        heading: 'Doğru grafik, doğru mesaj',
        body:
          'Zaman içindeki değişim için çizgi, kategoriler arası karşılaştırma için sıralanmış çubuk, az sayıda kategoride parça-bütün ilişkisi için yığılmış çubuk genellikle iyi başlangıçlardır. Pasta grafiği, üç boyutlu efektler ve çift eksenli grafikler sık yanlış okunur; AI bunları önerirse alternatifini sor. Modelden mesajını tek cümleyle yazmasını ve bu mesajı en net gösteren grafiği gerekçesiyle seçmesini iste. Renkleri anlam taşımak için kullan ve renk körlüğünü göz önünde bulundur.',
      },
      {
        heading: 'İçgörü metni: AI yazar, sen doğrularsın',
        body:
          'Modeller tablolardan akıcı ve ikna edici yorumlar üretir; sorun, bu yorumların bazen sayılarla çelişmesi veya veride olmayan nedenler uydurmasıdır. AI’dan her içgörü cümlesinin yanına dayandığı sayıyı veya tabloyu yazmasını iste, sonra her birini kaynakla tek tek karşılaştır. “Satışlar kampanya nedeniyle arttı” gibi nedensel iddialar ancak bunu destekleyen bir analiz varsa rapora girmelidir. Müşteri verisi içeren tabloları yalnızca şirketin onayladığı araçlarla paylaş; çoğu zaman toplulaştırılmış sayılar yeterlidir.',
      },
      {
        heading: 'Dashboard bir ürün gibi tasarlanır',
        body:
          'Dashboard’un kullanıcısı, kullanım senaryosu ve yenilenme sıklığı tanımlanmalıdır; aksi halde kimsenin açmadığı ekranlar birikir. Her metriğin tanımını, kaynağını ve hesaplama mantığını dashboard’un içinde veya bağlı bir dokümanda görünür kıl. AI; metrik tanımı dokümantasyonunu, filtre kurgusunu ve kullanıcı kılavuzunu taslaklamakta zaman kazandırır. Yayına almadan önce bir kullanıcıyla kısa bir deneme yapmak birçok tasarım hatasını ortaya çıkarır.',
      },
    ],
    exercise: {
      title: 'Bir analizi yönetici raporuna dönüştür',
      steps: [
        'Yakın zamanda yaptığın bir analizi veya mevcut bir raporu seç; hedef kitleyi ve desteklemesi gereken kararı tek cümleyle yaz.',
        'Kişisel veri içermeyen, toplulaştırılmış sonuç tablolarını AI’a verip ana mesajı ve önerilen grafikleri gerekçesiyle iste.',
        'AI’dan beş cümlelik bir yönetici özeti yazmasını ve her cümlenin dayandığı sayıyı belirtmesini iste.',
        'Her cümleyi kaynak tabloyla karşılaştır; nedensel iddiaları ve sayı hatalarını düzelt.',
        'Grafikleri ve özeti tek sayfalık bir rapor halinde bir meslektaşına göster ve anlaşılmayan noktaları düzelt.',
      ],
      outcome: 'Hedef kitleye göre kurgulanmış, her cümlesi sayıyla doğrulanmış tek sayfalık bir yönetici raporu.',
    },
    prompts: [
      {
        title: 'Rapor kurgusu ve grafik seçimi',
        prompt:
          'Rol: Veri görselleştirme ve iş raporlamasında deneyimli bir analistsin.\nBağlam: Hedef kitle: [rol]. Verecekleri karar: [karar]. Bakma sıklığı: [günlük / haftalık / çeyreklik].\nToplulaştırılmış sonuçlar: [tablolar]\nGörev: Ana mesajı tek cümleyle yaz, ardından bu mesajı destekleyen en fazla 4 grafik öner.\nFormat: Her grafik için tip, eksenler, neden bu tipin seçildiği ve kaçınılması gereken alternatif.',
      },
      {
        title: 'Doğrulanabilir yönetici özeti',
        prompt:
          'Aşağıdaki tablolardan en fazla 5 cümlelik bir yönetici özeti yaz: [tablolar]\nHer cümlenin sonuna köşeli parantez içinde dayandığı sayıyı ve tabloyu yaz.\nTabloda olmayan bir neden veya tahmin ekleme; nedensellik gerektiren yorumları “ek analiz gerekir” olarak işaretle.',
        tip: 'Köşeli parantezdeki her sayıyı kaynakta kontrol etmeden özeti paylaşma.',
      },
    ],
    pitfalls: [
      'AI’ın akıcı yorumlarını sayılarla tek tek karşılaştırmadan rapora koymak.',
      'Hedef kitleyi tanımlamadan her metriği aynı ekrana yığmak.',
      'Korelasyonu nedensellik gibi sunan cümleleri yönetici özetinde bırakmak.',
    ],
    resources: [
      { title: 'Şirket rapor ve sunum şablonları', type: 'iç-kaynak', note: 'Kurumsal renkler ve grafik standartları için pazarlama veya BI ekibinin şablonlarını kullan.' },
    ],
  },
  {
    id: 'data-05-bilgi-cikarimi',
    track: 'data',
    level: 3,
    title: 'LLM ile yapılandırılmamış veriden bilgi çıkarımı: structured output ve doğruluk ölçümü',
    summary:
      'Sözleşme, hasar bildirimi veya şikayet metni gibi yapılandırılmamış dokümanlardan LLM ile şemaya uygun veri çıkaran bir hat kurmayı öğren; structured output, doğrulama katmanı, belirsizlik yönetimi ve alan bazında doğruluk ölçümüyle hattı güvenilir hale getir.',
    durationMin: 180,
    goals: ['build-ai-features', 'quality'],
    tags: ['llm-api', 'evals', 'sql-data'],
    outcomes: [
      'Bir çıkarım görevini tipli bir şemaya ve net alan tanımlarına dönüştürebilirsin.',
      'Structured output ile şemaya uygun çıktı alıp üzerine iş kuralı doğrulamaları uygulayabilirsin.',
      'Bulunamayan veya belirsiz bilgiyi uydurmak yerine açıkça işaretleyen bir akış tasarlayabilirsin.',
      'Etiketlenmiş bir örnek setle alan bazında doğruluğu ölçüp insan incelemesine gidecek kayıtları belirleyebilirsin.',
    ],
    lesson: [
      {
        heading: 'Görevi şemaya çevir',
        body:
          'Bir hasar bildiriminden “önemli bilgileri çıkar” demek, her seferinde farklı biçimde bir özet almana neden olur. Bunun yerine çıkarılacak her alanı adı, tipi, izin verilen değerleri, zorunluluğu ve iş tanımıyla birlikte bir şemada tanımla: olay tarihi, olay yeri ili, hasar tipi (sabit liste), tahmini tutar, taraf sayısı gibi. Alan tanımı ne kadar netse model o kadar tutarlı olur; “tarih” yerine “olayın gerçekleştiği tarih, bildirim tarihi değil” yazmak hataları azaltır. Şemayı iş birimiyle birlikte onaylamak, sonraki tüm ölçümlerin temelidir.',
      },
      {
        heading: 'Structured output ve doğrulama katmanı',
        body:
          'Birçok LLM API’si çıktıyı bir JSON şemasına uydurmaya yönelik structured output veya benzeri özellikler sunar; bunlar format hatalarını büyük ölçüde azaltır, ama ayrıntılar sağlayıcıya göre değişir. Şemaya uygun bir JSON, içeriğin doğru olduğu anlamına gelmez; bu yüzden tarihlerin mantıklı aralıkta olması, tutarların pozitif olması ve il adının geçerli listede bulunması gibi iş kurallarını kontrol eden ikinci bir doğrulama katmanı ekle. Doğrulamadan geçemeyen kayıtları sessizce düzeltmek yerine hata nedeniyle birlikte ayrı bir kuyruğa al. Bu katman kod olduğu için deterministik olarak test edilebilir.',
      },
      {
        heading: 'Uydurmayı önlemek: bulunamadı da bir cevaptır',
        body:
          'Model, dokümanda olmayan bir alanı doldurmak için makul görünen bir değer üretmeye meyillidir. Her alan için null veya “bulunamadı” seçeneğine açıkça izin ver ve prompt’ta uydurmak yerine bunu kullanmasını iste. Ayrıca her değer için dokümandan kısa bir kanıt alıntısı istemek hem doğrulamayı kolaylaştırır hem de uydurmayı azaltır; alıntının gerçekten dokümanda geçtiğini kodla kontrol edebilirsin. Kanıtı bulunmayan değerler insan incelemesine yönlendirilebilir.',
      },
      {
        heading: 'Doğruluğu alan bazında ölç',
        body:
          'Elle etiketlenmiş ve gerçek doküman çeşitliliğini temsil eden bir örnek set hazırla; kolay, zor, eksik bilgili ve kötü taranmış dokümanları dahil et. Ölçümü tek bir genel puanla değil alan bazında yap, çünkü tarih alanı çok iyi çıkarken yorum gerektiren bir alan zayıf kalabilir. Alan tipine uygun karşılaştırma kuralları kullan: tam eşleşme, normalleştirilmiş eşleşme veya sayısal tolerans. Prompt, model veya şema değiştiğinde bu seti yeniden koştur ve alan bazında farkları raporla.',
      },
      {
        heading: 'Hat tasarımı: insan döngüde',
        body:
          'Her kaydı otomatik kabul etmek yerine güven sinyallerine göre yönlendir: doğrulamadan geçen ve kanıtı bulunan kayıtlar otomatik akabilir, diğerleri insan incelemesine gider. İnceleyicinin yaptığı düzeltmeler değerli yeni etiketli örneklerdir; bunları örnek setine ekleyerek sistemi sürekli iyileştir. Kişisel veri içeren dokümanlarda hangi model ve sağlayıcının kullanılabileceğini ve logların nerede tutulacağını proje başında bilgi güvenliği ekibiyle netleştir. Hacim büyüdükçe maliyeti ve gecikmeyi de izle; basit alanlar için kurala dayalı yöntemler veya küçük modeller yeterli olabilir.',
      },
    ],
    exercise: {
      title: 'Küçük bir çıkarım hattı kur ve ölç',
      steps: [
        'Kurgusal veya anonimleştirilmiş 20–30 dokümandan oluşan bir set seç (ör. şikayet e-postaları, hasar bildirimleri).',
        '5–8 alanlık bir şema tanımla; her alanın tipini, izin verilen değerlerini ve iş tanımını yaz.',
        'Dokümanları elle etiketle; ardından structured output ve kanıt alıntısı isteyen bir çıkarım prompt’u hazırla.',
        'Şema dışı iş kurallarını ve alıntının dokümanda geçip geçmediğini kontrol eden bir doğrulama kodu yaz.',
        'Alan bazında doğruluğu hesapla, en zayıf alan için prompt’u veya şema tanımını iyileştirip ölçümü tekrarla.',
      ],
      outcome: 'Şema, doğrulama katmanı ve alan bazında doğruluk raporu içeren, tekrar ölçülebilir bir bilgi çıkarım prototipi.',
    },
    prompts: [
      {
        title: 'Kanıtlı bilgi çıkarımı',
        prompt:
          'Görev: Aşağıdaki dokümandan yalnızca şemadaki alanları çıkar.\nŞema:\n- olay_tarihi (YYYY-AA-GG): Olayın gerçekleştiği tarih, bildirim tarihi değil.\n- hasar_tipi: [izin verilen değerler listesi]\n- tahmini_tutar (sayı, TL): Dokümanda açıkça geçen tutar.\n- [diğer alanlar ve tanımları]\nKurallar: Dokümanda olmayan bilgiyi uydurma, bu durumda değeri null yap. Her alan için dokümandan birebir kısa bir kanıt alıntısı ver. Emin olmadığın alanları “belirsiz” listesine ekle.\nÇıktı: Yalnızca alanlar, kanitlar ve belirsiz anahtarlarını içeren bir JSON nesnesi.\nDoküman: [doküman metni]',
        tip: 'Gerçek müşteri dokümanlarıyla çalışmadan önce kullanılacak model ve sağlayıcının şirket veri politikasına uygun olduğunu teyit et.',
      },
      {
        title: 'Hata analizi',
        prompt:
          'Aşağıda bir alan için modelin çıkardığı değerler ile doğru etiketlerin farklı olduğu örnekler var: [örnekler]\nHataları türlerine göre grupla (alan tanımı belirsizliği, dokümanda çelişki, okuma hatası, uydurma vb.).\nHer grup için şema tanımında veya prompt’ta yapılabilecek bir iyileştirme öner.',
      },
    ],
    pitfalls: [
      'Şemaya uygun JSON’u doğru veri sanıp iş kuralı doğrulamasını atlamak.',
      'Modelin null yerine makul görünen değerler uydurup uydurmadığını ölçmeden canlıya çıkmak.',
      'Doğruluğu tek bir genel puanla raporlayıp zayıf alanları gizlemek.',
    ],
    resources: [
      { title: 'Kullanılan LLM sağlayıcısının structured output dokümantasyonu', type: 'okuma', note: 'Şema desteği ve sınırlamaları sağlayıcıya göre değişir; projede kullanılan sağlayıcının güncel resmi dokümanını esas al.' },
      { title: 'Şirket AI kullanım ve veri sınıflandırma politikası', type: 'iç-kaynak', note: 'Kişisel veri içeren dokümanların hangi model ve sağlayıcıyla işlenebileceğini belirler; güncel sürüm için bilgi güvenliği ekibine danış.' },
    ],
  },
  {
    id: 'data-06-fine-tuning-karari',
    track: 'data',
    level: 3,
    title: 'Model değerlendirme ve doğru yaklaşımı seçmek: prompt, RAG mı fine-tuning mi?',
    summary:
      'Bir AI problemini çözmek için prompt iyileştirme, RAG, fine-tuning ve klasik ML seçenekleri arasında kanıta dayalı karar vermeyi öğren; doğru metrikleri seç, veriyi doğru böl ve yaklaşımları adil biçimde karşılaştır.',
    durationMin: 180,
    goals: ['build-ai-features', 'lead-ai-projects'],
    tags: ['ml-basics', 'evals', 'rag'],
    outcomes: [
      'Prompt, RAG, fine-tuning ve klasik ML yaklaşımlarının hangi problem türlerine uygun olduğunu açıklayabilirsin.',
      'Görev tipine uygun değerlendirme metriklerini seçip eğitim, doğrulama ve test verisini doğru ayırabilirsin.',
      'Yaklaşımları aynı test setinde, maliyet ve gecikmeyi de hesaba katarak karşılaştırabilirsin.',
      'Müşteriye yaklaşım önerini kanıt ve risklerle birlikte sunabilirsin.',
    ],
    lesson: [
      {
        heading: 'Önce problemi doğru adlandır',
        body:
          'Birçok proje “modeli fine-tune edelim” fikriyle başlar, oysa sorun çoğu zaman eksik bilgi ya da kötü tanımlanmış bir görevdir. Model şirkete özgü ve güncel bilgiye ihtiyaç duyuyorsa bu bir bilgi erişimi problemidir ve RAG daha uygundur. Model bilgiye sahip ama istenen format, ton veya sınıflandırma kalıbını tutarlı uygulamıyorsa önce prompt ve örneklerle başlanır; bu yetmezse fine-tuning değerlendirilebilir. Sabit kategorilere sınıflandırma veya sayısal tahmin gibi iyi tanımlı görevlerde, yeterli etiketli veri varsa klasik ML modelleri daha ucuz, hızlı ve açıklanabilir olabilir.',
      },
      {
        heading: 'Önerilen sıra: basitten karmaşığa',
        body:
          'Pratikte iyi işleyen sıra şudur: güçlü bir temel çizgi oluşturan iyi bir prompt, gerekiyorsa few-shot örnekler, bilgi eksikse RAG ve ancak bunlar ölçülebilir biçimde yetersiz kaldığında fine-tuning. Her adım bir öncekine göre geliştirme süresi, veri ihtiyacı ve bakım maliyeti açısından daha pahalıdır. Fine-tuning ayrıca etiketli veri hazırlığı, eğitim altyapısı, model sürümleme ve temel model güncellendiğinde yeniden eğitim gibi süregelen yükler getirir. Bu sırayı atlamak için ölçülmüş bir gerekçe olmalıdır.',
      },
      {
        heading: 'Değerlendirme tasarımı: metrik ve veri bölme',
        body:
          'Sınıflandırmada doğruluk (accuracy) tek başına yanıltıcı olabilir; dengesiz sınıflarda precision, recall, F1 ve hata matrisine bakmak gerekir. Üretken görevlerde rubrikli insan değerlendirmesi, referans tabanlı kontroller ve kalibre edilmiş LLM-as-judge birlikte kullanılabilir. Test setini en baştan ayır ve hiçbir prompt veya model ayarını ona bakarak yapma; aksi halde sonuçlar gerçekte olduğundan iyi görünür. Fine-tuning verisiyle test verisinin çakışmadığından emin ol ve zamana bağlı verilerde test setini en güncel dönemden seç.',
      },
      {
        heading: 'Karşılaştırmayı adil yap',
        body:
          'Yaklaşımları aynı test setinde, aynı metriklerle ve aynı koşullarda karşılaştır. Kaliteyle birlikte istek başına maliyeti, gecikmeyi ve operasyon yükünü de tabloya ekle; küçük bir kalite artışı, maliyeti katlayan bir çözümü haklı çıkarmayabilir. Ortalama puanın yanında hata örneklerini de incele, çünkü iki yaklaşım aynı puanı alıp iş açısından çok farklı ağırlıkta hatalar yapabilir. Küçük test setlerinde puan farklarının rastlantısal olabileceğini unutma ve sonuçları buna göre yorumla.',
      },
      {
        heading: 'Müşteriye kanıtla önermek',
        body:
          'Danışman olarak görevin en etkileyici teknolojiyi değil, müşterinin problemine en uygun ve sürdürülebilir çözümü önermektir. Önerini; denenen yaklaşımları, test setini, metrikleri, maliyet ve gecikme karşılaştırmasını ve kalan riskleri içeren kısa bir karar dokümanıyla sun. Fine-tuning veya RAG için kullanılacak verinin müşteri tarafından bu amaçla kullanılmasına izin verildiğini ve hangi ortamda işleneceğini yazılı olarak netleştir. Bu disiplin, pilottan canlıya geçişte en çok sorulan sorulara önceden cevap verir.',
      },
    ],
    exercise: {
      title: 'Üç yaklaşımı aynı problemde karşılaştır',
      steps: [
        'Bir sınıflandırma veya çıkarım problemi seç (ör. müşteri taleplerini kategorilere ayırmak) ve kurgusal ya da anonimleştirilmiş, etiketli bir veri seti hazırla.',
        'Veriyi eğitim, doğrulama ve test olarak ayır; test setini kilitle ve yalnızca son karşılaştırmada kullan.',
        'Zero-shot prompt, few-shot prompt ve klasik bir ML modeli (ör. metin özellikleriyle lojistik regresyon) ile temel sonuçları üret.',
        'Precision, recall, F1, istek başına maliyet ve gecikmeyi içeren bir karşılaştırma tablosu oluştur ve hata örneklerini incele.',
        'Fine-tuning veya RAG’in gerekli olup olmadığını gerekçelendiren bir sayfalık karar notu yaz.',
      ],
      outcome: 'Aynı test setinde ölçülmüş üç yaklaşımın karşılaştırması ve kanıta dayalı bir yaklaşım önerisi.',
    },
    prompts: [
      {
        title: 'Yaklaşım seçimi danışmanı',
        prompt:
          'Rol: ML ve LLM projelerinde deneyimli bir çözüm mimarısın.\nBağlam: Problem: [görev tanımı]. Mevcut veri: [etiketli örnek sayısı, veri tipi, güncellenme sıklığı]. Kısıtlar: [gecikme, maliyet, veri yerelliği, açıklanabilirlik]. Şu ana kadar denenen: [yaklaşım ve sonuçları].\nGörev: Prompt iyileştirme, RAG, fine-tuning ve klasik ML seçeneklerini bu problem için değerlendir.\nFormat: Her seçenek için uygunluk gerekçesi, gereken veri ve emek, riskler ve başarıyı ölçecek metrik. En sonda önerdiğin sırayı ve bir sonraki adımda ölçmem gereken şeyi yaz.\nVerilmeyen bilgileri varsayma; eksikleri soru olarak listele.',
        tip: 'Modelin önerisini sonuç değil hipotez olarak al; kararı kendi test setindeki ölçüm verir.',
      },
      {
        title: 'Metrik ve değerlendirme planı',
        prompt:
          'Aşağıdaki görev için bir değerlendirme planı hazırla: [görev, sınıf dağılımı veya çıktı tipi]\nUygun metrikleri ve neden seçildiklerini yaz.\nZamana bağlılık ve veri sızıntısı riskini dikkate alan bir veri bölme stratejisi öner.\nHata analizinde bakılması gereken örnek türlerini listele.',
      },
    ],
    pitfalls: [
      'Problemi analiz etmeden, eksik bilgi sorununu fine-tuning ile çözmeye çalışmak.',
      'Test setine bakarak prompt veya hiperparametre ayarlayıp sonuçları şişirmek.',
      'Yalnızca kalite puanını karşılaştırıp maliyet, gecikme ve bakım yükünü göz ardı etmek.',
    ],
    resources: [
      { title: 'scikit-learn resmi dokümantasyonu (model değerlendirme bölümleri)', type: 'okuma', url: 'https://scikit-learn.org/' },
      { title: 'Hugging Face dokümantasyonu', type: 'okuma', url: 'https://huggingface.co/docs', note: 'Fine-tuning kavramları ve model kartları için.' },
    ],
  },
];
