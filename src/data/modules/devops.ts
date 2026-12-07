import type { Module } from '../types';

// DevOps / Cloud rotası: pipeline ve IaC üretiminden LLM servislerini canlıda işletmeye kadar.

export const DEVOPS_MODULES: Module[] = [
  {
    id: 'devops-01-dockerfile-cicd',
    track: 'devops',
    level: 1,
    title: 'AI ile Dockerfile ve CI/CD pipeline yazmak',
    summary:
      'Dockerfile ve pipeline tanımlarını AI ile hızlıca taslaklamayı, ardından güvenlik, önbellek ve tekrarlanabilirlik açısından gözden geçirmeyi öğren; gizli bilgileri asla dosyaya veya prompt’a koyma.',
    durationMin: 90,
    goals: ['productivity', 'quality'],
    tags: ['iac', 'ai-coding'],
    outcomes: [
      'Uygulamanın dilini, sürümünü ve çalışma gereksinimlerini vererek AI’dan çok aşamalı bir Dockerfile taslağı alabilirsin.',
      'Projenin kullandığı CI/CD aracına uygun build, test ve deploy aşamalarını AI ile kurgulayabilirsin.',
      'AI çıktısını sabitlenmemiş sürüm, root kullanıcı, gömülü secret ve gereksiz katman açısından inceleyebilirsin.',
      'Kırmızıya düşen bir pipeline’ı temizlenmiş log çıktısıyla AI’a verip hızlı teşhis alabilirsin.',
    ],
    lesson: [
      {
        heading: 'AI’a doğru bağlamı ver',
        body:
          '“Bir Node uygulaması için Dockerfile yaz” dediğinde genel ve çoğu zaman güncel olmayan bir şablon alırsın. Dil ve çalışma zamanı sürümünü, paket yöneticisini, build komutunu, uygulamanın dinlediği portu, gereken ortam değişkenlerinin adlarını ve hedef platformu (Kubernetes, kurumsal container platformu, bulut servisi) belirt. Müşterinin kurumsal bir kayıt deposu veya onaylı temel imaj listesi varsa bunu da söyle. Ortam değişkenlerinin değerlerini değil, yalnızca adlarını paylaş.',
      },
      {
        heading: 'İyi bir Dockerfile’ın kontrol listesi',
        body:
          'Çok aşamalı build ile derleme araçlarını son imajdan çıkar, imajı küçült ve saldırı yüzeyini azalt. Temel imajın sürümünü sabitle, uygulamayı root olmayan bir kullanıcıyla çalıştır ve bağımlılık katmanını kaynak koddan önce kopyalayarak önbellekten yararlan. AI’ın ürettiği dosyalarda “latest” etiketi, gereksiz paket kurulumu, eksik bir .dockerignore ya da imaja kopyalanmış bir .env dosyası sık görülen hatalardır. Bir imaj tarama aracı kullanıyorsan çıktısını da AI’a açıklatıp önceliklendirebilirsin.',
      },
      {
        heading: 'Pipeline’ı aşama aşama kur',
        body:
          'Bir pipeline’ı tek seferde istemek yerine aşamaları sırayla kur: bağımlılık yükleme ve önbellek, build, birim testleri, statik analiz ve imaj taraması, imajı kayıt deposuna gönderme, ortamlara deploy. Projenin kullandığı aracı (GitHub Actions, GitLab CI, Azure DevOps vb.) ve mevcut bir pipeline dosyasını örnek olarak verirsen model sözdizimini daha doğru tutturur. AI’ın önerdiği eklenti, action veya task’ların gerçekten var olduğunu ve kurumsal politikada izinli olduğunu kontrol et. Modeller bazen var olmayan bir sürüm veya parametreyi kendinden emin bir şekilde önerebilir.',
      },
      {
        heading: 'Secret’lar asla dosyada ya da prompt’ta',
        body:
          'Parolalar, API anahtarları ve bağlantı dizeleri pipeline’ın secret yönetimi veya bir vault üzerinden enjekte edilmelidir. AI’dan yardım isterken gerçek değer yerine yer tutucu kullan ve hata ayıklamak için loga secret yazdıran adımlar ekleme. Yanlışlıkla bir secret’ı prompt’a veya depoya koyduysan onu silmek yetmez; ilgili ekibe haber verip anahtarı döndürmek gerekir. AI’dan pipeline’ında secret sızıntısı riski olan yerleri işaretlemesini de isteyebilirsin.',
      },
      {
        heading: 'Hata ayıklamada AI',
        body:
          'Kırmızıya düşen bir pipeline’da hata logunu, ilgili pipeline dosyasını ve son değişikliği birlikte vermek en hızlı teşhisi sağlar. Logu paylaşmadan önce secret, iç adres ve müşteri adlarını temizle. Modelin önerdiği düzeltmeyi önce bir dal üzerinde dene; ana dalda deneme-yanılma yapma.',
      },
    ],
    exercise: {
      title: 'Bir servisi container’a al ve pipeline’ını kur',
      steps: [
        'Elindeki örnek veya iç bir servisi seç; dil, sürüm, build komutu, port ve gereken ortam değişkeni adlarını yaz.',
        'AI’dan çok aşamalı bir Dockerfile ve .dockerignore iste; kontrol listesine göre incele ve düzelt.',
        'Projenin CI aracında build, test, imaj tarama ve imaj gönderme aşamalarını içeren bir pipeline taslağı oluştur.',
        'Önerilen tüm action, task veya eklentilerin gerçekten var olduğunu ve izinli olduğunu dokümantasyondan doğrula.',
        'Pipeline’ı bir dal üzerinde çalıştır, çıkan hataları temizlenmiş logla AI’a teşhis ettir ve düzeltmeleri merge request ile incelemeye aç.',
      ],
      outcome: 'İncelenmiş, secret içermeyen bir Dockerfile ve bir dal üzerinde başarıyla çalışan bir CI pipeline’ı.',
    },
    prompts: [
      {
        title: 'Dockerfile taslağı',
        prompt:
          'Rol: Container ve güvenlik konusunda deneyimli bir DevOps mühendisisin.\nBağlam: [dil ve sürüm], [paket yöneticisi], build komutu: [komut], port: [port], ortam değişkenleri (yalnızca adlar): [adlar]. Hedef platform: [Kubernetes / kurumsal platform]. Temel imaj kısıtı: [onaylı imaj veya kayıt deposu].\nGörev: Çok aşamalı bir Dockerfile ve .dockerignore yaz.\nKurallar: Sürümleri sabitle, root olmayan kullanıcı kullan, bağımlılık katmanını önbelleğe uygun sırala, hiçbir secret veya .env dosyası kopyalama.\nFormat: Önce dosyalar, sonra her kararın tek cümlelik gerekçesi.',
      },
      {
        title: 'Pipeline hata teşhisi',
        prompt:
          'Aşağıdaki [CI aracı] pipeline’ı şu aşamada başarısız oluyor: [aşama].\nPipeline dosyası: [yaml]\nTemizlenmiş hata logu: [log]\nSon değişiklik: [diff özeti]\nHatanın olası nedenlerini olasılık sırasıyla yaz. Her biri için nasıl doğrulayacağımı ve önerilen düzeltmeyi göster. Emin olmadığın sözdizimini ayrıca belirt.',
        tip: 'Logu yapıştırmadan önce secret ve iç adresleri temizlediğinden emin ol.',
      },
    ],
    pitfalls: [
      'AI’ın önerdiği “latest” etiketli temel imajı veya root kullanıcıyı fark etmeden kabul etmek.',
      'Var olmayan ya da kurumsal olarak izinli olmayan bir eklenti veya action’ı doğrulamadan pipeline’a eklemek.',
      'Hata ayıklarken secret içeren bir logu veya .env dosyasını prompt’a yapıştırmak.',
    ],
    resources: [
      { title: 'Docker resmi dokümantasyonu', type: 'okuma', url: 'https://docs.docker.com/' },
      { title: 'Kurumsal onaylı temel imajlar ve pipeline şablonları', type: 'iç-kaynak', note: 'Müşteri veya şirket platform ekibinin sağladığı şablonları AI çıktısından önce kontrol et.' },
    ],
  },
  {
    id: 'devops-02-log-hata-analizi',
    track: 'devops',
    level: 1,
    title: 'AI ile log ve hata analizi',
    summary:
      'Container logları, Kubernetes olayları ve tanımadığın hata mesajlarını AI ile hızlıca anlamlandırmayı, log platformu sorgularını AI’a yazdırmayı ve logları paylaşmadan önce temizlemeyi öğren.',
    durationMin: 75,
    goals: ['productivity', 'quality'],
    tags: ['observability', 'responsible-ai'],
    outcomes: [
      'Tanımadığın bir hata mesajını veya stack trace’i AI’a doğru bağlamla açıklatabilirsin.',
      'Kullandığın log ve metrik platformunun sorgu dilinde AI’dan sorgu taslağı alıp doğrulayabilirsin.',
      'Logları paylaşmadan önce secret, kişisel veri ve iç adresleri tutarlı biçimde maskeleyebilirsin.',
      'AI önerilerini kanıta dayalı adımlarla doğrulayan bir teşhis alışkanlığı kazanabilirsin.',
    ],
    lesson: [
      {
        heading: 'Hata mesajını bağlamıyla ver',
        body:
          'Tek satırlık bir hata mesajı genellikle birçok farklı nedenden kaynaklanabilir. AI’dan açıklama isterken mesajın yanında hangi bileşende görüldüğünü, platform ve sürüm bilgisini, ne zaman başladığını ve son yapılan değişikliği yaz. Örneğin sürekli yeniden başlayan bir pod için describe çıktısını, olayları ve son log satırlarını birlikte vermek, modelin olası nedenleri daraltmasını sağlar. Ne kadar spesifik bağlam verirsen o kadar az genel tavsiye alırsın.',
      },
      {
        heading: 'Paylaşmadan önce temizle',
        body:
          'Altyapı logları sıklıkla bağlantı dizeleri, token’lar, iç IP ve host adları, müşteri adları ve kişisel veri içerir. Bunları maskelemeden hiçbir AI aracına yapıştırma ve yalnızca şirketin onayladığı araçları kullan. Ekipçe kullanılacak bir maskeleme script’i hem güvenliği hem hızı artırır; bu script’i de AI’a yazdırabilirsin. Maskelemede tutarlılık önemlidir: aynı host’u her yerde aynı takma adla değiştirirsen model ilişkileri hâlâ görebilir.',
      },
      {
        heading: 'Sorgu dilini AI’a yazdır',
        body:
          'Log ve metrik platformlarının kendine özgü sorgu dilleri vardır ve her gün kullanmıyorsan sözdizimini hatırlamak zordur. AI’dan doğal dilde tarif ettiğin sorguyu (“son bir saatte ödeme servisinde 5xx dönen istekleri dakika bazında say”) platformun diline çevirmesini isteyebilirsin. Alan adlarını ve etiketleri doğru vermek kritiktir, çünkü model senin ortamındaki etiket isimlerini bilmez ve tahmin eder. Sorguyu önce dar bir zaman aralığında çalıştırıp sonucun mantıklı olduğunu kontrol et.',
      },
      {
        heading: 'Önce ilk hata, sonra zincir',
        body:
          'Bir arıza sırasında yüzlerce hata satırı oluşur, ama çoğu asıl sorunun yan etkisidir. AI’dan logları zaman sırasına koymasını, ilk anormal olayı bulmasını ve servisler arası bağımlılığı göz önünde bulundurarak bir olay zinciri çıkarmasını iste. Modelin kök neden dediği şeyi metrik, değişiklik kaydı veya yeniden üretme ile doğrulamadan kesin kabul etme. Bulguyu ekip kanalına yazarken neyin kanıt, neyin tahmin olduğunu ayır.',
      },
    ],
    exercise: {
      title: 'Gerçek bir hatayı AI ile teşhis et',
      steps: [
        'Son haftalarda karşılaştığın bir hata ya da uyarıyı ve ilgili log, olay veya describe çıktısını topla.',
        'Secret, kişisel veri, iç adres ve müşteri adlarını tutarlı takma adlarla maskele.',
        'AI’dan olası nedenleri olasılık sırasıyla ve her biri için bir doğrulama komutu veya sorgusuyla birlikte iste.',
        'Kullandığın log platformu için bir sorguyu AI’a yazdır, dar bir zaman aralığında çalıştırıp sonucu kontrol et.',
        'Doğrulanan nedeni ve kullandığın sorguyu ekibin runbook’una veya wiki’sine ekle.',
      ],
      outcome: 'Doğrulanmış bir teşhis, yeniden kullanılabilir bir log sorgusu ve ekip için kısa bir not.',
    },
    prompts: [
      {
        title: 'Hata teşhisi',
        prompt:
          'Rol: [platform, ör. Kubernetes] üzerinde deneyimli bir SRE’sin.\nBağlam: [bileşen] şu hatayı veriyor: [hata mesajı]. Platform ve sürüm: [bilgi]. Başlama zamanı: [zaman]. Son değişiklik: [değişiklik].\nMaskelenmiş log ve olaylar: [çıktı]\nGörev: Olası nedenleri olasılık sırasına göre listele. Her neden için onu doğrulayacak komut veya sorguyu ve önerilen düzeltmeyi yaz.\nVerilen çıktıda olmayan bir şeyi kesinmiş gibi söyleme; varsayımlarını ayrıca belirt.',
      },
      {
        title: 'Log sorgusu yazdırma',
        prompt:
          '[Platform / sorgu dili] için bir sorgu yaz.\nİstediğim: [doğal dilde tarif]\nKullanılan alan ve etiket adları: [adlar]\nZaman aralığı: [aralık]\nSorguyu satır satır açıkla ve sonuç beklenmedik çıkarsa kontrol etmem gereken noktaları yaz.',
        tip: 'Etiket adlarını vermezsen model tahmin eder; sorgu çalışsa bile yanlış veriyi sayabilir.',
      },
    ],
    pitfalls: [
      'Ham logu maskelemeden onaysız bir araca yapıştırmak.',
      'AI’ın yazdığı sorguyu sonuçlarını kontrol etmeden alarm veya dashboard’a koymak.',
      'Modelin ilk önerdiği nedeni doğrulamadan canlı ortamda değişiklik yapmak.',
    ],
    resources: [
      { title: 'Kubernetes dokümantasyonu (hata ayıklama bölümleri)', type: 'okuma', url: 'https://kubernetes.io/docs/' },
      { title: 'OpenTelemetry dokümantasyonu', type: 'okuma', url: 'https://opentelemetry.io/docs/' },
    ],
  },
  {
    id: 'devops-03-iac-terraform-helm',
    track: 'devops',
    level: 2,
    title: 'AI ile IaC: Terraform ve Helm’i üretmek, incelemek, güvenli tutmak',
    summary:
      'Terraform modülleri ve Helm chart’larını AI ile taslaklamayı, plan çıktısını ve değişiklikleri AI destekli incelemeyi, güvenlik ve maliyet hatalarını canlıya gitmeden yakalamayı öğren; state dosyası ve secret’lar asla prompt’a girmez.',
    durationMin: 150,
    goals: ['productivity', 'quality', 'responsible-ai'],
    tags: ['iac', 'code-review'],
    outcomes: [
      'Mevcut modül yapına ve isimlendirme standardına uyan Terraform ve Helm kodunu AI ile üretebilirsin.',
      'AI’dan bir plan özetini veya merge request farkını risk açısından incelemesini isteyip bulguları doğrulayabilirsin.',
      'Açık ağ kuralları, şifrelenmemiş depolama ve aşırı yetkili roller gibi sık hataları AI çıktısında yakalayabilirsin.',
      'State, secret ve müşteri altyapı detaylarının neden prompt’a girmediğini ve yerine ne kullanılacağını bilirsin.',
    ],
    lesson: [
      {
        heading: 'AI hızlı yazar ama provider’ı ezbere bilmez',
        body:
          'Terraform provider’ları ve Helm chart’ları sık güncellenir; modeller eski bir kaynak argümanını, kaldırılmış bir alanı veya hiç var olmamış bir parametreyi güvenle önerebilir. Bu yüzden AI’dan kod isterken provider ve Terraform sürümünü, mevcut bir modülü ve ekibin isimlendirme ile etiketleme standardını bağlam olarak ver. Üretilen kodu her zaman validate ve plan adımlarından geçir, şüphelendiğin argümanı resmi provider dokümantasyonunda kontrol et. Kodun hatasız çalışması doğru olduğu anlamına gelmez; plan çıktısında neyin oluşturulacağını ve neyin silineceğini oku.',
      },
      {
        heading: 'Neler prompt’a asla girmez',
        body:
          'State dosyası kaynak ID’leri, hesap ve abonelik numaraları, gerçek IP aralıkları ve hatta secret değerleri içerebilir; bu nedenle state dosyasını veya ham plan çıktısını prompt’a yapıştırma. Secret’ları değişken dosyalarına veya koda yazmak yerine bir vault veya bulut sağlayıcısının secret yöneticisi üzerinden referans ver. AI’dan yardım isterken müşteri adını, hesap numaralarını ve iç alan adlarını yer tutucuyla değiştir. Plan çıktısını inceletmek gerekiyorsa önce hassas alanları temizleyen bir filtre uygula.',
      },
      {
        heading: 'AI destekli inceleme',
        body:
          'Merge request farkını veya temizlenmiş plan özetini AI’a verip “bu değişiklik neyi yeniden oluşturur, hangi kaynak silinir, güvenlik ve maliyet açısından ne riskli” diye sorabilirsin. Özellikle yeniden oluşturulacak kaynaklar, herkese açık ağ kuralları, şifrelemenin kapatılması ve geniş IAM yetkileri gözden kaçmamalıdır. AI’ın bulgularını bir ön inceleme olarak kullan; son kararı insan reviewer verir. Statik analiz ve politika denetim araçları kullanıyorsan AI’ı onların yerine değil, çıktılarını açıklamak ve önceliklendirmek için kullan.',
      },
      {
        heading: 'Helm ve Kubernetes manifestleri',
        body:
          'Helm chart’larında AI’dan values dosyası ve şablon üretirken kaynak istek ve limitlerini, readiness ve liveness probe’larını, root olmayan güvenlik bağlamını ve ağ politikalarını açıkça iste. Model sıklıkla örnek amaçlı aşırı yetkili ayarlar veya eksik probe’larla gelir. Chart’ı lint ve template render komutlarıyla doğrula ve render edilmiş manifesti gözle oku. Ortam farklarını values dosyalarında tut; aynı chart’ı test ve canlı için ayrı ayrı kopyalatma.',
      },
      {
        heading: 'Küçük adımlar, net sahiplik',
        body:
          'AI ile büyük bir altyapıyı tek seferde üretmek cazip ama risklidir; küçük, incelenebilir değişiklikler yap ve her birini plan çıktısıyla doğrula. Ürettiğin her modülün sahibi sensin, bu yüzden AI yazdı diye anlamadığın bir kaynağı canlıya gönderme. Müşteri ortamında bir değişiklik onay süreci varsa AI ile yazılan kod da aynı süreçten geçer. Kodun nasıl üretildiğini merge request açıklamasında belirtmek, reviewer’ın dikkatini doğru yere yönlendirir.',
      },
    ],
    exercise: {
      title: 'Bir modülü AI ile yaz ve incele',
      steps: [
        'Test ortamı için küçük bir altyapı parçası seç (ör. depolama ve erişim rolü ya da bir uygulama için Helm chart).',
        'Mevcut bir modülü ve isimlendirme standardını bağlam vererek AI’dan kod iste; secret ve hesap bilgilerini yer tutucuyla değiştir.',
        'Kodu validate, lint ve plan veya template render adımlarından geçir; şüpheli argümanları resmi dokümantasyondan doğrula.',
        'Temizlenmiş plan özetini veya farkı AI’a güvenlik ve maliyet açısından inceletip bulguları tek tek kontrol et.',
        'Doğrulanmış değişikliği, AI kullanımını belirten bir açıklamayla merge request olarak aç ve insan incelemesine sun.',
      ],
      outcome: 'Plan çıktısıyla doğrulanmış, güvenlik kontrolünden geçmiş ve secret içermeyen bir IaC değişikliği.',
    },
    prompts: [
      {
        title: 'Standarda uyan Terraform kodu',
        prompt:
          'Rol: Terraform ve [bulut sağlayıcı] konusunda deneyimli bir platform mühendisisin.\nBağlam: Terraform [sürüm], provider [sürüm]. Mevcut modül örneği ve isimlendirme standardı aşağıda.\n[modül kodu]\n[standart]\nGörev: [kaynak ihtiyacı] için aynı yapıda yeni bir modül yaz.\nKurallar: Secret değeri yazma, vault veya secret yöneticisinden referans al. Şifreleme varsayılan olarak açık olsun, ağ erişimini en dar tut, tüm kaynaklara zorunlu etiketleri ekle.\nFormat: Dosya dosya kod, ardından emin olmadığın argümanların listesi.',
        tip: 'Emin olmadığı argümanları listelemesini istemek, dokümantasyonda neyi kontrol edeceğini gösterir.',
      },
      {
        title: 'Değişiklik risk incelemesi',
        prompt:
          'Aşağıda hassas alanları temizlenmiş bir Terraform plan özeti / merge request farkı var: [içerik]\nŞunları listele:\n1) Yeniden oluşturulacak veya silinecek kaynaklar.\n2) Güvenlik riskleri (açık ağ kuralı, kapalı şifreleme, geniş yetki).\n3) Maliyeti belirgin artırabilecek değişiklikler.\n4) İncelemede sorulması gereken sorular.\nHer bulgu için ilgili satırı göster; emin olmadıklarını ayrıca işaretle.',
      },
    ],
    pitfalls: [
      'State dosyasını veya ham plan çıktısını hesap numaraları ve secret’larla birlikte prompt’a yapıştırmak.',
      'Validate geçtiği için plan çıktısındaki yeniden oluşturma ve silmeleri okumadan apply etmek.',
      'Modelin önerdiği provider argümanını resmi dokümantasyonda doğrulamadan kullanmak.',
    ],
    resources: [
      { title: 'Terraform resmi dokümantasyonu', type: 'okuma', url: 'https://developer.hashicorp.com/terraform' },
      { title: 'Helm dokümantasyonu', type: 'okuma', url: 'https://helm.sh/docs/' },
    ],
  },
  {
    id: 'devops-04-incident-yonetimi',
    track: 'devops',
    level: 2,
    title: 'Incident yönetiminde AI: runbook, postmortem, kök neden',
    summary:
      'Olay anında AI’ı bilgi toparlamak, zaman çizelgesi çıkarmak ve iletişim taslağı yazmak için; olaydan sonra ise suçlamasız postmortem ve test edilmiş runbook üretmek için kullanmayı öğren. Kararlar ve canlı ortam komutları insanda kalır.',
    durationMin: 120,
    goals: ['productivity', 'quality'],
    tags: ['observability', 'docs'],
    outcomes: [
      'Olay sırasında dağınık mesaj ve logları AI ile bir zaman çizelgesine dönüştürebilirsin.',
      'Teknik olmayan paydaşlar için doğru ve abartısız bir durum güncellemesi taslağı hazırlayabilirsin.',
      'Suçlamasız bir postmortem taslağını AI ile çıkarıp katkıda bulunan faktörleri derinleştirebilirsin.',
      'Postmortem bulgularından test edilebilir runbook adımları üretebilirsin.',
    ],
    lesson: [
      {
        heading: 'Olay anında AI’ın rolü: asistan, karar verici değil',
        body:
          'Bir canlı ortam olayında en değerli kaynak dikkattir ve AI bu dikkati koruyacak işlerde yardımcı olabilir: uzun bir mesaj kanalını özetlemek, logları zaman sırasına koymak, durum güncellemesi taslağı yazmak. Ancak hangi servisin yeniden başlatılacağı, rollback yapılıp yapılmayacağı ve müşteriye ne söyleneceği kararı olay sorumlusundadır. AI’ın önerdiği bir komutu canlı ortamda çalıştırmadan önce ne yaptığını tam olarak anlamalı ve mümkünse bir meslektaşınla teyit etmelisin. Olay kanalındaki müşteri ve sistem bilgilerini yalnızca şirketin onayladığı araçlara ver.',
      },
      {
        heading: 'Zaman çizelgesi ve iletişim',
        body:
          'Olay boyunca alarm zamanları, yapılan müdahaleler ve gözlemler farklı kanallara dağılır. Bunları AI’a verip dakika bazında bir zaman çizelgesi çıkarmasını istemek, hem olay sırasında devir teslimi hem de sonradan postmortem’i kolaylaştırır. Paydaşlara yazılacak güncellemelerde AI’dan etkiyi, mevcut durumu ve bir sonraki güncelleme zamanını içeren kısa ve sakin bir dil iste. Doğrulanmamış neden veya çözüm süresi tahmini yazdırma, çünkü güveni en çok zedeleyen şey geri alınması gereken açıklamalardır.',
      },
      {
        heading: 'Suçlamasız postmortem',
        body:
          'Postmortem’in amacı suçlu bulmak değil, sistemin ve sürecin hatayı nasıl mümkün kıldığını anlamaktır. AI’dan zaman çizelgesi ve notlardan bir taslak çıkarmasını, ardından “neden” sorusunu birkaç katman derinleştirerek katkıda bulunan faktörleri listelemesini isteyebilirsin. Taslaktaki kişiye yönelik ifadeleri (“X yanlış komut çalıştırdı”) sistem odaklı ifadelere (“komut bir onay adımı olmadan canlıya uygulanabiliyordu”) dönüştürmesini de iste. Kök neden ve aksiyonlar ekipçe tartışılarak kesinleşir; AI taslağı yalnızca bir başlangıçtır.',
      },
      {
        heading: 'Runbook: postmortem’den eyleme',
        body:
          'Her olay, bir sonraki olayı daha kısa sürdürecek bir runbook güncellemesi bırakmalıdır. AI’dan postmortem bulgularını belirti, teşhis adımları, müdahale adımları ve doğrulama kriterleri içeren bir runbook formatına çevirmesini iste. Runbook’taki komutların gerçekten çalıştığını bir test ortamında dene; AI’ın yazdığı ama hiç denenmemiş bir runbook olay anında yanlış bir güven verir. Runbook’u ilgili alarm tanımına bağlamak, nöbetçinin doğru belgeye hızla ulaşmasını sağlar.',
      },
    ],
    exercise: {
      title: 'Geçmiş bir olaydan postmortem ve runbook çıkar',
      steps: [
        'Ekibinin yaşadığı ve kapanmış bir olayı seç; mesajları, alarm kayıtlarını ve notları topla, müşteri ve kişi bilgilerini maskele.',
        'AI’dan dakika bazında bir zaman çizelgesi çıkarmasını iste ve kaynaklarla karşılaştırarak düzelt.',
        'Suçlamasız formatta bir postmortem taslağı oluştur; katkıda bulunan faktörleri ve aksiyonları bir ekip arkadaşınla gözden geçir.',
        'Bulgulardan bir runbook taslağı üret ve içindeki komutları test ortamında dene.',
        'Runbook’u ilgili alarmın açıklamasına bağla ve ekip wiki’sine ekle.',
      ],
      outcome: 'Kaynaklarla doğrulanmış bir zaman çizelgesi, suçlamasız bir postmortem ve test edilmiş bir runbook.',
    },
    prompts: [
      {
        title: 'Postmortem taslağı',
        prompt:
          'Rol: Suçlamasız postmortem kültürünü benimsemiş deneyimli bir SRE’sin.\nBağlam: Aşağıda maskelenmiş olay kanalı mesajları, alarm kayıtları ve müdahale notları var: [içerik]\nGörev: Bir postmortem taslağı hazırla.\nFormat: Özet, etki (kullanıcı, süre, kapsam), dakika bazında zaman çizelgesi, tespit ve müdahale, katkıda bulunan faktörler, iyi gidenler, aksiyonlar (sahip ve öncelik alanları boş bırakılsın).\nKurallar: Kişileri suçlayan ifade kullanma, sistem ve süreç odaklı yaz. Kaynaklarda olmayan bilgiyi uydurma, “[DOĞRULANACAK]” olarak işaretle.',
      },
      {
        title: 'Paydaş güncellemesi',
        prompt:
          'Teknik olmayan paydaşlar için kısa bir olay durum güncellemesi yaz.\nBilinenler: [etki, başlangıç zamanı, mevcut durum, yapılan müdahale]\nBilinmeyenler: [liste]\nBir sonraki güncelleme zamanı: [zaman]\nEn fazla 100 kelime, sakin ve net bir dil kullan; doğrulanmamış neden veya çözüm süresi verme.',
        tip: 'Müşteriye giden metinler proje iletişim prosedürüne göre onaylanmadan gönderilmez.',
      },
    ],
    pitfalls: [
      'AI’ın önerdiği bir komutu ne yaptığını anlamadan canlı ortamda çalıştırmak.',
      'Durum güncellemelerinde doğrulanmamış neden veya çözüm süresi paylaşmak.',
      'Hiç denenmemiş, AI tarafından yazılmış bir runbook’u nöbetçiye teslim etmek.',
    ],
    resources: [
      { title: 'Google SRE kitapları (postmortem kültürü ve olay yönetimi bölümleri)', type: 'okuma', url: 'https://sre.google/books/' },
      { title: 'Proje olay yönetimi ve eskalasyon prosedürü', type: 'iç-kaynak', note: 'Müşteri projelerinde olay iletişimi sözleşmeye bağlı olabilir; prosedürü proje yöneticisinden öğren.' },
    ],
  },
  {
    id: 'devops-05-llm-canli-isletim',
    track: 'devops',
    level: 3,
    title: 'LLM servislerini canlıda işletmek: gateway, rate limit, cache, izleme, fallback',
    summary:
      'LLM çağrılarını kendine özgü gecikme, maliyet ve hata profili olan bir bağımlılık olarak işletmeyi öğren; gateway, kota ve rate limit, önbellek, izleme ve fallback ile dayanıklı bir mimari kur.',
    durationMin: 180,
    goals: ['build-ai-features', 'quality'],
    tags: ['llmops', 'cost', 'observability'],
    outcomes: [
      'Uygulamalar ile model sağlayıcıları arasına merkezi bir gateway koymanın faydalarını ve sorumluluklarını açıklayabilirsin.',
      'Rate limit, retry, timeout ve fallback stratejilerini LLM çağrılarının doğasına göre tasarlayabilirsin.',
      'Token kullanımı, maliyet, gecikme ve hata oranı için izleme ve alarm kurabilirsin.',
      'Önbellekleme seçeneklerinin kazanımlarını ve risklerini, özellikle veri izolasyonu açısından değerlendirebilirsin.',
    ],
    lesson: [
      {
        heading: 'LLM çağrısı neden farklı bir bağımlılıktır',
        body:
          'Bir LLM API çağrısı saniyeler sürebilir, maliyeti girdi ve çıktı token sayısına göre değişir ve sağlayıcının kota sınırlarına takılabilir. Ayrıca aynı istek farklı cevaplar üretebilir ve başarılı bir HTTP yanıtı, işe yarar bir içerik garantisi değildir. Bu yüzden klasik servis metriklerinin yanına token kullanımı, maliyet, ilk token’a kadar geçen süre ve içerik kalitesi sinyallerini eklemen gerekir. Kapasite planlaması da istek sayısı kadar token hacmine göre yapılmalıdır.',
      },
      {
        heading: 'Gateway: tek giriş noktası',
        body:
          'Her uygulamanın model sağlayıcılarına doğrudan bağlanması anahtarların dağılmasına, maliyetin görünmez olmasına ve politikanın tutarsız uygulanmasına yol açar. Merkezi bir LLM gateway; kimlik doğrulama ve anahtar yönetimi, ekip veya uygulama bazlı kota, loglama, maliyet raporlama, model yönlendirme ve gerektiğinde içerik filtreleme için tek bir kontrol noktası sağlar. Gateway’i hazır bir ürünle ya da kendi servisinle kurabilirsin; önemli olan sorumlulukların net tanımlanmasıdır. Gateway loglarına prompt ve cevap içeriği yazılacaksa, bunun hangi veri sınıfına girdiğini ve ne kadar saklanacağını önceden belirle.',
      },
      {
        heading: 'Rate limit, retry, timeout ve fallback',
        body:
          'Sağlayıcıdan kota hatası aldığında üstel geri çekilme ve jitter ile sınırlı sayıda yeniden dene; sınırsız retry hem maliyeti hem kotayı daha da zorlar. Kullanıcıya dönük akışlarda makul bir timeout belirle ve aşıldığında ne olacağını tasarla: daha küçük bir modele geçmek, önbellekteki bir cevabı göstermek ya da özelliği zarifçe devre dışı bırakmak. Fallback modelinin çıktısının da aynı eval setinden geçtiğinden emin ol, yoksa kesinti sırasında sessizce kalite kaybedersin. Uzun süren işleri kuyruk ve asenkron işleme ile kullanıcı isteğinden ayırmak sistemi daha öngörülebilir kılar.',
      },
      {
        heading: 'Önbellek: kazanç ve risk',
        body:
          'Aynı veya çok benzer isteklerin tekrarlandığı senaryolarda önbellek hem gecikmeyi hem maliyeti düşürebilir. Birebir eşleşen istekler için klasik önbellek basit ve güvenlidir; anlamsal benzerliğe dayalı önbellek ise daha fazla isabet sağlar ama benzer görünen farklı bir soruya yanlış cevap döndürme riski taşır. En kritik risk veri izolasyonudur: bir kullanıcının kişisel verisini içeren cevap, başka bir kullanıcıya önbellekten dönmemelidir. Bazı sağlayıcıların sunduğu prompt önbellekleme özellikleri de maliyeti azaltabilir; ayrıntıları kullandığın sağlayıcının dokümantasyonundan kontrol et.',
      },
      {
        heading: 'İzleme ve alarm',
        body:
          'Her çağrı için model, uygulama, token sayıları, gecikme, hata kodu ve tahmini maliyeti içeren yapılandırılmış bir kayıt tut ve bunu dağıtık izleme ile ilişkilendir. Bütçe aşımı, hata oranındaki ani artış ve gecikmedeki bozulma için alarm kur; maliyet alarmı olmayan bir LLM servisi, faturayla öğrenilen sürprizlere açıktır. Kaliteyi izlemek için örneklenmiş cevapları düzenli olarak eval’den geçir ve kullanıcı geri bildirimini topla. Dashboard’u yalnızca mühendislik için değil, ürün sahibinin maliyet ve kullanım kararları için de anlaşılır tasarla.',
      },
    ],
    exercise: {
      title: 'Bir LLM özelliği için işletim tasarımı yap',
      steps: [
        'Projedeki veya örnek bir LLM özelliği için beklenen istek hacmini, ortalama token sayılarını ve kabul edilebilir gecikmeyi tahmin et.',
        'Gateway sorumluluklarını (anahtar yönetimi, kota, loglama, yönlendirme) ve loglanacak alanları veri sınıflandırmasıyla birlikte yaz.',
        'Retry, timeout ve fallback davranışını bir akış diyagramıyla tasarla; fallback modelini eval setinden geçirme planını ekle.',
        'Önbellek kullanıp kullanmayacağına karar ver ve veri izolasyonunu nasıl sağlayacağını belgele.',
        'Maliyet, hata oranı ve gecikme için metrikleri ve alarm eşiklerini tanımla; tasarımı bir meslektaşınla gözden geçir.',
      ],
      outcome: 'Gateway, dayanıklılık, önbellek ve izleme kararlarını içeren, gözden geçirilmiş bir LLM işletim tasarım dokümanı.',
    },
    prompts: [
      {
        title: 'Dayanıklılık tasarımı incelemesi',
        prompt:
          'Rol: LLM servislerini canlıda işletmiş kıdemli bir platform mühendisisin.\nBağlam: [özellik açıklaması]. Beklenen hacim: [istek/dk]. Ortalama girdi/çıktı token: [değerler]. Kabul edilebilir gecikme: [süre]. Sağlayıcı ve modeller: [liste].\nMevcut tasarım: [retry, timeout, fallback, önbellek kararları]\nGörev: Bu tasarımdaki zayıf noktaları kota aşımı, sağlayıcı kesintisi, gecikme artışı, maliyet patlaması ve veri izolasyonu senaryoları açısından incele.\nFormat: Senaryo, mevcut davranış, risk, öneri sütunlarından oluşan bir tablo.\nSağlayıcıya özgü emin olmadığın limitleri tahmin etme, dokümantasyonda kontrol edilecek olarak işaretle.',
      },
      {
        title: 'Maliyet tahmini',
        prompt:
          'Aşağıdaki varsayımlarla aylık token hacmini ve maliyet aralığını hesapla.\nGünlük istek: [N]\nOrtalama girdi token: [X]\nOrtalama çıktı token: [Y]\nÖnbellek isabet oranı varsayımı: [yüzde]\nModel fiyatları: [fiyat tablosu, kendi kaynağımdan]\nHesabı adım adım göster ve maliyeti en çok etkileyen iki varsayımı belirt.',
        tip: 'Fiyatları modelin hafızasından değil, sağlayıcının güncel fiyat sayfasından kendin ver.',
      },
    ],
    pitfalls: [
      'Sınırsız veya geri çekilmesiz retry ile kota sorunlarını ve maliyeti büyütmek.',
      'Kullanıcıya özel cevapları izolasyon olmadan paylaşımlı bir önbelleğe koymak.',
      'Fallback modelini kalite değerlendirmesinden geçirmeden devreye almak ve kesintide sessizce kalite kaybetmek.',
    ],
    resources: [
      { title: 'OpenTelemetry dokümantasyonu', type: 'okuma', url: 'https://opentelemetry.io/docs/', note: 'Dağıtık izleme ve metrik standartları için.' },
      { title: 'Kullanılan model sağlayıcısının kota, fiyat ve önbellekleme dokümanları', type: 'iç-kaynak', note: 'Limitler ve fiyatlar sık değişir; projede kullanılan sağlayıcının güncel resmi dokümanını esas al.' },
    ],
  },
  {
    id: 'devops-06-self-hosted-modeller',
    track: 'devops',
    level: 3,
    title: 'Self-hosted ve açık kaynak modeller: maliyet, performans, veri yerelliği',
    summary:
      'Bir modeli kendi altyapında çalıştırmanın ne zaman mantıklı olduğuna; lisans, donanım, serving, kuantizasyon ve operasyon yükünü veri yerelliği gereksinimleriyle birlikte tartarak karar vermeyi öğren.',
    durationMin: 180,
    goals: ['build-ai-features', 'responsible-ai', 'lead-ai-projects'],
    tags: ['llmops', 'cost', 'responsible-ai'],
    outcomes: [
      'Bulut API ile self-hosted model arasındaki tercihi veri yerelliği, maliyet, kalite ve operasyon yükü üzerinden gerekçelendirebilirsin.',
      'Açık ağırlıklı bir modelin lisansını ve kullanım koşullarını kurumsal kullanım açısından değerlendirebilirsin.',
      'Model boyutu, kuantizasyon ve donanım ihtiyacı arasındaki ilişkiyi kavramsal olarak açıklayıp kapasite planlayabilirsin.',
      'Toplam sahip olma maliyetini API maliyetiyle karşılaştıran bir karar dokümanı hazırlayabilirsin.',
    ],
    lesson: [
      {
        heading: 'Neden self-hosted?',
        body:
          'Bankacılık, sigorta ve kamu müşterilerinde verinin belirli bir ülke veya kurum ağının dışına çıkmaması bir gereksinim olabilir; bu durumda modeli müşterinin altyapısında çalıştırmak tek seçenek haline gelebilir. Diğer gerekçeler arasında yüksek ve öngörülebilir hacimde maliyet avantajı, internet bağlantısı olmayan ortamlar ve modeli belirli bir göreve özelleştirme ihtiyacı sayılabilir. Ancak “veri dışarı çıkmasın” gereksinimi bazen bölgesel bulut hizmetleri veya sözleşme güvenceleriyle de karşılanabilir; kararı varsayımla değil, müşterinin hukuk ve bilgi güvenliği ekipleriyle netleştirilmiş gereksinimle ver. Self-hosted seçeneğin operasyon sorumluluğunu tamamen sana devrettiğini unutma.',
      },
      {
        heading: 'Lisans ve model seçimi',
        body:
          '“Açık kaynak” diye anılan modellerin çoğu aslında ağırlıkları paylaşılmış ama kendine özgü lisans koşulları olan modellerdir. Bazı lisanslar ticari kullanımı, kullanıcı sayısını veya belirli kullanım alanlarını kısıtlayabilir; bu yüzden her modelin lisans metnini ve kabul edilebilir kullanım politikasını şirketin hukuk birimiyle birlikte incele. Model seçerken genel liderlik tablolarına değil, kendi görevin için hazırladığın eval setindeki sonuçlara ve Türkçe performansına bak. Modelin nereden indirildiği ve bütünlüğünün doğrulanması da tedarik zinciri güvenliğinin bir parçasıdır.',
      },
      {
        heading: 'Donanım, kuantizasyon ve serving',
        body:
          'Bir modelin ihtiyaç duyduğu GPU belleği; parametre sayısına, ağırlıkların sayısal hassasiyetine ve aynı anda işlenen bağlam uzunluğuna göre büyür. Kuantizasyon ağırlıkları daha düşük hassasiyette saklayarak bellek ihtiyacını ve maliyeti düşürür, ancak göreve bağlı olarak kalite kaybına yol açabilir; bu kaybı mutlaka kendi eval setinle ölç. Canlı ortam için verimli toplu işleme ve bellek yönetimi sunan serving çözümleri (ör. vLLM), yerel deneme için tasarlanmış araçlardan (ör. Ollama) farklı ihtiyaçlara hizmet eder. Kapasiteyi eş zamanlı kullanıcı sayısı, saniyedeki token ve kabul edilebilir gecikme üzerinden planla.',
      },
      {
        heading: 'Toplam sahip olma maliyeti',
        body:
          'Self-hosted maliyeti yalnızca GPU kirası veya donanım alımı değildir; yedeklilik için ek kapasite, boşta geçen süre, model güncellemeleri, güvenlik yamaları, izleme ve bu sistemi işletecek ekibin zamanı da hesaba girer. API maliyetiyle karşılaştırırken aynı kalite seviyesinde, gerçekçi kullanım oranı ve tepe yük varsayımlarıyla hesap yap. Düşük veya dalgalı hacimde API çoğu zaman daha ekonomik kalırken, yüksek ve sabit hacimde self-hosted avantajlı hale gelebilir; ama bu sonucu her proje için kendi rakamlarınla doğrula. Hesabı müşteriye sunarken varsayımları açıkça yaz.',
      },
      {
        heading: 'Veri yerelliği yalnızca modeli taşımak değildir',
        body:
          'Model müşterinin ağında çalışsa bile loglar, izleme verileri, embedding’ler ve yedekler başka bir yere gidiyorsa veri yerelliği sağlanmış sayılmaz. Tüm veri akışını çiz: prompt’lar nerede loglanıyor, vektör veritabanı nerede duruyor, hangi bileşen dış internete erişebiliyor? Erişim kontrolü, şifreleme ve denetim kayıtları self-hosted ortamda da en az bulut kadar sıkı olmalıdır. Bu analizi müşterinin bilgi güvenliği ekibiyle birlikte yapıp yazılı hale getirmek, projenin ileride denetimden geçmesini kolaylaştırır.',
      },
    ],
    exercise: {
      title: 'API mi, self-hosted mı? Karar dokümanı hazırla',
      steps: [
        'Gerçek veya kurgusal bir müşteri senaryosu için veri yerelliği, hacim, gecikme ve kalite gereksinimlerini yaz.',
        'İki veya üç aday açık ağırlıklı model belirle; lisans koşullarını özetle ve hukuk incelemesi gerektiren noktaları işaretle.',
        'Kendi görevine ait küçük bir eval setiyle adayları ve bir API modelini karşılaştır; mümkünse kuantize bir sürümü de dene.',
        'Donanım, yedeklilik, operasyon ekibi ve bakım dahil toplam sahip olma maliyetini API maliyetiyle aynı varsayımlarla hesapla.',
        'Veri akışı diyagramı, maliyet karşılaştırması, riskler ve önerini içeren bir karar dokümanı hazırla ve bir meslektaşınla gözden geçir.',
      ],
      outcome: 'Eval sonuçları, lisans notları, maliyet karşılaştırması ve veri akışı analizi içeren, gerekçeli bir altyapı karar dokümanı.',
    },
    prompts: [
      {
        title: 'Toplam maliyet karşılaştırması',
        prompt:
          'Rol: LLM altyapısı konusunda deneyimli bir bulut mimarısın.\nBağlam: Senaryo: [kullanım senaryosu]. Günlük istek: [N]. Ortalama girdi/çıktı token: [X/Y]. Tepe yük çarpanı: [K]. Gecikme hedefi: [süre]. Veri yerelliği gereksinimi: [gereksinim].\nVerdiğim fiyatlar: API: [fiyatlar], GPU/donanım: [fiyatlar], operasyon ekibi zamanı: [tahmin].\nGörev: API ve self-hosted seçeneklerinin aylık toplam maliyetini aynı varsayımlarla karşılaştır.\nFormat: Varsayımlar listesi, kalem kalem maliyet tablosu, başabaş noktası yorumu, sonucu en çok değiştiren üç varsayım.\nVermediğim fiyat veya donanım performans değerlerini uydurma; eksik bilgiyi soru olarak listele.',
      },
      {
        title: 'Veri akışı ve yerellik kontrolü',
        prompt:
          'Aşağıdaki mimari açıklamasını veri yerelliği açısından incele: [bileşenler ve veri akışları]\nGereksinim: [verinin çıkmaması gereken sınır]\nPrompt, cevap, log, embedding, yedek ve izleme verisinin her biri için nerede saklandığını ve sınırın dışına çıkma riski olup olmadığını tablo halinde göster.\nBelirsiz noktaları müşteriye sorulacak sorular olarak yaz.',
      },
    ],
    pitfalls: [
      '“Açık kaynak” etiketine güvenip model lisansını hukuk incelemesinden geçirmemek.',
      'Self-hosted maliyetini yalnızca GPU fiyatıyla hesaplayıp operasyon ve yedekliliği unutmak.',
      'Modeli içeri alıp logları, embedding’leri veya izleme verisini sınırın dışına göndermeye devam etmek.',
    ],
    resources: [
      { title: 'Hugging Face dokümantasyonu', type: 'okuma', url: 'https://huggingface.co/docs', note: 'Model kartları, lisans bilgileri ve kuantizasyon kavramları için.' },
      { title: 'Şirket açık kaynak ve model lisansı onay süreci', type: 'iç-kaynak', note: 'Bir modeli müşteri projesinde kullanmadan önce hukuk ve bilgi güvenliği onayı için izlenecek adımları ilgili birimlerden öğren.' },
    ],
  },
];
