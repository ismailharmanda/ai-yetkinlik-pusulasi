import type { Module } from '../types';

// Frontend rotası: AI ile arayüz geliştirmekten sohbet arayüzlerine, güvenli entegrasyona ve generative UI’a.

export const FRONTEND_MODULES: Module[] = [
  {
    id: 'frontend-01-ai-component-development',
    track: 'frontend',
    level: 1,
    title: 'AI ile bileşen geliştirme ve tasarımdan koda',
    summary:
      'Bir tasarımı bileşen ağacına böl, her bileşeni AI’a net bir spesifikasyonla yazdır ve projenin tasarım sistemiyle uyumlu, tüm durumları kapsayan kod elde et.',
    durationMin: 90,
    goals: ['productivity'],
    tags: ['frontend-ai', 'design-gen', 'ai-coding'],
    outcomes: [
      'Bir ekranı AI’a yazdırmadan önce bileşen ağacına ve sorumluluklara bölebilirsin.',
      'Props, durumlar ve varyantları içeren bir bileşen spesifikasyonu yazabilirsin.',
      'Tasarım görselinden üretilen kodu projenin tasarım sistemine uyarlayabilirsin.',
      'Üretilen bileşende sabit metin, inline stil ve eksik durum gibi tipik sorunları yakalayabilirsin.',
    ],
    lesson: [
      {
        heading: 'Önce böl, sonra yazdır',
        body:
          'Bir ekranın tamamını tek prompt’la istemek, yeniden kullanılamayan devasa bir bileşenle sonuçlanır. Önce ekranı bileşen ağacına ayır: hangi parça yeniden kullanılabilir, hangisi sayfaya özel, veri nerede tutuluyor. Bu ayrımı AI ile birlikte de yapabilirsin, ama son kararı projenin mimarisini bilen sen verirsin. Küçük bileşenler hem daha doğru üretilir hem de review’da daha kolay okunur.',
      },
      {
        heading: 'Bileşeni tarif etmek',
        body:
          'İyi bir bileşen isteği; framework ve sürümü (React, Angular, Vue), styling yaklaşımını (CSS Modules, Tailwind, tasarım sistemi), props ve tiplerini, varyantları ve durumları içerir. Durumlar en çok unutulan kısımdır: yükleniyor, boş, hata, devre dışı ve beklenenden uzun içerik. TypeScript tiplerini önce kendin yazıp AI’dan bileşeni bu tiplere göre istemek, sözleşmeyi senin kontrolünde tutar. Projeden benzer bir bileşeni örnek göstermek, isimlendirme ve klasör yapısında tutarlılık sağlar.',
      },
      {
        heading: 'Tasarımdan koda: görsel bir başlangıçtır',
        body:
          'Birçok AI aracı ekran görüntüsünden veya tasarım dosyasından kod iskeleti çıkarabilir; bu, boş sayfadan başlamaktan çok daha hızlıdır. Ancak üretilen kod genellikle sabit piksel değerleri, tasarım sisteminde olmayan renkler ve gereksiz sarmalayıcı div’ler içerir. Prompt’ta tasarım token’larını ve kullanılacak hazır bileşenleri açıkça belirt: “Button, Card ve Stack bileşenlerimizi kullan, renkleri yalnızca tema değişkenlerinden al.” Ortaya çıkan kodu tasarımcıyla birlikte gözden geçir; hedef piksel mükemmelliği değil, tasarım sistemine uyumdur.',
      },
      {
        heading: 'Üretilen bileşeni gözden geçir',
        body:
          'AI’ın yazdığı bileşende tipik sorunlara bak: arayüze gömülmüş sabit metinler (çoklu dil desteğini bozar), inline stiller, gereksiz yeni bağımlılıklar, dar ekranda taşan yerleşim ve klavyeyle erişilemeyen tıklanabilir div’ler. Bileşeni Storybook gibi izole bir ortamda tüm durumlarıyla görmek bu sorunları hızla ortaya çıkarır. Anlamadığın bir hook ya da efekt varsa AI’dan açıklamasını iste. Anlamadığın kodu MR’a koyma.',
      },
      {
        heading: 'Tasarımlar da gizli bilgidir',
        body:
          'Henüz yayınlanmamış bir müşteri ürününün ekranları kod kadar gizlidir; rakiplerin görmemesi gereken iş fikirleri içerebilir. Tasarım görsellerini ve ekran görüntülerini yalnızca şirketin onayladığı araçlara yükle. Ekran görüntüsünde gerçek müşteri adı, hesap numarası veya başka bir kişisel veri görünüyorsa önce bunları maskele. Şüpheye düştüğünde görsel yerine yapının yazılı bir tarifini vermek de çoğu zaman yeterlidir.',
      },
    ],
    exercise: {
      title: 'Bir ekranı parçala ve bir bileşeni uçtan uca üret',
      steps: [
        'Sprintteki bir ekran tasarımını seç ve bileşen ağacını kağıda veya bir dokümana çiz.',
        'Ağaçtaki en küçük yeniden kullanılabilir bileşen için TypeScript props tiplerini kendin yaz.',
        'Bileşen spesifikasyonu prompt’uyla bileşeni ürettir; yükleniyor, boş, hata ve devre dışı durumlarının kapsandığını kontrol et.',
        'Bileşeni izole bir ortamda (Storybook veya basit bir demo sayfası) tüm durumlarıyla görüntüle ve dar ekranda dene.',
        'Sabit metinleri, inline stilleri ve tasarım sistemi dışı değerleri temizleyip MR’a hazırla.',
      ],
      outcome: 'Tasarım sistemine uyumlu, tüm durumları görülebilen bir bileşen ve tekrar kullanılabilir bir bileşen spesifikasyonu şablonu.',
    },
    prompts: [
      {
        title: 'Bileşen spesifikasyonu',
        prompt:
          'Rol: [React/Angular/Vue] ve TypeScript konusunda deneyimli bir frontend geliştirici olarak davran.\nBağlam: Projede [tasarım sistemi / bileşen kütüphanesi] ve [styling yaklaşımı] kullanılıyor. Örnek bileşen: [mevcut bir bileşenin kodu].\nGörev: Aşağıdaki props tiplerine göre [BileşenAdı] bileşenini yaz.\n[props tipleri]\nDurumlar: yükleniyor, boş, hata, devre dışı. Metinleri sabit yazma, [i18n fonksiyonu] ile al. Yeni bağımlılık ekleme.',
        tip: 'Örnek bileşen vermek, isimlendirme ve dosya yapısında uzun açıklamalardan daha etkilidir.',
      },
      {
        title: 'Görselden bileşen iskeleti',
        prompt:
          'Ekteki ekran görüntüsündeki yapıyı [framework] ile bileşenlere ayır.\nÖnce bileşen ağacını ve her bileşenin sorumluluğunu listele, sonra yalnızca en üst seviye bileşenin iskeletini yaz.\nRenk ve boşluk değerlerini sabit yazma; [tema değişkenleri / tasarım token’ları] kullan.\nEmin olmadığın tasarım kararlarını soru olarak listele.',
      },
    ],
    pitfalls: [
      'Bütün sayfayı tek seferde ürettirip yeniden kullanılamayan dev bir bileşeni kabul etmek.',
      'Yalnızca verinin geldiği mutlu yolu görüp yükleniyor, boş ve hata durumlarını unutmak.',
      'Yayınlanmamış müşteri tasarımlarını onaylanmamış bir araca yüklemek.',
    ],
    resources: [
      { title: 'React resmi dokümantasyonu', type: 'okuma', url: 'https://react.dev/' },
      { title: 'Projenin tasarım sistemi ve bileşen kütüphanesi', type: 'iç-kaynak', note: 'Prompt’a eklemek için tasarım token’larını ve örnek bileşenleri ekibinden al.' },
    ],
  },
  {
    id: 'frontend-02-ai-accessibility-quality',
    track: 'frontend',
    level: 1,
    title: 'AI ile erişilebilirlik ve kod kalitesi',
    summary:
      'AI’ı erişilebilirlik sorunlarını erkenden bulan ve bileşenleri temiz tutan bir yardımcı olarak kullan; sınırlarını bil ve gerçek testle doğrula.',
    durationMin: 75,
    goals: ['quality'],
    tags: ['accessibility', 'code-review', 'frontend-ai'],
    outcomes: [
      'Bir bileşeni AI ile WCAG ilkelerine göre inceletip bulguları önceliklendirebilirsin.',
      'AI’ın önerdiği gereksiz veya yanlış ARIA kullanımını fark edebilirsin.',
      'Klavye ve ekran okuyucuyla temel bir manuel kontrol yapabilirsin.',
      'Büyümüş bir bileşeni AI yardımıyla güvenle bölüp sadeleştirebilirsin.',
    ],
    lesson: [
      {
        heading: 'Erişilebilirlik bir proje gereksinimidir',
        body:
          'Kamu, bankacılık ve sigorta gibi alanlarda erişilebilirlik çoğu zaman sözleşmede veya mevzuatta yer alan bir gereksinimdir; ayrıca daha geniş bir kullanıcı kitlesine hizmet etmek demektir. Uluslararası referans, W3C’nin yayımladığı WCAG yönergeleridir ve algılanabilirlik, kullanılabilirlik, anlaşılabilirlik ve sağlamlık ilkeleri etrafında kurulur. Erişilebilirliği proje sonunda düzeltmeye çalışmak pahalıdır, bileşen yazılırken düşünmek ise neredeyse bedavadır. AI tam bu noktada her bileşene hızlı bir ön kontrol yapmanı sağlar.',
      },
      {
        heading: 'AI ile erişilebilirlik incelemesi',
        body:
          'Bir bileşenin kodunu verip AI’dan WCAG ilkelerine göre bir sorun listesi istediğinde, yaygın hataların çoğunu hızla yakalarsın: etiketsiz form alanları, alternatif metni olmayan görseller, div ile yapılmış butonlar, odak yönetimi olmayan modallar. Bulguları önem derecesine ve ilgili WCAG kriterine göre istemek önceliklendirmeyi kolaylaştırır. Düzeltme önerilerinde önce semantik HTML’i (button, label, nav) tercih etmesini söyle. Her bulguyu kendin doğrula; model bazen yanlış bir kriter numarası verebilir.',
      },
      {
        heading: 'AI’ın sınırlarını bil',
        body:
          'Ne AI ne de otomatik tarama araçları tüm erişilebilirlik sorunlarını bulabilir; akışın mantıklı olup olmadığını, odak sırasının doğal olup olmadığını ve ekran okuyucunun neyi nasıl okuduğunu ancak deneyerek anlarsın. AI’ın tipik bir hatası gereksiz ARIA nitelikleri eklemektir ve yanlış kullanılan ARIA, hiç kullanılmamasından daha kötü sonuç verebilir. Temel kural şudur: yerleşik bir HTML öğesi işi görüyorsa ARIA’ya başvurma. Her ekranı en azından yalnızca klavyeyle ve bir ekran okuyucuyla kısa bir turla dene.',
      },
      {
        heading: 'Kod kalitesi: AI ile refaktör',
        body:
          'Zamanla büyüyen bileşenler karışık state, tekrar eden mantık ve gereksiz yeniden render’larla dolar. AI’dan bir bileşeni sorumluluklarına göre bölmesini, tekrar eden mantığı bir custom hook’a veya servise çıkarmasını ve tipleri sıkılaştırmasını isteyebilirsin. Davranışı korumak için önce mevcut testlerin olduğundan emin ol, yoksa birkaç temel test yazdır. Refaktörü küçük adımlarla yap ve her adımda uygulamayı ve testleri çalıştır.',
      },
      {
        heading: 'Süreçte kalıcı hale getir',
        body:
          'Erişilebilirlik ve kalite kontrolünü kişisel iyi niyete bırakmak yerine sürece yerleştir. Erişilebilirlik lint kurallarını ve axe tabanlı otomatik testleri CI hattına ekle; bunlar her MR’da temel hataları yakalar. MR açmadan önce kullandığın AI kontrol listesi prompt’unu ekip wiki’sine koy. Renk kontrastı ve odak görünürlüğü gibi konuları tasarımcıyla tasarım aşamasında konuşmak, kodda yapılacak düzeltmeleri azaltır.',
      },
    ],
    exercise: {
      title: 'Bir formu erişilebilir ve temiz hale getir',
      steps: [
        'Projende kullanıcı girdisi alan bir form bileşeni seç (ör. giriş, başvuru veya filtre formu).',
        'AI’dan bileşeni WCAG ilkelerine göre incelemesini ve bulguları önem sırasıyla listelemesini iste.',
        'Bulguları semantik HTML’i önceleyerek düzelt; AI’ın önerdiği her ARIA niteliğinin gerçekten gerekli olup olmadığını sorgula.',
        'Formu yalnızca klavyeyle doldur ve bir ekran okuyucuyla (VoiceOver, NVDA veya TalkBack) baştan sona dinle.',
        'Bileşen çok büyükse AI yardımıyla küçük parçalara böl ve testlerin geçtiğini doğrula.',
      ],
      outcome: 'Klavye ve ekran okuyucuyla doğrulanmış, sadeleştirilmiş bir form bileşeni ve ekibinle paylaşabileceğin bir erişilebilirlik kontrol prompt’u.',
    },
    prompts: [
      {
        title: 'Erişilebilirlik incelemesi',
        prompt:
          'Rol: Web erişilebilirliği konusunda deneyimli bir frontend geliştiricisin.\nAşağıdaki [framework] bileşenini WCAG 2.2 AA düzeyine göre incele.\nHer bulgu için: önem (kritik/orta/düşük), ilgili WCAG ilkesi, sorunlu kod parçası, düzeltme önerisi.\nDüzeltmelerde önce semantik HTML kullan; ARIA’yı yalnızca gerekliyse öner ve nedenini açıkla.\n[bileşen kodu]',
        tip: 'Model bir kriter numarası veriyorsa WCAG belgesinden kontrol et.',
      },
      {
        title: 'Güvenli refaktör',
        prompt:
          'Aşağıdaki bileşen yaklaşık [satır sayısı] satır ve birden fazla sorumluluk taşıyor.\nDavranışı değiştirmeden: 1) Sorumlulukları listele, 2) Bileşeni nasıl böleceğini öner, 3) Tekrar eden mantığı bir custom hook’a çıkar.\nKodu adım adım ver; her adımdan sonra neyin test edilmesi gerektiğini yaz.\n[bileşen kodu]',
      },
    ],
    pitfalls: [
      'AI incelemesinden ve otomatik taramadan geçen bir ekranın erişilebilir olduğunu varsaymak.',
      'Her öğeye gereksiz ARIA nitelikleri ekleyerek ekran okuyucu deneyimini bozmak.',
      'Test olmadan büyük bir bileşeni tek seferde refaktör ettirmek.',
    ],
    resources: [
      { title: 'WCAG standartları ve yönergeleri (W3C WAI)', type: 'okuma', url: 'https://www.w3.org/WAI/standards-guidelines/wcag/' },
      { title: 'ARIA Authoring Practices Guide (W3C WAI)', type: 'okuma', url: 'https://www.w3.org/WAI/ARIA/apg/' },
    ],
  },
  {
    id: 'frontend-03-streaming-chat-ui',
    track: 'frontend',
    level: 2,
    title: 'Streaming sohbet arayüzü geliştirmek',
    summary:
      'Kendi backend’in üzerinden gelen token akışını okuyan, iptal edilebilen, güvenli render eden ve erişilebilir bir sohbet arayüzü geliştir.',
    durationMin: 150,
    goals: ['build-ai-features'],
    tags: ['ai-ux', 'llm-api', 'frontend-ai'],
    outcomes: [
      'Tarayıcı, BFF ve LLM sağlayıcısı arasındaki streaming akışını kurgulayabilirsin.',
      'fetch ve ReadableStream ile parça parça gelen yanıtı doğru şekilde okuyabilirsin.',
      'Gönderiliyor, akıyor, tamamlandı, hata ve iptal durumlarını yöneten bir sohbet state’i tasarlayabilirsin.',
      'Akan markdown içeriğini güvenli ve erişilebilir biçimde gösterebilirsin.',
    ],
    lesson: [
      {
        heading: 'Mimari: tarayıcı sağlayıcıyla konuşmaz',
        body:
          'Sohbet arayüzü LLM sağlayıcısına doğrudan değil, kendi backend’ine (BFF, backend for frontend) bağlanır; API anahtarı, sistem prompt’u ve model seçimi orada kalır. Backend sağlayıcıdan gelen akışı okur ve istemciye genellikle Server-Sent Events formatında veya düz bir metin akışı olarak iletir. Böylece kimlik doğrulama, kullanıcı bazlı kota ve loglama tek bir yerde yönetilir. Frontend’in görevi bu akışı sağlam biçimde okumak ve kullanıcıya akıcı bir deneyim sunmaktır.',
      },
      {
        heading: 'Akışı okumak',
        body:
          'Tarayıcının EventSource arayüzü yalnızca GET isteği yapabilir ve istek gövdesi gönderemez; bu yüzden sohbet mesajını POST ile gönderip fetch ile dönen yanıtın gövdesini akış olarak okumak yaygın bir yoldur. Yanıt gövdesi bir ReadableStream’dir; parçaları bir okuyucuyla alır ve TextDecoder ile metne çevirirsin. Dikkat: ağdan gelen bir parça, bir olayın veya çok baytlı bir karakterin ortasında bölünmüş olabilir. Bu yüzden decoder’ı akış moduyla kullan, gelen veriyi bir tamponda biriktir ve yalnızca tamamlanmış olayları işle.',
      },
      {
        heading: 'Durum yönetimi ve iptal',
        body:
          'Bir sohbet mesajının yaşam döngüsünü açık durumlarla modelle: gönderiliyor, akıyor, tamamlandı, hata ve iptal edildi. Kullanıcıya her zaman bir “durdur” düğmesi sun ve bunu AbortController ile isteği keserek uygula; backend de bağlantı kapandığında sağlayıcı isteğini sonlandırmalıdır. Her token’da tüm mesaj listesini yeniden render etmek uzun konuşmalarda arayüzü yavaşlatır; güncellemeleri kısa aralıklarla toplayıp yalnızca aktif mesajı güncelle. Hata durumunda o ana kadar gelen kısmi yanıtı kaybetme ve “yeniden dene” seçeneği sun.',
      },
      {
        heading: 'Akan markdown’u güvenle göstermek',
        body:
          'Modeller yanıtlarını çoğunlukla markdown ile biçimlendirir ve akış sırasında yarım kalmış bir kod bloğu veya liste ekrana gelir. Kullandığın markdown bileşeninin eksik sözdizimini tolere ettiğinden emin ol ve kod bloklarına bir kopyala düğmesi ekle. Model çıktısı güvenilmeyen içeriktir: HTML’e dönüştürülen markdown’u sanitize etmeden asla DOM’a basma. Otomatik kaydırma kullanıcıyı en yeni mesajda tutmalı, ama kullanıcı geçmişi okumak için yukarı kaydırdıysa onu zorla aşağı çekmemelidir.',
      },
      {
        heading: 'Erişilebilirlik ve test',
        body:
          'Ekran okuyucu kullanıcısı için her token’ı aria-live ile duyurmak anlaşılmaz bir gürültüye dönüşür; yanıt tamamlandığında veya cümle bazında duyurmak çok daha iyidir. Mesaj giriş alanı, gönder ve durdur düğmeleri klavyeyle tam kullanılabilir olmalı ve odak mantıklı bir yerde kalmalıdır. Testlerde gerçek modele bağımlı kalma: sabit bir metni gecikmeli parçalar halinde gönderen sahte bir akış yaz ve bölünmüş parça, hata ve iptal senaryolarını bununla test et. Böylece testlerin hızlı, ücretsiz ve tekrarlanabilir olur.',
      },
    ],
    exercise: {
      title: 'Sahte akıştan gerçek sohbete',
      steps: [
        'Sabit bir metni rastgele boyutlu parçalar ve gecikmelerle gönderen sahte bir streaming endpoint’i yaz; yerel bir mock sunucu yeterli.',
        'fetch ve ReadableStream ile akışı okuyan, tamponlama yapan bir hook veya servis yaz; parçaları bilerek karakter ortasından bölerek test et.',
        'Mesaj durumlarını (gönderiliyor, akıyor, tamamlandı, hata, iptal) ve AbortController ile çalışan durdurma düğmesini ekle.',
        'Sanitize edilmiş markdown render’ı ekle ve kullanıcı yukarı kaydırdığında otomatik kaydırmanın durduğunu doğrula.',
        'Ekibinin BFF endpoint’ine bağlanarak aynı arayüzü gerçek modelle dene ve bir ekran okuyucuyla kısa bir tur yap.',
      ],
      outcome: 'Gerçek modele bağlanabilen, iptal edilebilir ve testleri sahte akışla çalışan bir sohbet arayüzü.',
    },
    prompts: [
      {
        title: 'Akış okuyan hook',
        prompt:
          'Rol: Deneyimli bir [React/Angular/Vue] ve TypeScript geliştiricisisin.\nGörev: [endpoint] adresine POST isteğiyle mesaj gönderen ve yanıtı [SSE / düz metin] akışı olarak okuyan bir [hook/servis] yaz.\nGereksinimler: fetch ve ReadableStream kullan; parçaları tamponla ve yalnızca tamamlanmış olayları işle; AbortController ile iptal desteği; durumlar: idle, streaming, done, error, aborted.\nHata durumunda o ana kadar gelen metni koru. Kullandığın her tarayıcı API’sini kısaca açıkla.',
      },
      {
        title: 'Akış testleri',
        prompt:
          'Yukarıdaki hook için testler yaz. Gerçek ağ kullanma; parçaları istediğim gibi bölen sahte bir ReadableStream oluştur.\nSenaryolar: normal akış, bir olayın iki parçaya bölünmesi, çok baytlı bir Türkçe karakterin (ör. “ş”) parçalar arasında bölünmesi, akış ortasında hata, kullanıcı iptali.',
        tip: 'Türkçe karakter senaryosu, tamponlama hatalarını en hızlı ortaya çıkaran testtir.',
      },
    ],
    pitfalls: [
      'Gelen her parçanın tam bir olay veya tam bir karakter olduğunu varsayıp tamponlama yapmamak.',
      'İptal düğmesini yalnızca arayüzde uygulayıp backend ve sağlayıcı isteğini açık bırakmak.',
      'Model çıktısını sanitize etmeden HTML olarak render etmek.',
    ],
    resources: [
      { title: 'MDN: Streams API', type: 'okuma', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Streams_API' },
      { title: 'MDN: Server-sent events', type: 'okuma', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events' },
      { title: 'Ekip içi BFF ve sohbet arayüzü örneği', type: 'iç-kaynak', note: 'AI Community kanalında örnek repo sor.' },
    ],
  },
  {
    id: 'frontend-04-ai-ux-patterns',
    track: 'frontend',
    level: 2,
    title: 'AI özellikleri için UX kalıpları: güven, belirsizlik, hata, geri bildirim',
    summary:
      'Olasılıksal çalışan AI özelliklerinde güveni, belirsizliği, hataları ve kullanıcı geri bildirimini arayüzde nasıl ele alacağını öğren.',
    durationMin: 90,
    goals: ['build-ai-features', 'responsible-ai'],
    tags: ['ai-ux', 'frontend-ai', 'responsible-ai'],
    outcomes: [
      'AI özelliğinin yanılabileceğini hesaba katan bir arayüz akışı tasarlayabilirsin.',
      'AI üretimi içeriği işaretleme, kaynak gösterme ve düzenlenebilir taslak sunma kalıplarını uygulayabilirsin.',
      'Bekleme, hata ve “cevap yok” durumları için eksiksiz bir durum matrisi çıkarabilirsin.',
      'Kullanıcı geri bildirimini ürün kalitesini artıran bir veri kaynağına dönüştürebilirsin.',
    ],
    lesson: [
      {
        heading: 'Olasılıksal davranışa göre tasarlamak',
        body:
          'Klasik arayüzlerde aynı tıklama her zaman aynı sonucu verir; AI özelliklerinde ise aynı girdi farklı ve bazen yanlış çıktılar üretebilir. Bu yüzden tasarıma “ya yanlışsa?” sorusuyla başla: kullanıcı hatayı nasıl fark eder, nasıl düzeltir, düzeltmenin maliyeti nedir? Özelliğin ne yapıp ne yapamadığını ilk kullanımda açıkça söylemek gerçekçi bir beklenti kurar. Abartılı vaatler, ilk hatada güvenin tamamen kaybolmasına yol açar.',
      },
      {
        heading: 'Güven ve şeffaflık',
        body:
          'AI tarafından üretilen içeriği görsel olarak işaretle ve mümkün olduğunda dayandığı kaynakları göster; kullanıcı neyi kontrol etmesi gerektiğini bilmelidir. Çıktıyı nihai karar olarak değil, kullanıcının düzenleyip onaylayacağı bir taslak olarak sunmak hem güveni hem kaliteyi artırır. Kredi, sigorta tazminatı veya sağlık gibi yüksek etkili kararlarda AI yalnızca öneri sunmalı, kararı yetkili bir insan vermelidir. Kullanıcıların zamanla AI’a sorgusuz güvenmeye başlayabileceğini (otomasyon yanlılığı) unutma ve kritik noktalarda kontrolü teşvik et.',
      },
      {
        heading: 'Belirsizlik ve bekleme',
        body:
          'LLM yanıtları saniyeler sürebilir; boş bir ekran yerine akan metin, adım adım ilerleme veya anlamlı bir yükleniyor durumu göster ve her zaman iptal imkanı sun. Modelden gelen güven puanlarını ham yüzde olarak göstermek yanıltıcı olabilir, çünkü bu sayılar çoğu zaman gerçek doğruluk olasılığını yansıtmaz. Bunun yerine belirsizliği dil ve tasarımla ifade et: “Bu alan belgeden okunamadı, lütfen kontrol et” gibi somut uyarılar çok daha faydalıdır. Modelin emin olmadığında tahmin yürütmek yerine bunu söylemesini prompt tarafında da sağlamak gerekir.',
      },
      {
        heading: 'Hata ve kurtarma',
        body:
          'AI özelliklerinin başarısız olma biçimleri çeşitlidir: zaman aşımı, kota aşımı, modelin cevap vermeyi reddetmesi, boş veya alakasız yanıt ve düpedüz yanlış bilgi. Her biri için kullanıcının ne göreceğini ve ne yapabileceğini önceden tasarla: yeniden üret, isteği düzenle, önceki sürüme dön ya da işi manuel yoldan tamamla. Manuel yolun her zaman açık kalması, AI özelliğini bir engel değil bir hızlandırıcı yapar. Hata mesajlarında teknik ayrıntı yerine kullanıcının atabileceği bir sonraki adımı yaz.',
      },
      {
        heading: 'Geri bildirim döngüsü',
        body:
          'Beğendim/beğenmedim düğmeleri tek başına az bilgi verir; olumsuz geri bildirimde kısa bir neden seçimi (yanlış, eksik, alakasız, uygunsuz) çok daha işe yarar. Kullanıcının çıktıyı nasıl düzelttiği de değerli bir sinyaldir ve doğru şekilde toplanırsa değerlendirme setine dönüşebilir. Geri bildirimle birlikte konuşma içeriğini saklayacaksan bunu kullanıcıya açıkça söyle ve kişisel verileri maskele. Toplanan geri bildirimin düzenli olarak incelendiği bir süreç yoksa, düğmeler yalnızca göstermelik kalır.',
      },
    ],
    exercise: {
      title: 'Bir AI özelliği için durum matrisi',
      steps: [
        'Projende var olan veya planlanan bir AI özelliği seç (ör. form doldurma önerisi, doküman özeti, sohbet asistanı).',
        'Özelliğin tüm durumlarını çıkar: ilk kullanım, bekleme, başarılı, kısmi sonuç, cevap yok, hata, kota aşımı, iptal.',
        'Her durum için kullanıcının ne gördüğünü, hangi aksiyonları alabileceğini ve arayüz metnini yaz; AI’dan eksik durumları bulmasını iste.',
        'AI üretimi içeriğin nasıl işaretleneceğini ve kullanıcının çıktıyı nasıl düzenleyip onaylayacağını tasarla.',
        'Matrisi bir tasarımcı ve bir analistle gözden geçirip sprint backlog’una kabul kriteri olarak ekle.',
      ],
      outcome: 'Tasarım, geliştirme ve test için ortak referans olacak bir durum matrisi ve kabul kriterleri.',
    },
    prompts: [
      {
        title: 'Eksik durumları bul',
        prompt:
          'Rol: AI ürünlerinde deneyimli bir UX tasarımcısı ve frontend geliştiricisin.\nBağlam: [AI özelliğinin kısa tanımı], kullanıcılar [hedef kitle].\nAşağıda tasarladığım durumlar var:\n[durum listesi]\nGörev: Eksik kalan durumları bul (hata, belirsizlik, kötüye kullanım ve erişilebilirlik dahil). Her biri için kullanıcının ne görmesi gerektiğini ve önerilen aksiyonu tablo olarak ver.',
      },
      {
        title: 'Arayüz metni önerisi',
        prompt:
          'Aşağıdaki durumlar için Türkçe arayüz metni yaz: [durumlar].\nTon: sade, suçlamayan, teknik terim içermeyen. Her metin en fazla 2 kısa cümle olsun ve kullanıcının atabileceği bir sonraki adımı söylesin.\nAI’ın yanılabileceğini ima eden ama güveni sarsmayan bir dil kullan.',
        tip: 'Metinleri bir UX yazarı veya tasarımcıyla son kez gözden geçir.',
      },
    ],
    pitfalls: [
      'Yalnızca başarılı senaryoyu tasarlayıp hata ve “cevap yok” durumlarını geliştirme sırasında doğaçlamaya bırakmak.',
      'Modelin güven puanını, kalibre olup olmadığını bilmeden kullanıcıya yüzde olarak göstermek.',
      'Geri bildirim toplayıp kimsenin incelemediği bir veri yığınına dönüştürmek.',
    ],
    resources: [
      { title: 'People + AI Guidebook (Google PAIR)', type: 'okuma', url: 'https://pair.withgoogle.com/guidebook/' },
      { title: 'AI özelliği durum matrisi şablonu', type: 'iç-kaynak', note: 'Bu modüldeki egzersizle oluşturduğun matrisi AI Community kanalında paylaş.' },
    ],
  },
  {
    id: 'frontend-05-secure-llm-integration',
    track: 'frontend',
    level: 3,
    title: 'Frontend’de güvenli LLM entegrasyonu',
    summary:
      'API anahtarını tarayıcıdan uzak tutan bir BFF katmanı kur, prompt injection’ın frontend’e etkisini anla ve model çıktısını güvenli render et.',
    durationMin: 150,
    goals: ['responsible-ai', 'build-ai-features'],
    tags: ['llm-security', 'llm-api', 'frontend-ai'],
    outcomes: [
      'Tarayıcıya giden kodda neden hiçbir gizli bilginin tutulamayacağını açıklayabilirsin.',
      'Kimlik doğrulama, kota ve sabit sistem prompt’u içeren bir BFF katmanı tasarlayabilirsin.',
      'Prompt injection’ın frontend tarafındaki etkilerini ve frontend kontrollerinin sınırlarını değerlendirebilirsin.',
      'LLM çıktısını XSS ve veri sızdırma riskine karşı güvenli biçimde render edebilirsin.',
    ],
    lesson: [
      {
        heading: 'API anahtarı asla tarayıcıda',
        body:
          'Tarayıcıya gönderilen her şey kullanıcı tarafından okunabilir: JavaScript bundle’ı, ağ istekleri ve yerel depolama dahil. Build aracında istemciye açılan ortam değişkenleri (ör. VITE_ veya NEXT_PUBLIC_ önekli olanlar) bundle’a gömülür; buraya konan bir anahtar fiilen herkese açıktır. Kod karıştırma (obfuscation) bunu çözmez, yalnızca biraz geciktirir. Sızan bir anahtar, başkasının senin hesabından ve müşterinin bütçesinden model kullanması demektir.',
      },
      {
        heading: 'BFF: frontend için güvenli bir kapı',
        body:
          'Backend for Frontend (BFF), tarayıcının konuştuğu ve LLM sağlayıcısına kendi adına giden ince bir sunucu katmanıdır. Anahtar, sistem prompt’u, model seçimi ve parametreler burada sabitlenir; istemci yalnızca kullanıcının mesajını ve gerekli bağlam kimliklerini gönderir. BFF kullanıcının oturumunu doğrular, kullanıcı başına rate limit ve kota uygular, girdi uzunluğunu sınırlar ve logları maskeleyerek tutar. İstemcinin model adını veya sistem prompt’unu parametre olarak göndermesine izin vermek, kapıyı açık bırakmak demektir.',
      },
      {
        heading: 'Prompt injection ve frontend’in rolü',
        body:
          'Prompt injection, kullanıcının yazdığı veya modelin okuduğu bir içeriğin sistem talimatlarını geçersiz kılmaya çalışmasıdır. Frontend’deki girdi filtreleri kolayca atlatılabilir; kullanıcı deneyimi için faydalı olabilirler ama güvenlik kontrolü sayılmazlar, asıl savunma sunucudadır. Sistem prompt’unun gizli kalacağını da varsayma: kullanıcı modelden onu tekrarlamasını isteyebilir, bu yüzden içine gizli bilgi, iç adres veya iş sırrı koyma. Modelin erişebileceği veriyi ve yapabileceği işlemleri sunucu tarafında, kullanıcının kendi yetkileriyle sınırla.',
      },
      {
        heading: 'Çıktıyı güvenli render etmek',
        body:
          'LLM çıktısını, kullanıcıdan gelen herhangi bir girdi gibi güvenilmeyen veri olarak ele al. Çıktıyı innerHTML ile veya React’te dangerouslySetInnerHTML ile doğrudan basmak XSS’e kapı açar; markdown’u HTML’e çeviriyorsan sonucu DOMPurify gibi olgun bir kütüphaneyle sanitize et. Daha sinsi bir risk markdown görselleri ve bağlantılarıdır: injection ile yönlendirilen bir model hassas veriyi bir görsel adresinin parametresine koyabilir ve tarayıcı görseli yüklerken bu veriyi dışarı gönderir. Görsel ve bağlantıları izinli alan adlarıyla sınırla ve Content Security Policy ile tarayıcının hangi kaynaklara istek atabileceğini daralt.',
      },
      {
        heading: 'Güvenlik testini sürece kat',
        body:
          'LLM özellikleri için güvenlik senaryolarını kabul kriterlerine ekle: anahtar bundle’da var mı, istemci model veya sistem prompt’u değiştirebiliyor mu, script içeren bir çıktı çalışıyor mu, dış bir görsel yükleniyor mu. OWASP’ın LLM uygulamaları için hazırladığı Top 10 listesi, kontrol listeni oluştururken iyi bir başlangıç noktasıdır. Müşteri projelerinde canlıya çıkmadan önce güvenlik ekibinin veya sızma testinin bu özellikleri de kapsadığından emin ol. Bulunan her açığı bir regresyon testine dönüştür.',
      },
    ],
    exercise: {
      title: 'Güvensiz bir sohbet prototipini sağlamlaştır',
      steps: [
        'Tarayıcıdan doğrudan bir LLM API’sine giden küçük bir prototip hazırla; gerçek anahtar yerine geçersiz bir sahte anahtar kullan ve anahtarın bundle’da ve ağ isteklerinde nasıl göründüğünü incele.',
        'Aynı akışı kimlik doğrulaması, kullanıcı başına rate limit ve sabit sistem prompt’u olan bir BFF endpoint’ine taşı.',
        'Çıktı render’ını sanitize edilmiş markdown’a çevir ve script, olay niteliği ve dış görsel içeren sahte model yanıtlarıyla test et.',
        'Görselleri izinli alan adlarıyla sınırla ve bir Content Security Policy taslağı ekle.',
        'Yaptığın kontrolleri OWASP LLM Top 10 maddeleriyle eşleştiren kısa bir güvenlik notu yaz.',
      ],
      outcome: 'Anahtarı sunucuda tutan, çıktıyı güvenli render eden bir sohbet akışı ve müşteri projelerinde kullanabileceğin bir güvenlik kontrol listesi.',
    },
    prompts: [
      {
        title: 'BFF endpoint’i yazdır',
        prompt:
          'Rol: Güvenlik bilinci yüksek bir full-stack geliştiricisin.\nGörev: [Node/Next.js/Spring vb.] ile tarayıcıdan gelen sohbet mesajını LLM sağlayıcısına ileten bir BFF endpoint’i yaz.\nGereksinimler: oturum doğrulaması, kullanıcı başına rate limit, mesaj uzunluğu sınırı, sistem prompt’u ve model adı yalnızca sunucuda, API anahtarı ortam değişkeninden, loglarda kişisel veri maskeleme, yanıtı streaming ile iletme.\nİstemciden model, sistem prompt’u veya parametre kabul etme. Sağlayıcı SDK ayrıntılarından emin değilsen yer tutucu kullan.',
      },
      {
        title: 'Render güvenlik incelemesi',
        prompt:
          'Aşağıdaki bileşen LLM çıktısını kullanıcıya gösteriyor.\n[bileşen kodu]\nBu kodu XSS, HTML/markdown enjeksiyonu ve görsel veya bağlantı üzerinden veri sızdırma açısından incele.\nHer risk için örnek bir kötü niyetli model çıktısı ve bir düzeltme önerisi ver.',
        tip: 'Örnek kötü niyetli çıktıları birim testlerine ekleyerek regresyonu önle.',
      },
    ],
    pitfalls: [
      '“Sadece demo” diyerek anahtarı istemci koduna koymak; demolar da paylaşılır ve sızar.',
      'Frontend’deki girdi filtresini prompt injection’a karşı yeterli bir koruma sanmak.',
      'Markdown çıktısını sanitize etmeden ve görsel kaynaklarını sınırlamadan render etmek.',
    ],
    resources: [
      { title: 'OWASP Top 10 for LLM Applications', type: 'okuma', url: 'https://owasp.org/www-project-top-10-for-large-language-model-applications/' },
      { title: 'OWASP Cross Site Scripting Prevention Cheat Sheet', type: 'okuma', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html' },
    ],
  },
  {
    id: 'frontend-06-generative-ui-evals',
    track: 'frontend',
    level: 3,
    title: 'Tool calling ile dinamik arayüz ve değerlendirme',
    summary:
      'Modelin metin yerine önceden tanımlı bileşenleri seçip doldurduğu generative UI akışları kur ve bu akışların kalitesini ölçülebilir hale getir.',
    durationMin: 180,
    goals: ['build-ai-features', 'quality'],
    tags: ['agents', 'frontend-ai', 'evals'],
    outcomes: [
      'Generative UI’ın ne olduğunu ve ne zaman uygun olmadığını açıklayabilirsin.',
      'Bileşen kataloğunu tool tanımlarına dönüştürüp props’ları şemayla doğrulayabilirsin.',
      'Araç çağrılarını akış halinde render eden ve yazma işlemlerinde onay isteyen bir arayüz kurabilirsin.',
      'Bileşen seçimi ve props doğruluğu için bir değerlendirme seti hazırlayıp çalıştırabilirsin.',
    ],
    lesson: [
      {
        heading: 'Metin yerine arayüz',
        body:
          'Generative UI’da model cevabını yalnızca metin olarak değil, hangi bileşenin hangi verilerle gösterileceğini belirten yapılandırılmış bir çağrı olarak döner. Örneğin “son üç ayki harcamalarım” sorusuna bir paragraf yerine harcama grafiği bileşeni, “poliçemi yenilemek istiyorum” isteğine bir yenileme kartı gösterilebilir. Kritik ilke şudur: model HTML veya kod üretmez, yalnızca senin önceden tanımladığın ve test ettiğin bileşenler arasından seçim yapar. Böylece tasarım tutarlılığı, erişilebilirlik ve güvenlik senin kontrolünde kalır.',
      },
      {
        heading: 'Bileşen kataloğu bir araç listesidir',
        body:
          'Katalogdaki her bileşeni bir araç gibi tanımla: anlamlı bir ad, modelin bileşeni ne zaman seçmesi gerektiğini anlatan bir açıklama ve props için bir şema. Model bir bileşen çağırdığında props’ları şemaya göre doğrula; bilinmeyen bir bileşen adı veya geçersiz props gelirse düz metin gibi güvenli bir yedek görünüme düş. Bileşenlerdeki verileri modele ürettirmek yerine, modelin çağırdığı veri araçlarından (ör. harcamalariGetir) al. Model hangi veriyi göstereceğini seçmeli, rakamlar ise doğrudan güvenilir kaynaktan gelmelidir.',
      },
      {
        heading: 'Akış, etkileşim ve onay',
        body:
          'Araç çağrıları da streaming ile gelebilir; props tamamlanana kadar bileşenin iskelet halini göstermek bekleme hissini azaltır. Bileşenler etkileşimlidir: kullanıcı bir karttaki düğmeye bastığında bu, sohbete yeni bir mesaj veya doğrudan bir uygulama aksiyonu olarak dönebilir. Ödeme, iptal veya kayıt değiştirme gibi yazma işlemlerinde model yalnızca bir onay kartı önerebilmeli; işlem, kullanıcı açıkça onayladıktan sonra uygulamanın normal akışı ve yetki kontrolleriyle gerçekleşmelidir. Sohbet geçmişinde hangi bileşenin hangi verilerle gösterildiğini saklamak hem hata ayıklama hem değerlendirme için gereklidir.',
      },
      {
        heading: 'Değerlendirme: doğru bileşen, doğru veri',
        body:
          'Generative UI’da “cevap iyi mi” sorusu ölçülebilir parçalara ayrılır: doğru bileşen seçildi mi, props şemaya uygun mu, doğru veri aracı doğru argümanlarla çağrıldı mı, gerekmediğinde bileşen yerine metinle mi cevap verildi. Gerçek kullanıcı isteklerine benzeyen ve her biri için beklenen bileşeni ve kritik props’ları belirlediğin bir golden set hazırla. Bu ölçümlerin çoğu kodla, deterministik olarak kontrol edilebilir; LLM-as-judge’ı yalnızca metin kalitesi gibi öznel kısımlar için kullan. Prompt, model veya katalog değiştiğinde seti yeniden çalıştır ve sonuçları önceki sürümle karşılaştır.',
      },
      {
        heading: 'Ne zaman kullanmamalı',
        body:
          'Her etkileşimin sohbete ve dinamik arayüze dönüşmesi gerekmez; adımları belli ve sık yapılan bir işlem için klasik bir form daha hızlı, daha ucuz ve daha öngörülebilirdir. Generative UI, kullanıcı isteklerinin çeşitli olduğu ve doğru görünümün bağlama göre değiştiği yerlerde değer üretir. Her istek bir model çağrısı demektir; gecikme ve token maliyetini kazanılan esneklikle karşılaştır. Müşteriye önerirken bu dengeyi ve değerlendirme planını baştan konuşmak beklentileri doğru kurar.',
      },
    ],
    exercise: {
      title: 'Üç bileşenli generative UI prototipi',
      steps: [
        'Sentetik veriyle bir senaryo seç (ör. bankacılık asistanı) ve üç bileşen tanımla: hesap özeti kartı, işlem listesi ve onay gerektiren bir transfer kartı.',
        'Her bileşen için araç adı, açıklama ve props şeması yaz; geçersiz çağrılar için metin yedeğini uygula.',
        'Verilerin modelden değil, modelin çağırdığı sahte veri araçlarından geldiğinden emin ol; transfer kartında işlemi yalnızca kullanıcı onayıyla tetikle.',
        'Beklenen bileşeni ve kritik props’ları belli 25 isteklik bir golden set hazırla; içine metinle cevaplanması gereken istekleri de koy.',
        'Seti çalıştır, bileşen seçim isabetini ve şema uyum oranını hesapla; bir prompt değişikliği yapıp sonuçları karşılaştır.',
      ],
      outcome: 'Çalışan bir generative UI prototipi, tekrar çalıştırılabilir bir değerlendirme seti ve iki sürümü karşılaştıran ölçümler.',
    },
    prompts: [
      {
        title: 'Bileşeni araç tanımına çevir',
        prompt:
          'Aşağıda [framework] bileşeninin props tipi var.\n[props tipi]\nBu bileşeni bir LLM aracı olarak tanımla: ad, modelin bileşeni ne zaman seçmesi ve ne zaman seçmemesi gerektiğini anlatan açıklama, props için JSON şeması.\nSayısal ve kişisel verilerin modelden değil veri araçlarından gelmesi gerektiğini açıklamada belirt.\nAyrıca bu bileşen için 5 olumlu ve 3 olumsuz (bu bileşen seçilmemeli) örnek kullanıcı isteği yaz.',
        tip: 'Olumsuz örnekler golden set’in en değerli kısmıdır.',
      },
      {
        title: 'Değerlendirme betiği',
        prompt:
          'Aşağıdaki formatta bir golden set’im var: [örnek kayıt].\nHer kayıt için sistemi çalıştırıp şunları ölçen bir [TypeScript/Python] betiği yaz: doğru bileşen seçildi mi, props şemaya uyuyor mu, beklenen kritik props değerleri eşleşiyor mu.\nSonuçları bileşen bazında özetleyen bir tablo ve başarısız kayıtların listesini üret.',
      },
    ],
    pitfalls: [
      'Modelin HTML veya serbest bileşen kodu üretmesine izin verip tasarım ve güvenlik kontrolünü kaybetmek.',
      'Grafik ve kartlardaki rakamları modelin ürettiği metinden almak; veri her zaman güvenilir kaynaktan çekilmelidir.',
      'Değerlendirme seti olmadan prompt’ta ve katalogda değişiklik yapmak.',
    ],
    resources: [
      { title: 'Generative UI örnekleri ve değerlendirme şablonları', type: 'iç-kaynak', note: 'AI Community kanalında örnek repo sor.' },
    ],
  },
];
