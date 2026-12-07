import type { QuizBank } from '../types';

// DevOps / Cloud rotası: modül sonu "Kendini sına" soruları (modül başına 3 soru).

export const DEVOPS_QUIZ: QuizBank = {
  'devops-01-dockerfile-cicd': [
    {
      q: 'AI’dan aldığın Dockerfile’da “FROM node:latest”, tek aşamalı build, USER satırı olmayan bir yapı ve “COPY . .” var; projede .dockerignore da yok. İncelemede en öncelikli düzeltme seti hangisi?',
      options: [
        'Dosyayı koruyup imaj tarama aracını pipeline’a ekleyerek bulgulara göre sonra düzeltmek',
        'Build’i hızlandırmak için kaynak kodu bağımlılık kurulumundan önce kopyalamak',
        'Sürümü sabitlemek, çok aşamalı build, root olmayan kullanıcı ve .dockerignore eklemek',
        '“latest” etiketini koruyup imaj her build’de güncel kalsın diye önbelleği kapatmak',
      ],
      answer: 2,
      explain:
        '“latest” etiketi tekrarlanabilirliği bozar, tek aşamalı build derleme araçlarını son imaja taşır, root kullanıcı saldırı yüzeyini büyütür ve .dockerignore olmadan .env gibi dosyalar imaja kopyalanabilir. Tarama aracı faydalıdır ama bu bilinen sorunları sonraya bırakmak yerine incelemede düzeltmek gerekir.',
    },
    {
      q: 'Ekip arkadaşın, pipeline hatasını hızlıca çözmek için içinde veritabanı parolası geçen bir logu AI aracına yapıştırdığını, sonra da sohbeti sildiğini söylüyor. Ne yapılmalı?',
      options: [
        'İlgili ekibe haber verip parolayı döndürmek; sohbeti silmek yeterli değildir',
        'Sohbet silindiği için ek işlem gerekmez, bundan sonra dikkat etmesi yeterlidir',
        'AI aracının destek ekibine yazıp konuşma verisinin kalıcı silinmesini talep etmek',
        'Parolayı pipeline dosyasında yer tutucuyla değiştirip logu yeniden paylaşmak',
      ],
      answer: 0,
      explain:
        'Bir secret prompt’a veya depoya girdiyse onu silmek yetmez; ilgili ekibe haber verilip anahtar döndürülmelidir. Sağlayıcıdan silme talep etmek, değerin bir kez kontrol dışına çıkmış olmasının riskini ortadan kaldırmaz.',
    },
    {
      q: 'AI, CI pipeline’ına imaj taraması için belirli bir sürüm numarasıyla bir eklenti eklemeyi öneriyor; sözdizimi düzgün ve açıklaması ikna edici. Pipeline’a eklemeden önce ne yapmalısın?',
      options: [
        'Sözdizimi doğru olduğu için doğrudan ana dala ekleyip ilk koşumu izlemek',
        'Eklentinin ve sürümünün var olduğunu, kurumsal olarak izinli olduğunu doğrulamak',
        'Modelden eklentinin güvenli olduğunu teyit etmesini ve kaynak göstermesini istemek',
        'Eklentiyi ekleyip hata verirse modelin önereceği alternatif sürüme geçmek',
      ],
      answer: 1,
      explain:
        'Modeller var olmayan bir sürümü veya parametreyi kendinden emin biçimde önerebilir; eklentinin varlığı dokümantasyondan, izinli olduğu kurumsal politikadan doğrulanmalıdır. Modelden teyit istemek aynı kaynağa ikinci kez sormaktır ve uydurmayı yakalamaz.',
    },
  ],

  'devops-02-log-hata-analizi': [
    {
      q: 'Kubernetes’te sürekli yeniden başlayan bir pod var ve nedenini AI ile daraltmak istiyorsun. Hangisi en verimli girdidir?',
      options: [
        'Yalnızca son hata satırını verip olası tüm nedenleri listelemesini istemek',
        'Uygulamanın tüm kaynak kodunu verip hatayı kodun içinde bulmasını istemek',
        'Cluster’daki tüm namespace’lerin son bir saatlik loglarını ham haliyle vermek',
        'Maskelenmiş describe çıktısı, olaylar, son loglar ve son değişiklik bilgisi',
      ],
      answer: 3,
      explain:
        'Tek satırlık bir hata birçok nedenden kaynaklanabilir; describe çıktısı, olaylar, son log satırları, sürüm ve son değişiklik birlikte verildiğinde model olası nedenleri daraltabilir. Tek satırla tüm nedenleri istemek genel tavsiyeden öteye geçmez, ham loglar ise maskelenmeden paylaşılmaz.',
    },
    {
      q: 'Ekip için bir log maskeleme script’i yazıyorsun. Bir arkadaşın her host adını her geçtiği yerde rastgele bir değerle değiştirmeyi öneriyor; aynı host farklı satırlarda farklı adlar alacak. Bunun sakıncası ne?',
      options: [
        'Rastgele değerler maskelenmiş veriyi kolayca geri çözülebilir hale getirir',
        'Model aynı host’a ait olayları ilişkilendiremez, olay zinciri kopar',
        'Rastgele değer üretmek script’i yavaşlatır, büyük loglarda kullanılamaz',
        'Host adları hassas bilgi sayılmadığı için maskelemeye zaten gerek yoktur',
      ],
      answer: 1,
      explain:
        'Maskelemede tutarlılık önemlidir: aynı host her yerde aynı takma adla değiştirilirse model ilişkileri hâlâ görebilir. İç host adları maskelenmesi gereken bilgiler arasındadır; sorun maskelemenin kendisi değil, tutarsız yapılmasıdır.',
    },
    {
      q: 'AI’a “son bir saatte ödeme servisinde 5xx dönen istekleri dakika bazında say” dedin ve log platformunun dilinde bir sorgu aldın. Bu sorguyu bir alarma bağlamadan önce ne yapmalısın?',
      options: [
        'Alan ve etiket adlarını ortamınla karşılaştırıp dar bir aralıkta sonucu kontrol etmek',
        'Sorgu hatasız çalıştığı için bir eşik belirleyip alarmı hemen devreye almak',
        'Modelden sorgunun doğru olduğunu açıklamasıyla birlikte teyit etmesini istemek',
        'Sorguyu en geniş zaman aralığında çalıştırıp yalnızca performansını ölçmek',
      ],
      answer: 0,
      explain:
        'Model senin ortamındaki alan ve etiket adlarını bilmez, tahmin eder; sorgu hatasız çalışsa bile yanlış alanı sayıyor olabilir. Önce dar bir zaman aralığında çalıştırıp sonucun mantıklı olduğunu görmek gerekir, çünkü hatasız çalışmak doğru olmak anlamına gelmez.',
    },
  ],

  'devops-03-iac-terraform-helm': [
    {
      q: 'AI ile yazdığın Terraform değişikliği validate adımından geçti. Plan çıktısında ise bir veritabanı kaynağının silinip yeniden oluşturulacağı görünüyor. Ne yapmalısın?',
      options: [
        'Apply etmeden yeniden oluşturmanın nedenini bulup veri kaybı riskini değerlendirmek',
        'Validate geçtiği için plan çıktısını güvenli sayıp değişikliği apply etmek',
        'Yeniden oluşturmayı olağan bir davranış sayıp plan uyarısını görmezden gelmek',
        'Ham plan çıktısını AI’a yapıştırıp apply için onay vermesini istemek',
      ],
      answer: 0,
      explain:
        'Kodun hatasız doğrulanması doğru olduğu anlamına gelmez; plan çıktısında neyin yeniden oluşturulacağı ve silineceği okunmalı, özellikle veri tutan kaynaklarda neden anlaşılmadan apply edilmemelidir. Ham planı AI’a yapıştırmak hem hassas bilgi sızdırır hem de son kararı insandan alır.',
    },
    {
      q: 'AI’dan bir Terraform hatasını açıklamasını isteyeceksin. Elinde state dosyası, ham plan çıktısı ve hatalı modülün kodu var. Hangisi doğru paylaşım biçimidir?',
      options: [
        'State dosyasını hesap numaralarını silerek paylaşmak, çünkü hatayı en iyi o gösterir',
        'Ham plan çıktısını ve state dosyasını şirketin onayladığı araca birlikte yapıştırmak',
        'Yalnızca hata mesajını paylaşıp modül kodunu ve sürüm bilgisini hiç vermemek',
        'Sürüm bilgisi, modül kodu ve hatayı; hesap ve alan adlarını yer tutucuyla vermek',
      ],
      answer: 3,
      explain:
        'State dosyası ve ham plan çıktısı kaynak ID’leri, hesap numaraları ve secret değerleri içerebilir; bunlar prompt’a girmez. Yalnızca hata mesajını vermek güvenli ama bağlamsız kalır; yer tutucuyla temizlenmiş kod ve sürüm bilgisi doğru dengeyi kurar.',
    },
    {
      q: 'AI’dan bir uygulama için Helm chart istedin. Chart lint’ten geçiyor; ama kaynak limitleri ve probe’lar yok, container root olarak çalışıyor ve test ile canlı için iki ayrı chart kopyası önerilmiş. En doğru düzeltme hangisi?',
      options: [
        'Lint geçtiği için chart’ı test ortamına alıp eksikleri canlıya çıkmadan önce tamamlamak',
        'Canlı kopyasına limit ve probe ekleyip test kopyasını modelin örnek ayarlarıyla olduğu gibi bırakmak',
        'Limit, probe ve root olmayan bağlam ekleyip ortam farkını tek chart’ın values dosyalarında tutmak',
        'Ayarları model belirlesin diye chart’ı daha ayrıntılı bir prompt’la sıfırdan yeniden ürettirmek',
      ],
      answer: 2,
      explain:
        'Modeller sıklıkla eksik probe ve aşırı yetkili ayarlarla gelir; limit, probe ve root olmayan güvenlik bağlamı açıkça eklenmeli, render edilen manifest gözle okunmalıdır. Ortam farkları values dosyalarında tutulur; test ve canlı için ayrı chart kopyaları zamanla birbirinden ayrışır.',
    },
  ],

  'devops-04-incident-yonetimi': [
    {
      q: 'Canlı ortam olayı sırasında AI, sorunlu servisin veritabanı bağlantılarını sıfırlayacak bir komut öneriyor; komutun bütün parametrelerini tam olarak anlamıyorsun. Ne yapmalısın?',
      options: [
        'Olay sürerken zaman kritik olduğu için komutu çalıştırıp sonucu izlemek',
        'Ne yaptığını tam anlayıp mümkünse bir meslektaşla teyit etmeden çalıştırmamak',
        'Komutu AI’a adım adım açıklatıp açıklama mantıklı gelirse çalıştırmak',
        'Komutu olay kanalına yapıştırıp ilk birkaç dakikada itiraz gelmezse çalıştırmak',
      ],
      answer: 1,
      explain:
        'Olay anında AI bir asistandır; önerdiği komut canlıda ne yaptığı tam anlaşılmadan çalıştırılmaz, mümkünse bir meslektaşla teyit edilir ve karar olay sorumlusundadır. AI’a açıklatmak anlamaya yardım eder ama doğrulamanın yerini tutmaz, çünkü açıklama da hatalı olabilir.',
    },
    {
      q: 'Olayın 20. dakikasında yöneticiler için durum güncellemesi yazdırıyorsun. Taslakta “Sorun bir yapılandırma hatasından kaynaklanıyor, 30 dakika içinde çözülecek” cümlesi var; ikisi de henüz doğrulanmadı. Taslağı nasıl düzeltirsin?',
      options: [
        'Cümleyi koruyup sonuna “bu bilgiler tahminidir” notunu ekleyerek göndermek',
        'Teknik ayrıntıyı artırıp yapılandırma hatasının hangi serviste olduğunu da yazmak',
        'Doğrulanmamış neden ve süreyi çıkarıp etkiyi, durumu ve sonraki güncelleme saatini yazmak',
        'Paydaşları endişelendirmemek için etkiyi küçültüp olayın tamamen kontrol altında olduğunu yazmak',
      ],
      answer: 2,
      explain:
        'Güveni en çok zedeleyen şey geri alınması gereken açıklamalardır; güncelleme etkiyi, mevcut durumu ve bir sonraki güncelleme zamanını sakin bir dille içermeli, doğrulanmamış neden ve süre tahmini taşımamalıdır. “Tahminidir” notu eklemek, okuyanın aklında kalan süreyi değiştirmez.',
    },
    {
      q: 'Kapanmış bir olay için AI’dan postmortem taslağı aldın. Taslakta “Operatör yanlış komutu canlıya uyguladı; kök neden insan hatası” yazıyor ve sonunda hazır bir runbook var. Hangisi en doğru sonraki adım?',
      options: [
        'Kök neden net olduğu için operatöre eğitim aksiyonu yazıp postmortem’i kapatmak',
        'Taslağı olduğu gibi yayımlayıp runbook’u hemen nöbetçi dokümanlarına eklemek',
        'Kişi adını çıkarıp “insan hatası” tespitini koruyarak taslağı ekiple paylaşmak',
        'İfadeyi sistem odaklı yapıp “neden”i derinleştirmek, runbook’u test ortamında denemek',
      ],
      answer: 3,
      explain:
        'Postmortem suçlu bulmak için değil, sistemin hatayı nasıl mümkün kıldığını anlamak içindir; “komut bir onay adımı olmadan canlıya uygulanabiliyordu” gibi sistem odaklı ifadelerle katkıda bulunan faktörler derinleştirilir. Denenmemiş bir runbook olay anında yanlış güven verir; önce test ortamında denenmelidir.',
    },
  ],

  'devops-05-llm-canli-isletim': [
    {
      q: 'LLM sağlayıcısından yoğun saatlerde kota hatası alıyorsunuz. Bir geliştirici, hata alan her isteği başarılı olana kadar hemen yeniden denemeyi öneriyor. En doğru yaklaşım hangisi?',
      options: [
        'Retry’ı sınırsız bırakıp her denemede bekleme süresini sabit tutmak',
        'Retry’ı tamamen kapatıp kota hatasında kullanıcıya genel bir hata göstermek',
        'Her isteği aynı anda iki sağlayıcıya gönderip önce dönen cevabı kullanmak',
        'Üstel geri çekilme ve jitter ile sınırlı retry yapıp timeout ve fallback tasarlamak',
      ],
      answer: 3,
      explain:
        'Sınırsız ve geri çekilmesiz retry hem kotayı daha da zorlar hem maliyeti büyütür; üstel geri çekilme ve jitter ile sınırlı deneme yapılmalı, timeout aşıldığında ne olacağı (küçük model, önbellek, zarif devre dışı bırakma) tasarlanmalıdır. Retry’ı tamamen kapatmak, geçici hatalarda kullanıcı deneyimini gereksiz yere bozar.',
    },
    {
      q: 'Müşteri hesap özetini açıklayan bir LLM özelliğinde maliyeti düşürmek için anlamsal önbellek kurmak istiyorsunuz. En kritik risk ve önlem hangisi?',
      options: [
        'Kişisel cevabın başka kullanıcıya dönmesi; önbellek kullanıcı bazında izole edilmeli',
        'Önbelleğin bellek tüketimi; isabet oranı düşük kayıtlar her saat başı otomatik olarak temizlenmeli',
        'Cevapların bayatlaması; önbellek süresi birkaç dakikayla sınırlandırılmalı',
        'Faturanın izlenememesi; önbellek isabetleri ayrı bir log dosyasına yazılmalı',
      ],
      answer: 0,
      explain:
        'En kritik önbellek riski veri izolasyonudur: kişisel veri içeren bir cevap başka bir kullanıcıya önbellekten dönmemelidir; anlamsal önbellek ayrıca benzer görünen farklı bir soruya yanlış cevap döndürebilir. Bayatlama gerçek bir konu olsa da bir veri sızıntısı kadar ağır sonuç doğurmaz.',
    },
    {
      q: 'Ana model sağlayıcısında kesinti olduğunda trafiğin otomatik olarak daha küçük bir modele geçtiği bir fallback kurdunuz. Kesinti tatbikatında hata oranı sıfır göründü. Neyi gözden kaçırıyor olabilirsiniz?',
      options: [
        'Fallback modeli daha yavaş olduğu için tüm timeout değerlerinin iki katına çıkarılması gerektiğini',
        'Gateway loglarının kesinti sırasında tutulmadığını ve izlemenin kör kaldığını',
        'Fallback cevaplarının aynı eval setinden geçmediğini; kalitenin sessizce düşebileceğini',
        'Kesinti tatbikatının test ortamında değil canlı trafikle yapılması gerektiğini',
      ],
      answer: 2,
      explain:
        'Başarılı bir HTTP yanıtı işe yarar içerik garantisi değildir; fallback modelin çıktısı aynı eval setinden geçmezse kesinti sırasında hata oranı sıfır görünürken kalite sessizce düşebilir. Gecikme de izlenmeli, ama sıfır hata oranının gizlediği asıl kör nokta içerik kalitesidir.',
    },
  ],

  'devops-06-self-hosted-modeller': [
    {
      q: 'Ekip, “açık kaynak” diye tanıtılan ve kendi Türkçe eval setinizde iyi sonuç veren bir modeli bir sigorta müşterisinin projesinde ticari olarak kullanmak istiyor. Kurulumdan önce hangisi yapılmalı?',
      options: [
        'Açık kaynak etiketi ticari kullanıma izin verdiği için doğrudan kuruluma geçmek',
        'Lisansı ve kullanım politikasını hukukla incelemek, ağırlık bütünlüğünü doğrulamak',
        'Genel liderlik tablosunda üst sıralarda yer alıyorsa lisans riskini kabul edilebilir saymak',
        'Eval sonucu iyi olduğu için lisans incelemesini canlıya geçiş öncesine ertelemek',
      ],
      answer: 1,
      explain:
        '“Açık kaynak” diye anılan modellerin çoğu kendine özgü lisansı olan açık ağırlıklı modellerdir; ticari kullanım, kullanıcı sayısı veya kullanım alanı kısıtlanabildiği için hukuk birimiyle incelenir. Modelin nereden indirildiği ve bütünlüğü de tedarik zinciri güvenliğinin parçasıdır; incelemeyi ertelemek, emeği lisansı uygun olmayabilecek bir modele yatırmaktır.',
    },
    {
      q: 'Model müşterinin ağında çalışmaya başladı; ancak prompt logları merkezi bir bulut log servisine, embedding’ler ise başka bölgedeki yönetilen bir vektör veritabanına gidiyor. Ekip “Model içeride, veri yerelliği tamam” diyor. Değerlendirmen hangisi?',
      options: [
        'Doğru; veri yerelliği modelin çalıştığı yerle ilgilidir, loglar kapsam dışıdır',
        'Doğru; embedding’ler ham metin olmadığı için veri yerelliği riski taşımaz',
        'Eksik; loglar ve embedding’ler sınır dışına gittikçe veri yerelliği sağlanmış sayılmaz',
        'Eksik; ama tek sorun model ağırlıklarının nereden indirildiğinin bilinmemesidir',
      ],
      answer: 2,
      explain:
        'Model içeride çalışsa bile loglar, izleme verileri, embedding’ler ve yedekler başka yere gidiyorsa veri yerelliği sağlanmış sayılmaz; tüm veri akışı çizilmelidir. Embedding’ler de bu akışın parçasıdır; ham metin olmamaları onları sınır dışına göndermeyi meşru kılmaz.',
    },
    {
      q: 'Ekip arkadaşın self-hosted modelin aylık GPU kirasını API faturasıyla karşılaştırıp “Self-hosted yarı fiyatına geliyor” diyor. Hesaptaki en önemli eksik hangisi?',
      options: [
        'Yedeklilik, boşta süre, güncelleme, güvenlik yaması ve işletim ekibinin zamanı',
        'GPU fiyatlarının dönemsel değişimi; hesabın yalnızca yıllık ortalamayla yapılması',
        'API sağlayıcısının ileride fiyatlarını artırma ihtimalinin hesaba katılmaması',
        'Kuantizasyonla GPU maliyetinin daha da düşürülebileceğinin hesaba katılmaması',
      ],
      answer: 0,
      explain:
        'Toplam sahip olma maliyeti yalnızca GPU kirası değildir; yedeklilik için ek kapasite, boşta geçen süre, model güncellemeleri, güvenlik yamaları, izleme ve ekibin zamanı da hesaba girer ve karşılaştırma aynı kalite ile gerçekçi kullanım varsayımlarıyla yapılır. Fiyat dalgalanmaları önemli olabilir ama bu gizli kalemlerin yanında ikincil kalır.',
    },
  ],
};
