import type { Module } from '../types';

// Ortak Temel: her rol için rotanın başında yer alan modüller.

export const CORE_MODULES: Module[] = [
  {
    id: 'core-01-llm-temelleri',
    track: 'core',
    level: 1,
    title: 'AI ve LLM temelleri: ne yapar, ne yapamaz?',
    summary:
      'Büyük dil modellerinin nasıl çalıştığını teknik detaya boğulmadan anla; token, bağlam penceresi ve halüsinasyon kavramlarıyla aracın sınırlarını bil.',
    durationMin: 60,
    goals: ['productivity', 'responsible-ai'],
    tags: ['llm-basics'],
    outcomes: [
      'Bir LLM’in cevabı nasıl ürettiğini bir meslektaşına iki cümleyle anlatabilirsin.',
      'Token, bağlam penceresi ve temperature kavramlarının günlük kullanıma etkisini bilirsin.',
      'Halüsinasyonun neden olduğunu ve hangi işlerde daha riskli olduğunu ayırt edebilirsin.',
    ],
    lesson: [
      {
        heading: 'Bir sonraki kelimeyi tahmin eden çok büyük bir model',
        body:
          'LLM (büyük dil modeli), devasa miktarda metinle eğitilmiş ve bir metnin devamında en olası parçayı tahmin eden bir modeldir. “Düşünmez” ya da bir veritabanından cevap çekmez; öğrendiği kalıplardan yola çıkarak akıcı ve çoğu zaman doğru metin üretir. Bu yüzden dil, özetleme, yeniden yazma ve kod gibi kalıbı güçlü işlerde çok iyidir; kesin bilgi ve güncel veri gerektiren işlerde ise doğrulama ister.',
      },
      {
        heading: 'Token ve bağlam penceresi',
        body:
          'Model metni kelimeler yerine token denen parçalarla işler; Türkçede bir kelime genellikle birkaç token’a bölünür. Bağlam penceresi, modelin tek seferde “görebildiği” toplam metin miktarıdır: senin mesajın, eklediğin dokümanlar ve sohbet geçmişi buna dahildir. Çok uzun bir sohbette ilk verdiğin talimatlar etkisini kaybedebilir; önemli işlerde yeni bir sohbet açıp bağlamı derli toplu vermek daha iyi sonuç verir. Ücretli API’lerde maliyet de token sayısına göre hesaplanır.',
      },
      {
        heading: 'Halüsinasyon: emin görünen yanlışlar',
        body:
          'Model, bilmediği bir şeyi “bilmiyorum” demek yerine makul görünen bir cevap üretebilir: var olmayan bir kütüphane fonksiyonu, uydurma bir kaynak ya da yanlış bir mevzuat maddesi gibi. Buna halüsinasyon denir ve modelin üslubu ne kadar emin olursa olsun ortaya çıkabilir. Rakam, isim, tarih, mevzuat ve kod API’leri her zaman kontrol edilmesi gereken alanlardır.',
      },
      {
        heading: 'Temperature ve tutarlılık',
        body:
          'Aynı soruya her seferinde farklı cevap almak normaldir; modelin çıktısında bir miktar rastgelelik vardır. Bazı araçlar ve API’ler bunu temperature gibi ayarlarla kontrol etmeye izin verir: düşük değer daha tutarlı, yüksek değer daha yaratıcı sonuç verir. Fikir üretirken çeşitlilik işine yarar; test senaryosu ya da veri çıkarımı gibi işlerde tutarlılık istersin.',
      },
      {
        heading: 'Doğru işe doğru araç',
        body:
          'AI en çok taslak üretme, özetleme, dönüştürme, açıklama ve fikir çoğaltma işlerinde zaman kazandırır. Son karar, sorumluluk ve doğrulama ise sende kalır. İyi bir başlangıç kuralı: çıktıyı kontrol etmeye harcayacağın süre, işi kendin yapma süresinden kısaysa AI’ı kullan.',
      },
    ],
    exercise: {
      title: 'Modelin sınırlarını kendin gör',
      steps: [
        'Şirketin onayladığı bir AI aracında, iyi bildiğin bir konuda 5 soru sor.',
        'Cevaplardaki doğru, eksik ve yanlış bilgileri işaretle.',
        'Bir soruda modelden kaynak iste ve verdiği kaynağın gerçekten var olup olmadığını kontrol et.',
        'Aynı soruyu yeni bir sohbette tekrar sor ve iki cevap arasındaki farkları not et.',
      ],
      outcome: 'Hangi tür sorularda modele güvenebileceğine, hangilerinde mutlaka doğrulaman gerektiğine dair kişisel bir kontrol listesi.',
    },
    prompts: [
      {
        title: 'Belirsizliği görünür kılmak',
        prompt:
          '[Soru]. Cevabında emin olduğun ve emin olmadığın kısımları ayrı ayrı belirt. Bilmiyorsan uydurma, “bilmiyorum” de.',
        tip: 'Halüsinasyonu tamamen engellemez ama riskli kısımları fark etmeni kolaylaştırır.',
      },
    ],
    pitfalls: [
      'Modeli bir arama motoru ya da güncel bilgi kaynağı gibi kullanmak.',
      'Akıcı ve kendinden emin cevabı doğru cevapla karıştırmak.',
      'Çok uzun sohbetlerde ilk talimatların hâlâ geçerli olduğunu varsaymak.',
    ],
    resources: [
      { title: 'AI Community “LLM’e giriş” oturum kaydı', type: 'iç-kaynak', note: 'Topluluk kanalındaki kayıtlar klasöründe.' },
    ],
  },
  {
    id: 'core-02-prompt-101',
    track: 'core',
    level: 1,
    title: 'Prompt Engineering 101',
    summary:
      'İyi bir prompt’un dört parçasını (rol, bağlam, görev, format) öğren; tek seferde değil, iterasyonla daha iyi sonuç almayı alışkanlık haline getir.',
    durationMin: 90,
    goals: ['productivity', 'build-ai-features'],
    tags: ['prompt', 'llm-basics'],
    outcomes: [
      'Bir isteği rol, bağlam, görev ve format olarak yapılandırabilirsin.',
      'Örnek vererek (few-shot) modelin çıktısını istediğin kalıba sokabilirsin.',
      'Kötü bir cevabı “tekrar sor” yerine hedefli geri bildirimle düzeltebilirsin.',
      'Sık kullandığın istekleri ekiple paylaşılabilir şablonlara dönüştürebilirsin.',
    ],
    lesson: [
      {
        heading: 'Model ne bildiğini değil, ne verdiğini kullanır',
        body:
          'Dil modeli senin projenin adını, müşterinin kısıtlarını ya da ekibin kod standardını bilmez. Cevabın kalitesi büyük ölçüde prompt’a koyduğun bağlama bağlıdır. “Bir e-posta yaz” ile “Gecikmeyi müşteriye açıklayan, özür dileyen ama sorumluluğu netleştiren, 120 kelimeyi geçmeyen bir e-posta yaz” arasındaki fark, modelin değil senin farkındır.',
      },
      {
        heading: 'Dört parça: rol, bağlam, görev, format',
        body:
          'Rol, modelin hangi bakış açısıyla cevap vereceğini belirler (“kıdemli bir test mühendisi olarak”). Bağlam, işin arka planıdır: hedef kitle, kısıtlar, elindeki veri. Görev, tek ve net bir fiille ifade edilmelidir (“listele”, “karşılaştır”, “yeniden yaz”). Format ise çıktının şeklidir: tablo, madde, JSON, kelime sınırı. Bu dördünü yazmak 30 saniye sürer, yanlış cevapla uğraşmak ise dakikalar.',
      },
      {
        heading: 'Örnek göstermek, tarif etmekten güçlüdür',
        body:
          'İstediğin çıktıdan bir-iki örnek vermek (few-shot), uzun açıklamalardan daha tutarlı sonuç verir. Özellikle sınıflandırma, isimlendirme ya da belirli bir yazım tonu istediğinde “şu iki örnek gibi” demek işe yarar. Örneklerini gerçek veriye benzet ama müşteri verisi kullanma; anonimleştir.',
      },
      {
        heading: 'İterasyon: ilk cevap taslaktır',
        body:
          'İlk çıktıyı bir taslak gibi değerlendir ve neyin eksik olduğunu söyle: “Daha kısa”, “3. maddeyi teknik olmayan biri için yeniden yaz”, “Varsayımlarını ayrı listele”. Modelden önce soru sormasını istemek de güçlü bir tekniktir: “Başlamadan önce eksik bilgi varsa bana sor.” Karmaşık işlerde adım adım ilerlemesini istemek hataları azaltır.',
      },
      {
        heading: 'İyi prompt’u şablona çevir',
        body:
          'Bir prompt üç kez işine yaradıysa onu şablona çevir: değişken kısımları [köşeli parantez] ile işaretle ve ekip wiki’sine ya da AI Community kanalına koy. Böylece herkes sıfırdan başlamaz, iyi pratikler yayılır.',
      },
    ],
    exercise: {
      title: 'Aynı isteği üç seviyede yaz',
      steps: [
        'Bu hafta yaptığın gerçek bir işi seç (ör. toplantı özeti, test senaryosu, durum e-postası).',
        'Önce tek cümlelik bir prompt yaz ve çıktıyı kaydet.',
        'Aynı isteği rol + bağlam + görev + format ile yeniden yaz; çıktıyı karşılaştır.',
        'Bir örnek ekleyerek üçüncü versiyonu dene ve modelden eksik bilgi için soru sormasını iste.',
        'En iyi versiyonu değişkenleri işaretlenmiş bir şablon olarak kaydet.',
      ],
      outcome: 'Kendi işine özel, tekrar kullanılabilir bir prompt şablonu ve “önce/sonra” karşılaştırması.',
    },
    prompts: [
      {
        title: 'Yapılandırılmış prompt şablonu',
        prompt:
          'Rol: Sen [rol] olarak davranıyorsun.\nBağlam: [proje / hedef kitle / kısıtlar].\nGörev: [tek net görev].\nFormat: [tablo / madde / en fazla N kelime].\nBaşlamadan önce eksik bilgi varsa bana en fazla 3 soru sor.',
        tip: 'Köşeli parantezleri doldurmadan göndermemeyi alışkanlık edin.',
      },
      {
        title: 'Hedefli geri bildirim',
        prompt:
          'Cevabın iyi ama iki şeyi değiştir: 1) Teknik olmayan bir yönetici için sadeleştir, 2) Riskleri ayrı bir başlık altında 3 maddeyle listele.',
      },
    ],
    pitfalls: [
      'Tek cümlelik prompt’la iyi sonuç bekleyip, kötü sonuçta aracı suçlamak.',
      'Müşteri adı, kişisel veri veya gizli kodu onaysız araçlara yapıştırmak.',
      'İlk cevabı kontrol etmeden kullanmak; model emin görünse de yanılabilir.',
    ],
    resources: [
      { title: 'Prompt Engineering Guide (topluluk rehberi)', type: 'okuma', url: 'https://www.promptingguide.ai/' },
      { title: 'AI Community prompt şablon kütüphanesi', type: 'iç-kaynak', note: 'Topluluk kanalının sabitlenmiş mesajlarında.' },
    ],
  },
  {
    id: 'core-03-sorumlu-ai',
    track: 'core',
    level: 1,
    title: 'Sorumlu ve güvenli AI kullanımı',
    summary:
      'Müşteri verisi, kişisel veri ve gizli kodla çalışırken hangi araca neyi verebileceğini, AI çıktısının sorumluluğunun neden sende olduğunu öğren.',
    durationMin: 60,
    goals: ['responsible-ai'],
    tags: ['responsible-ai', 'llm-security'],
    outcomes: [
      'Bir bilginin AI aracına girilip girilemeyeceğine karar veren basit bir kontrol yapabilirsin.',
      'KVKK/GDPR ve müşteri sözleşmelerinin AI kullanımına etkisini genel hatlarıyla bilirsin.',
      'AI ile üretilmiş içeriği doğrulama ve gerektiğinde şeffafça belirtme alışkanlığı kazanırsın.',
    ],
    lesson: [
      {
        heading: 'Altın kural: veri nereye gidiyor?',
        body:
          'Bir AI aracına yazdığın her şey o aracı sağlayan şirketin sunucularına gider. Bazı araçlar bu veriyi model eğitiminde kullanabilir, bazıları kurumsal sözleşmeyle bunu yapmaz. Bu yüzden ilk soru her zaman “Bu araç şirketimiz tarafından onaylı mı ve bu veri bu araca girebilir mi?” olmalıdır. Emin değilsen yapıştırma; önce sor.',
      },
      {
        heading: 'Üç renkli veri kontrolü',
        body:
          'Basit bir sınıflandırma işini kolaylaştırır. Yeşil: herkese açık bilgi, genel teknik sorular, kendi yazdığın anonim örnekler. Sarı: iç dokümanlar, mimari detaylar, kod parçaları; yalnızca şirketin onayladığı kurumsal araçlarda. Kırmızı: müşteri verisi, kişisel veri, şifre, API anahtarı, sözleşme gereği gizli bilgi; müşteri açıkça izin vermedikçe ve özel bir onay yoksa hiçbir AI aracına girmez.',
      },
      {
        heading: 'Müşteri projelerinde ek kurallar',
        body:
          'Danışmanlık işinde müşterinin kendi AI politikası bizimkinden daha sıkı olabilir. Bazı bankalar ve kamu kurumları kodlarının dış araçlara gönderilmesini sözleşmeyle yasaklar. Projeye başlarken müşterinin AI kullanım kurallarını proje yöneticine sormak ve ekipte açıkça konuşmak, sonradan yaşanacak ciddi sorunları önler.',
      },
      {
        heading: 'Çıktının sorumluluğu sende',
        body:
          'AI’ın ürettiği kod, metin ya da analiz senin adınla teslim edildiğinde sorumluluğu da sana aittir. Kodda güvenlik açığı, metinde yanlış bilgi ya da başka bir eserden alınmış içerik olabilir. Teslim etmeden önce oku, test et, kaynakları kontrol et; ekip kuralları gerektiriyorsa AI kullandığını belirt.',
      },
      {
        heading: 'Prompt injection’dan haberdar ol',
        body:
          'AI’a bir web sayfası, e-posta ya da doküman verdiğinde, o içeriğin içine gizlenmiş talimatlar modeli yönlendirmeye çalışabilir. Buna prompt injection denir. Günlük kullanımda bunun anlamı şudur: dış kaynaktan gelen içeriği işleyen bir AI’ın çıktısını, özellikle bir işlem yaptırıyorsa, körü körüne uygulama.',
      },
    ],
    exercise: {
      title: 'Kendi işinin veri haritasını çıkar',
      steps: [
        'Son iki haftada AI ile yaptığın ya da yapmak istediğin 5 işi listele.',
        'Her işte kullanılan veriyi yeşil, sarı veya kırmızı olarak sınıflandır.',
        'Kırmızı veri içeren işler için veriyi anonimleştirerek nasıl yapabileceğini yaz.',
        'Projendeki müşterinin AI kullanım kuralını bilmiyorsan proje yöneticine sor ve notunu ekle.',
      ],
      outcome: 'Projene özel, ekiple paylaşabileceğin tek sayfalık bir “AI’a ne verebilirim?” rehberi.',
    },
    prompts: [
      {
        title: 'Anonimleştirme yardımcısı',
        prompt:
          'Aşağıdaki metinde kişi adları, şirket adları, e-posta, telefon, TCKN ve hesap numarası gibi bilgileri [KİŞİ_1], [ŞİRKET_1] gibi yer tutucularla değiştir. Değiştirdiğin her şeyin listesini en sona ekle.\n\n[Kurgusal ya da zaten paylaşılabilir örnek metin]',
        tip: 'Bunu yalnızca zaten paylaşılmasına izin verilen veride antrenman için kullan; gerçek müşteri verisini anonimleştirmek için onaylı yerel araçları tercih et.',
      },
    ],
    pitfalls: [
      '“Sadece küçük bir parça” diyerek müşteri kodunu ya da loglarını onaysız bir araca yapıştırmak.',
      'Log ve hata mesajlarının içinde kişisel veri ya da token olabileceğini unutmak.',
      'AI çıktısını kontrol etmeden müşteriye ya da canlı ortama göndermek.',
    ],
    resources: [
      { title: 'Şirket içi AI kullanım politikası', type: 'iç-kaynak', note: 'Güncel sürüm için Bilgi Güvenliği ekibine danış.' },
      { title: 'OWASP Top 10 for LLM Applications', type: 'okuma', url: 'https://owasp.org/www-project-top-10-for-large-language-model-applications/' },
    ],
  },
  {
    id: 'core-04-gunluk-is-akisi',
    track: 'core',
    level: 1,
    title: 'Günlük işte AI: özetleme, yazışma, araştırma',
    summary:
      'Toplantı notu, e-posta, doküman özeti ve konu araştırması gibi her rolün yaptığı işlerde AI’ı güvenle ve doğrulayarak kullan.',
    durationMin: 75,
    goals: ['productivity'],
    tags: ['meetings', 'prompt'],
    outcomes: [
      'Uzun bir dokümanı hedef kitleye göre farklı uzunluklarda özetleyebilirsin.',
      'Zor bir e-postayı tonunu kontrol ederek taslaklayabilirsin.',
      'Yeni bir konuyu AI ile hızla öğrenip öğrendiklerini doğrulayabilirsin.',
    ],
    lesson: [
      {
        heading: 'Özetleme: kim için, ne kadar?',
        body:
          'İyi bir özet okuyucuya göre değişir. Bir yönetici için kararlar ve riskler, bir geliştirici için teknik detaylar, yeni katılan biri için bağlam önemlidir. Özet isterken hedef kitleyi, uzunluğu ve neyi kesinlikle atlamaması gerektiğini söyle. Uzun dokümanlarda önce bölüm bölüm özet, sonra genel özet istemek kaybı azaltır.',
      },
      {
        heading: 'Yazışma: ton ve netlik',
        body:
          'AI özellikle zor e-postalarda işe yarar: gecikme bildirimi, kapsam dışı talebe hayır demek, hatırlatma. Ona durumu, ilişkiyi (müşteri, yönetici, ekip arkadaşı) ve istediğin tonu anlat. Çıkan taslağı mutlaka kendi sesine uyarla; müşteri tamamen AI ile yazılmış gibi duran bir metinden rahatsız olabilir.',
      },
      {
        heading: 'Araştırma: öğren ama doğrula',
        body:
          'Yeni bir konuyu öğrenirken AI’dan önce genel bir çerçeve, sonra temel kavramlar, sonra “yeni başlayanların sık yaptığı hatalar” isteyebilirsin. Kendini sınaması için sana soru sormasını istemek öğrenmeyi hızlandırır. Ancak sürüm numarası, fiyat, mevzuat ve güncel gelişmeler gibi bilgileri resmi kaynaklardan kontrol et; modelin bilgisi belli bir tarihte kesilmiştir.',
      },
      {
        heading: 'Toplantılar: kayıttan aksiyona',
        body:
          'Toplantı transkriptinden kararları, açık soruları ve kimin neyi ne zamana kadar yapacağını çıkarmak AI’ın en güçlü kullanım alanlarından biridir. Ancak toplantı kaydı katılımcıların onayıyla alınmalı ve müşteri toplantıları yalnızca onaylı araçlarla işlenmelidir. Çıkan aksiyon listesini göndermeden önce bir katılımcı gözüyle kontrol et.',
      },
    ],
    exercise: {
      title: 'Bir haftalık AI günlüğü',
      steps: [
        'Bir hafta boyunca AI ile yaptığın her işi kısaca not et: iş, kullandığın prompt, harcadığın süre.',
        'Her iş için “zaman kazandırdı / kaybettirdi / fark etmedi” olarak işaretle.',
        'En çok zaman kazandıran iki işin prompt’unu şablona çevir.',
        'Sonuçları AI Community kanalında ya da ekip toplantısında paylaş.',
      ],
      outcome: 'Kendi işinde AI’ın gerçekten nerede işe yaradığını gösteren kişisel bir liste ve iki şablon.',
    },
    prompts: [
      {
        title: 'Hedef kitleye göre özet',
        prompt:
          'Aşağıdaki dokümanı [hedef kitle] için özetle. En fazla [N] madde kullan. Kararları, riskleri ve açık soruları ayrı başlıklarda ver. Dokümanda olmayan hiçbir bilgiyi ekleme.\n\n[Doküman]',
      },
      {
        title: 'Zor e-posta taslağı',
        prompt:
          'Müşteriye [durum] hakkında bir e-posta yazmam gerekiyor. İlişkimiz [resmi / samimi]. Mesajın amacı [amaç]. Kibar ama net ol, 150 kelimeyi geçme, bir sonraki adımı açıkça belirt.',
      },
    ],
    pitfalls: [
      'Özetin, orijinal dokümanda olmayan bilgi eklemediğini kontrol etmemek.',
      'Müşteri toplantı kayıtlarını kişisel ya da onaysız araçlarla işlemek.',
      'AI ile yazılan e-postayı kendi üslubuna uyarlamadan göndermek.',
    ],
    resources: [
      { title: 'Ekip prompt şablonları sayfası', type: 'iç-kaynak', note: 'AI Community wiki’sinde “Günlük işler” başlığı.' },
    ],
  },
];
