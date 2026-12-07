import type { Module } from '../types';

// UX / UI Tasarımcı rotası: araştırma sentezi, prototipleme ve AI ürünleri için deneyim tasarımı.

export const UX_MODULES: Module[] = [
  {
    id: 'ux-01-arastirma-sentezi',
    track: 'ux',
    level: 1,
    title: 'AI ile kullanıcı araştırması sentezi',
    summary:
      'Kullanıcı görüşmesi notlarından AI ile temaları, ihtiyaçları ve içgörüleri çıkarmayı; her bulguyu katılımcı alıntısına bağlayarak doğrulamayı öğren.',
    durationMin: 75,
    goals: ['productivity', 'responsible-ai'],
    tags: ['ux-research', 'responsible-ai'],
    outcomes: [
      'Görüşme notlarını AI’a vermeden önce kişisel verilerden arındırabilirsin.',
      'Notlardan temaları, ihtiyaçları ve sorun noktalarını alıntılarla birlikte çıkartabilirsin.',
      'AI’ın önerdiği temaları kendi okumanla karşılaştırarak doğrulayabilirsin.',
      'Bulguları ekip ve paydaşlarla paylaşılabilir bir içgörü özetine dönüştürebilirsin.',
    ],
    lesson: [
      {
        heading: 'Sentez, araştırmanın en yavaş kısmıdır',
        body:
          'Beş altı kullanıcı görüşmesinden sonra elinde onlarca sayfa not ve transkript birikir; bunları okuyup temalara ayırmak günler sürebilir. AI bu aşamada güçlü bir yardımcıdır: notları hızla tarar, tekrar eden ifadeleri gruplar ve ilk tema önerilerini çıkarır. Ancak sentezin özü, kullanıcının söylediği ile kastettiği arasındaki farkı yakalamaktır ve bu yorum hâlâ araştırmacıya aittir. AI’ı, afinite haritalamanın ilk turunu yapan bir asistan olarak düşün.',
      },
      {
        heading: 'Önce anonimleştir',
        body:
          'Görüşme notları katılımcı adları, iş yerleri, sağlık ya da finans durumu gibi kişisel ve hassas bilgiler içerebilir. Notları AI’a vermeden önce isimleri katılımcı kodlarıyla (K1, K2) değiştir ve tanımlayıcı ayrıntıları çıkar. Katılımcı onay formunda verilerin nasıl işleneceği yazıyorsa bu kapsamın dışına çıkma ve yalnızca şirketin onayladığı araçları kullan. Bankacılık veya sağlık sigortası gibi projelerde bu adım pazarlık konusu değildir.',
      },
      {
        heading: 'Alıntısız tema yoktur',
        body:
          'AI, dayanağı zayıf olan ya da yalnızca tek bir katılımcının söylediği bir şeyi genel bir tema gibi sunabilir. Bunu önlemek için her tema için destekleyen katılımcı kodlarını ve birebir alıntıları iste. Bir temayı kaç katılımcının desteklediğini görmek, bulgunun gücünü değerlendirmeni sağlar. Alıntısı gösterilemeyen temayı ya sil ya da “doğrulanacak hipotez” olarak işaretle.',
      },
      {
        heading: 'Kendi okumanla karşılaştır',
        body:
          'En iyi sonuç, AI sentezini kendi sentezinle karşılaştırdığında ortaya çıkar. Notların en az bir kısmını kendin okuyup temalarını çıkar, sonra AI’ın listesiyle yan yana koy. AI’ın görüp senin kaçırdığın bağlantılar ile senin görüp AI’ın kaçırdığı nüanslar en değerli bulgulardır. Kullanıcının tereddütleri, sessizlikleri ve beden dili gibi transkripte yansımayan sinyaller yalnızca senin notlarında yaşar.',
      },
      {
        heading: 'İçgörüyü paylaşılabilir hale getir',
        body:
          'Tema listesi kendi başına ekibe yön vermez; onu içgörüye dönüştürmen gerekir. İyi bir içgörü gözlemi, nedenini ve tasarım için anlamını birlikte söyler: “Kullanıcılar başvuru durumunu telefonla soruyor, çünkü ekrandaki durum ifadeleri belirsiz; bu yüzden durum metinleri ve bildirimler öncelikli.” AI’dan bulguları bu kalıpta yazmasını ve her birine bir güven düzeyi eklemesini isteyebilirsin. Paylaşmadan önce her içgörünün arkasındaki alıntıları bir kez daha kontrol et.',
      },
    ],
    exercise: {
      title: 'Görüşme notlarından içgörü özetine',
      steps: [
        'En az üç görüşmenin notlarını topla ve tüm kişisel bilgileri katılımcı kodlarıyla değiştir.',
        'Notlardan birini kendin okuyup aklına gelen temaları yaz.',
        'Tema çıkarma prompt’u ile AI’dan temaları, destekleyen katılımcıları ve alıntıları iste.',
        'İki listeyi karşılaştır; alıntısı zayıf temaları hipotez olarak işaretle ve kaçırılan nüansları ekle.',
        'En güçlü üç bulguyu gözlem, neden ve tasarım anlamı kalıbında içgörüye dönüştür.',
      ],
      outcome: 'Alıntılarla desteklenmiş bir tema listesi ve ekiple paylaşılabilecek üç içgörülük bir özet.',
    },
    prompts: [
      {
        title: 'Alıntılı tema çıkarma',
        prompt:
          'Rol: Deneyimli bir UX araştırmacısısın.\nBağlam: [ürün / hizmet] için [kullanıcı grubu] ile yapılan görüşmelerin anonimleştirilmiş notları aşağıda. Katılımcılar K1, K2... olarak kodlandı. Araştırma sorusu: [araştırma sorusu].\nGörev: Notlardaki temaları çıkar. Her tema için kısa bir başlık, bir cümlelik açıklama, destekleyen katılımcı kodları ve en az iki birebir alıntı yaz.\nKurallar: Yalnızca tek katılımcıda geçen konuları “zayıf sinyal” olarak ayrı listele. Notlarda olmayan bir yorum ekleme. Çelişen görüşleri ayrıca belirt.\n\nNotlar:\n[notlar]',
        tip: 'Araştırma sorusunu vermek, modelin ilgisiz ama göze çarpan konulara kaymasını azaltır.',
      },
      {
        title: 'Temadan içgörüye',
        prompt:
          'Aşağıdaki temaları içgörüye dönüştür. Her içgörü şu kalıpta olsun: Gözlem (ne gördük), Neden (alıntıyla desteklenen muhtemel neden), Tasarım anlamı (ne yapmalıyız). Her içgörüye destekleyen katılımcı sayısına göre bir güven düzeyi (yüksek/orta/düşük) ekle.\n\n[temalar ve alıntılar]',
      },
    ],
    pitfalls: [
      'Ham görüşme notlarını anonimleştirmeden ya da onaysız bir araca yüklemek.',
      'Tek bir katılımcının söylediğini, AI öyle sundu diye genel bir tema olarak kabul etmek.',
      'Notları hiç okumadan sentezi tamamen AI’a bırakmak ve nüansları kaybetmek.',
    ],
    resources: [
      {
        title: 'Nielsen Norman Group',
        type: 'okuma',
        url: 'https://www.nngroup.com/',
        note: 'Kullanıcı araştırması ve sentez yöntemleri üzerine kapsamlı makaleler.',
      },
      {
        title: 'Araştırma onay formu ve veri saklama kuralları',
        type: 'iç-kaynak',
        note: 'Katılımcı verisinin nasıl işleneceğini ve ne kadar saklanacağını kontrol et.',
      },
    ],
  },
  {
    id: 'ux-02-ux-writing',
    track: 'ux',
    level: 1,
    title: 'AI ile mikro metin ve UX writing',
    summary:
      'Buton, hata mesajı, boş durum ve onboarding metinlerini AI ile alternatifli üretmeyi; marka sesi, netlik ve erişilebilirlik açısından değerlendirmeyi öğren.',
    durationMin: 60,
    goals: ['productivity'],
    tags: ['design-gen', 'accessibility'],
    outcomes: [
      'Bir arayüz durumu için bağlamı ve kısıtları vererek alternatifli mikro metin üretebilirsin.',
      'Hata mesajlarını “ne oldu, neden oldu, ne yapmalıyım” yapısında yazdırabilirsin.',
      'Ses ve ton rehberini prompt’a ekleyerek tutarlı bir dil elde edebilirsin.',
      'Üretilen metinleri uzunluk, açıklık ve erişilebilirlik açısından değerlendirebilirsin.',
    ],
    lesson: [
      {
        heading: 'Mikro metin küçük ama etkili',
        body:
          'Buton etiketleri, form yardım metinleri, hata mesajları ve boş durum ekranları, kullanıcının bir ürünle kurduğu ilişkiyi doğrudan etkiler. Bu metinler kısa olduğu için kolay görünür, ama doğru kelimeyi bulmak çoğu zaman uzun düşünmeyi gerektirir. AI, tek bir durum için on farklı alternatif üreterek bu düşünme sürecini hızlandırır. Senin işin, bu alternatifler arasından kullanıcıya ve bağlama en uygun olanı seçmek ve iyileştirmektir.',
      },
      {
        heading: 'Bağlam olmadan iyi metin olmaz',
        body:
          '“Bir hata mesajı yaz” dediğinde genel ve hiçbir ürüne ait olmayan bir metin alırsın. Modele ekranı, kullanıcının o an ne yapmaya çalıştığını, hatanın nedenini, karakter sınırını ve kullanıcının duygusal durumunu anlat. Örneğin kredi başvurusunun son adımında oturum süresi dolan bir kullanıcı, girdiği bilgileri kaybetmekten endişe eder ve metin önce bu endişeye cevap vermelidir. Onaylı bir araçla ekran görüntüsü paylaşıyorsan, görüntüde gerçek müşteri verisi olmadığından emin ol.',
      },
      {
        heading: 'Hata mesajının üç sorusu',
        body:
          'İyi bir hata mesajı üç soruyu cevaplar: Ne oldu, neden oldu ve şimdi ne yapmalıyım? Kullanıcıyı suçlayan (“Geçersiz giriş yaptınız”), teknik (“Hata 500”) ya da belirsiz (“Bir şeyler ters gitti”) ifadelerden kaçınmak gerekir. Modelden hata mesajlarını bu üç soru yapısında ve kullanıcıyı suçlamayan bir dille yazmasını açıkça iste. Ardından her alternatifi gerçek bir kullanıcının gözüyle oku ve bir sonraki adımın net olup olmadığını kontrol et.',
      },
      {
        heading: 'Marka sesi ve terim tutarlılığı',
        body:
          'Bir bankanın uygulaması ile bir perakende markasının uygulaması aynı tonla konuşmamalıdır. Projenin bir ses ve ton rehberi varsa birkaç ilkesini ve örnek cümlesini prompt’a ekle; yoksa “resmi ama sıcak, kısa cümleler, siz hitabı” gibi net bir tanım ver. Terim tutarlılığı da önemlidir: bir ekranda “hesap”, diğerinde “profil” denmemesi için kullanılan terimlerin listesini modele ver. Böylece farklı zamanlarda yazılan metinler bile aynı ürünün sesi gibi okunur.',
      },
      {
        heading: 'Erişilebilir ve yerelleştirilebilir metin',
        body:
          'İyi mikro metin; ekran okuyucu kullanan, Türkçeyi ikinci dil olarak konuşan ya da acele eden kullanıcılar için de anlaşılır olmalıdır. Kısa cümleler, yaygın kelimeler ve anlamlı buton etiketleri (“Tamam” yerine “Başvuruyu gönder”) erişilebilirliği artırır. İkon butonları için ekranda görünmeyen erişilebilir etiketleri de AI’dan isteyebilirsin. Metinler başka dillere çevrilecekse uzunluk değişimini hesaba kat ve deyim ya da kelime oyunu kullanmaktan kaçın.',
      },
    ],
    exercise: {
      title: 'Bir akışın mikro metinlerini yeniden yaz',
      steps: [
        'Üzerinde çalıştığın ya da sık kullandığın bir ürünün bir akışını seç (ör. kayıt, ödeme, başvuru).',
        'Akıştaki buton, hata, boş durum ve yardım metinlerini bir tabloya çıkar.',
        'Bağlam, ton ve karakter sınırı vererek her metin için AI’dan üç alternatif iste.',
        'Hata mesajlarını “ne oldu, neden, ne yapmalıyım” yapısına göre kontrol et; en iyisini seçip düzenle.',
        'Seçtiğin metinleri bir meslektaşına bağlamsız okut ve ne anlama geldiklerini sor.',
      ],
      outcome: 'Bir akış için gerekçeli, tutarlı ve küçük bir okuma testinden geçmiş mikro metin seti.',
    },
    prompts: [
      {
        title: 'Bağlamlı mikro metin üretimi',
        prompt:
          'Rol: Deneyimli bir UX writer’sın.\nBağlam: Ürün: [ürün tipi]. Kullanıcı: [kullanıcı ve o anki amacı]. Ekran/durum: [durum]. Ton: [ses ve ton tanımı]. Hitap: [siz/sen]. Kullanılacak terimler: [terim listesi].\nGörev: Bu durum için [başlık / buton / açıklama / hata mesajı] metni yaz.\nKurallar: Her öğe için üç alternatif ver. [N] karakteri geçme. Hata mesajları ne olduğunu, neden olduğunu ve kullanıcının ne yapması gerektiğini söylesin ve kullanıcıyı suçlamasın. Her alternatifin altına tek cümlelik gerekçe yaz.',
        tip: 'Alternatifleri yüksek sesle oku; kulağa doğal gelmeyen metin ekranda da doğal durmaz.',
      },
    ],
    pitfalls: [
      'Bağlam ve ton vermeden metin isteyip jenerik, markaya uymayan sonuçlar almak.',
      'Ekran görüntüsünü gerçek müşteri verisiyle birlikte onaysız araçlara yüklemek.',
      'Üretilen metni kullanıcıyla ya da ekiple denemeden doğrudan tasarıma koymak.',
    ],
    resources: [
      {
        title: 'Nielsen Norman Group',
        type: 'okuma',
        url: 'https://www.nngroup.com/',
        note: 'UX writing ve hata mesajı yazımı üzerine makaleler.',
      },
      {
        title: 'Proje ses ve ton rehberi',
        type: 'iç-kaynak',
        note: 'Müşterinin marka rehberi varsa terim listesiyle birlikte prompt’a ekle.',
      },
    ],
  },
  {
    id: 'ux-03-prototipleme',
    track: 'ux',
    level: 2,
    title: 'AI ile hızlı prototipleme ve wireframe',
    summary:
      'Fikirden wireframe’e ve çalışan prototipe AI ile hızla geçmeyi öğren: akışı metinle tanımlamak, AI’dan koda prototip üretmek ve sonucu tasarım sistemine göre eleştirmek.',
    durationMin: 120,
    goals: ['productivity', 'build-ai-features'],
    tags: ['design-gen', 'frontend-ai'],
    outcomes: [
      'Bir özelliği kullanıcı akışı ve ekran listesi olarak metinle tanımlayabilirsin.',
      'AI ile birden fazla yerleşim alternatifi üretip gerekçeli biçimde seçebilirsin.',
      'AI’dan tıklanabilir bir HTML/CSS ya da bileşen tabanlı prototip ürettirebilirsin.',
      'Prototipi tasarım sistemi, erişilebilirlik ve uygulanabilirlik açısından eleştirebilirsin.',
    ],
    lesson: [
      {
        heading: 'Prototip bir soruyu cevaplamak içindir',
        body:
          'Prototipin amacı güzel görünmek değil, bir soruyu cevaplamaktır: Kullanıcı bu akışı anlıyor mu, yerleşim bilgiyi doğru sırada veriyor mu, paydaş neyi kastettiğimizi görebiliyor mu? AI ile prototip üretmek çok hızlı olduğu için, hangi soruyu cevaplamak istediğini en başta yazmak daha da önemli hale gelir. Aksi halde güzel ama hiçbir şey öğretmeyen ekranlar birikir. Soruyu yazmak, prototipin ne zaman “yeterince iyi” olduğuna karar vermeni de kolaylaştırır.',
      },
      {
        heading: 'Önce akış, sonra ekran',
        body:
          'Ekran çizmeye başlamadan önce akışı metinle tanımla: kullanıcı kim, nereden geliyor, hangi adımları izliyor, hangi karar noktaları var ve akış nerede bitiyor. AI bu metinden ekran listesini, her ekrandaki temel bileşenleri ve hata ya da boş durum gibi sık unutulan ekranları önerebilir. Bu liste, Figma’da çizmeye ya da kod prototipine geçmeden önce paydaşlarla uzlaşmak için hızlı bir araçtır. Akışta belirsiz kalan noktalar, araştırmada sorulacak sorulara dönüşür.',
      },
      {
        heading: 'Alternatif üret, birini seç',
        body:
          'AI’ın en büyük gücü, aynı ekran için kısa sürede birçok farklı yaklaşım üretebilmesidir. Bir ekran için üç farklı yerleşim iste; örneğin bilgi yoğun bir tablo, adım adım ilerleyen bir sihirbaz ve kart tabanlı bir özet. Bazı tasarım araçlarının AI özellikleri ve eklentileri metin tarifinden wireframe üretebilir; araç ne olursa olsun alternatifleri yan yana koyup kullanıcının amacına göre değerlendir. Seçtiğin alternatifin gerekçesini yazmak, tasarım kararını ileride savunmanı kolaylaştırır.',
      },
      {
        heading: 'AI’dan koda prototip',
        body:
          'Kod üretebilen bir AI asistanından tek dosyalık bir HTML/CSS ya da bileşen tabanlı (ör. React) tıklanabilir prototip isteyebilirsin. Gerçek etkileşim, gerçekçi veri ve farklı ekran boyutları statik ekranlardan çok daha fazlasını gösterir ve kullanılabilirlik testinde daha doğal tepkiler almanı sağlar. Prototipte gerçek müşteri verisi değil, gerçekçi ama sentetik veri kullan. Bu kodun canlıya gidecek kod olmadığını ekiple açıkça konuş; prototip kodu hızlı öğrenmek içindir ve kalite standardı farklıdır.',
      },
      {
        heading: 'Tasarım sistemiyle eleştir',
        body:
          'AI tarafından üretilen ekranlar genellikle jenerik görünür ve projenin tasarım sistemini, bileşen kütüphanesini ya da erişilebilirlik kurallarını bilmez. Prototipi tasarım sistemindeki bileşenlerle eşleştir, renk kontrastını ve klavyeyle gezinmeyi kontrol et ve tutarsız boşlukları düzelt. Bir frontend geliştiriciyle kısa bir gözden geçirme, teknik olarak zor ya da pahalı tasarım kararlarını erken yakalar. Bu iş birliği, tasarımdan koda geçişte kaybedilen zamanı azaltır.',
      },
    ],
    exercise: {
      title: 'Bir özelliği bir öğleden sonrada prototiple',
      steps: [
        'Küçük bir özellik seç (ör. randevu alma, başvuru durumu sorgulama) ve prototipin cevaplayacağı soruyu tek cümleyle yaz.',
        'Akışı metinle tanımlayıp AI’dan ekran listesini, temel bileşenleri ve hata, boş ve yükleniyor durumlarını iste.',
        'Ana ekran için üç farklı yerleşim alternatifi ürettir ve birini gerekçesiyle seç.',
        'Seçtiğin yaklaşım için AI’dan sentetik verili, tıklanabilir tek dosyalık bir HTML prototip iste ve tarayıcıda aç.',
        'Prototipi tasarım sistemi, kontrast ve klavyeyle gezinme açısından kontrol et; bir geliştiriciden uygulanabilirlik görüşü al.',
      ],
      outcome: 'Belirli bir soruyu test etmeye hazır, tıklanabilir bir prototip ve gerekçeli tasarım kararları.',
    },
    prompts: [
      {
        title: 'Akıştan ekran listesine',
        prompt:
          'Rol: Kıdemli bir ürün tasarımcısısın.\nBağlam: [ürün] için [kullanıcı] şu amaca ulaşmak istiyor: [amaç]. Kısıtlar: [platform, cihaz, mevzuat vb.].\nGörev: Bu amaca giden kullanıcı akışını adım adım yaz. Ardından her adım için gereken ekranı, ekrandaki temel bileşenleri ve ekranın hata, boş ve yükleniyor durumlarını listele.\nKurallar: Akışta varsaydığın her şeyi “Varsayım” olarak işaretle. En sonda kullanıcıyla test edilmesi gereken 3 belirsiz noktayı yaz.',
      },
      {
        title: 'Tıklanabilir HTML prototip',
        prompt:
          'Aşağıdaki ekran akışı için tek dosyalık, harici kütüphane kullanmayan bir HTML/CSS/JavaScript prototip yaz. Ekranlar arasında butonlarla geçiş olsun. Gerçekçi ama sentetik Türkçe veri kullan. Mobil ve masaüstü genişliğinde düzgün görünsün. Butonlar ve form alanları klavyeyle kullanılabilsin ve anlamlı etiketlere sahip olsun. Renkler için yalnızca şu paleti kullan: [renk kodları].\n\nAkış ve ekranlar:\n[akış]',
        tip: 'Her değişiklikte prototipi baştan istemek yerine “yalnızca şu ekranı şöyle değiştir” diyerek iterasyon yap.',
      },
    ],
    pitfalls: [
      'Hangi soruyu cevaplayacağını belirlemeden çok sayıda güzel ama amaçsız ekran üretmek.',
      'Prototip kodunu canlıya gidecek kod gibi sunmak ya da içine gerçek müşteri verisi koymak.',
      'AI çıktısını tasarım sistemi ve erişilebilirlik kontrolünden geçirmeden paydaşa göstermek.',
    ],
    resources: [
      {
        title: 'Nielsen Norman Group',
        type: 'okuma',
        url: 'https://www.nngroup.com/',
        note: 'Prototipleme ve wireframe üzerine yöntem makaleleri.',
      },
      {
        title: 'Proje tasarım sistemi ve bileşen kütüphanesi',
        type: 'iç-kaynak',
        note: 'AI çıktısını eşleştireceğin bileşenler ve tasarım token’ları burada.',
      },
    ],
  },
  {
    id: 'ux-04-persona-yolculuk',
    track: 'ux',
    level: 2,
    title: 'AI ile persona ve yolculuk haritası',
    summary:
      'Gerçek araştırma verisine dayanan persona ve yolculuk haritalarını AI ile hızla taslak haline getirmeyi öğren; “sentetik kullanıcı” çıktılarının gerçek araştırmanın yerini neden tutmadığını kavra.',
    durationMin: 90,
    goals: ['productivity', 'responsible-ai'],
    tags: ['ux-research', 'responsible-ai'],
    outcomes: [
      'Araştırma bulgularından kanıta dayalı bir persona taslağı oluşturabilirsin.',
      'Bir yolculuk haritasını aşama, eylem, düşünce, duygu ve fırsat olarak yapılandırabilirsin.',
      '“Sentetik kullanıcı” çıktılarının sınırlarını ve nerede işe yarayabileceğini açıklayabilirsin.',
      'Persona ve haritadaki her iddiayı kaynağına bağlayarak varsayımları görünür kılabilirsin.',
    ],
    lesson: [
      {
        heading: 'Persona bir özettir, kurgu değil',
        body:
          'İyi bir persona, gerçek kullanıcılardan toplanan verinin anlamlı bir özetidir: hedefleri, davranışları, engelleri ve bağlamı. AI’dan sıfırdan persona istediğinde ise isim, yaş, hobi ve sevimli bir alıntıyla süslenmiş, inandırıcı ama kurgusal bir karakter alırsın. Bu tür personalar ekibe güven verir ama hiçbir gerçek veriye dayanmadığı için yanlış yöne götürebilir. Doğru kullanım, AI’a araştırma bulgularını verip bunları persona formatında özetlemesini istemektir.',
      },
      {
        heading: 'Kanıta bağlı persona',
        body:
          'Persona taslağında her özelliğin yanına hangi araştırma bulgusuna dayandığını yazdır: hangi görüşmelerde geçti, hangi analitik veriyle destekleniyor. Dayanağı olmayan özellikleri “varsayım” olarak işaretle ve bir sonraki araştırma turunda doğrulanacaklar listesine ekle. Demografik ayrıntılar yerine davranışlara, hedeflere ve bağlama odaklanmak hem daha kullanışlı hem de önyargıya daha az açık personalar üretir. Persona, yeni veri geldikçe güncellenen canlı bir doküman olmalıdır.',
      },
      {
        heading: 'Yolculuk haritasının iskeleti',
        body:
          'Yolculuk haritası, kullanıcının bir amaca ulaşırken geçtiği aşamaları ve her aşamadaki eylemlerini, düşüncelerini, duygularını, temas noktalarını ve sorunlarını gösterir. AI, araştırma notlarından bu iskeleti hızla doldurabilir ve aşamalar arası geçişlerdeki kopuklukları işaretleyebilir. Örneğin bir sigorta hasar sürecinde kullanıcının çağrı merkezi, mobil uygulama ve eksper ziyareti arasında gidip gelmesi haritada açıkça görülmelidir. Duygu eğrisi gibi öğeleri model tahminle doldurmamalı; bunlar kullanıcıların kendi ifadelerine dayanmalıdır.',
      },
      {
        heading: 'Sentetik kullanıcı: neyi yapar, neyi yapamaz?',
        body:
          'Bazı araçlar ve yaklaşımlar, AI’ı bir kullanıcı rolüne sokarak “sentetik kullanıcı” görüşmeleri yapmayı önerir. Bu yöntem görüşme sorularını prova etmek, araştırma planındaki boşlukları bulmak ya da ekibin varsayımlarını yazıya dökmek için faydalı olabilir. Ancak model gerçek bir kullanıcının yaşadığı bağlamı, duyguyu ve beklenmedik davranışı bilmez; genellikle ortalama ve kalıplaşmış cevaplar üretir. Sentetik kullanıcı çıktısını asla araştırma bulgusu olarak raporlama ve gerçek kullanıcılarla görüşmenin yerine koyma.',
      },
      {
        heading: 'Paydaşlara dürüst sunum',
        body:
          'Persona ve yolculuk haritalarını sunarken neyin gerçek veriden, neyin varsayımdan geldiğini görsel olarak ayırt et; örneğin varsayımları farklı bir renkle göster. Bu dürüstlük, araştırma bütçesi isterken de güçlü bir argümandır: “Bu üç kritik varsayımı doğrulamak için beş görüşmeye ihtiyacımız var.” AI ile hazırlanan görsellerde gerçek kişilerin fotoğraflarını kullanma ve katılımcıları tanınabilir kılacak ayrıntıları çıkar. Persona ekibin kullanıcıyı hatırlaması içindir, kullanıcıyı uydurması için değil.',
      },
    ],
    exercise: {
      title: 'Kanıta bağlı persona ve yolculuk haritası',
      steps: [
        'Elindeki araştırma bulgularını (görüşme temaları, anket sonuçları, destek talepleri) anonim haliyle bir araya getir.',
        'AI’dan her özelliğin kaynağını gösteren bir persona taslağı iste ve dayanaksız özellikleri varsayım olarak işaretle.',
        'Aynı bulgulardan aşama, eylem, düşünce, duygu, temas noktası ve fırsat satırlarından oluşan bir yolculuk haritası ürettir.',
        'Karşılaştırma için AI’a hiç bulgu vermeden bir persona yazdır ve iki versiyon arasındaki farkları not et.',
        'Varsayım listesinden en kritik üçünü seç ve bunları doğrulamak için kısa bir araştırma planı yaz.',
      ],
      outcome: 'Kaynakları işaretli bir persona, bir yolculuk haritası taslağı ve varsayımları doğrulamak için bir araştırma planı.',
    },
    prompts: [
      {
        title: 'Kanıta dayalı persona',
        prompt:
          'Rol: UX araştırmacısısın.\nGörev: Aşağıdaki anonim araştırma bulgularından bir persona taslağı oluştur. Başlıklar: Hedefler, Davranışlar, Engeller ve sorunlar, Bağlam (cihaz, ortam, zaman baskısı), Temel ihtiyaçlar.\nKurallar: Her maddenin yanına dayandığı bulguyu veya katılımcı kodunu yaz. Bulgularda dayanağı olmayan hiçbir özellik ekleme; gerekli görürsen “Varsayım” başlığı altında ayrıca listele. İsim, yaş, hobi gibi kurgusal ayrıntılar ekleme.\n\nBulgular:\n[bulgular]',
        tip: 'Kurgusal ayrıntı yasağı, personanın gerçek veriden kopmasını engeller.',
      },
      {
        title: 'Yolculuk haritası iskeleti',
        prompt:
          'Aşağıdaki araştırma bulgularına göre [amaç] için bir yolculuk haritası hazırla. Sütunlar aşamalar olsun; satırlar: Eylemler, Düşünceler (alıntıyla), Duygular (yalnızca katılımcı ifadelerine dayanarak), Temas noktaları, Sorunlar, Fırsatlar. Bulgularla desteklenmeyen hücrelere “veri yok” yaz.\n\nBulgular:\n[bulgular]',
      },
    ],
    pitfalls: [
      'AI’ın sıfırdan yazdığı kurgusal personayı araştırma çıktısı gibi kullanmak.',
      'Sentetik kullanıcı görüşmelerini gerçek kullanıcı araştırmasının yerine koymak ya da bulgu olarak raporlamak.',
      'Varsayımları gerçek veriden ayırt etmeden paydaşlara sunmak.',
    ],
    resources: [
      {
        title: 'Nielsen Norman Group',
        type: 'okuma',
        url: 'https://www.nngroup.com/',
        note: 'Persona ve yolculuk haritası yöntemleri üzerine makaleler.',
      },
      {
        title: 'Proje araştırma deposu',
        type: 'iç-kaynak',
        note: 'Yeni bir persona yazmadan önce projedeki önceki araştırma bulgularını kontrol et.',
      },
    ],
  },
  {
    id: 'ux-05-ai-deneyim-tasarimi',
    track: 'ux',
    level: 3,
    title: 'AI ürünleri için deneyim tasarımı',
    summary:
      'LLM tabanlı özellikler için güven veren, belirsizliği dürüstçe gösteren, hatayı ve geri almayı kolaylaştıran ve kontrolü kullanıcıda bırakan deneyimler tasarlamayı öğren.',
    durationMin: 150,
    goals: ['build-ai-features', 'responsible-ai'],
    tags: ['ai-ux', 'accessibility', 'responsible-ai'],
    outcomes: [
      'AI özelliklerinde güveni etkileyen tasarım kararlarını tanımlayabilirsin.',
      'Belirsizliği, kaynakları ve AI ile üretilmiş içeriği arayüzde dürüstçe gösterebilirsin.',
      'Hata, düzeltme ve geri alma akışlarını AI özelliğinin asıl parçası olarak tasarlayabilirsin.',
      'AI arayüzlerini streaming metin ve dinamik içerik açısından erişilebilirlik gözüyle değerlendirebilirsin.',
    ],
    lesson: [
      {
        heading: 'Doğru güven, fazla güven değil',
        body:
          'AI ürün tasarımında hedef, kullanıcının sisteme körü körüne güvenmesi değil, ne zaman güvenip ne zaman kontrol etmesi gerektiğini bilmesidir. Fazla güven yanlış bir önerinin sorgulanmadan kabul edilmesine, az güven ise faydalı bir özelliğin hiç kullanılmamasına yol açar. Güven; sistemin ne yapabildiğini ve ne yapamadığını baştan anlatmakla, tutarlı davranışla ve hatayı açıkça kabul etmekle kurulur. Onboarding’de “bu asistan şunları yapabilir, şunları yapamaz” demek basit ama etkili bir başlangıçtır.',
      },
      {
        heading: 'Belirsizliği ve kaynağı göster',
        body:
          'Model her cevabı aynı özgüvenle verir; bu yüzden belirsizliği arayüzün göstermesi gerekir. Cevabın dayandığı kaynakları tıklanabilir şekilde göstermek kullanıcının doğrulamasını kolaylaştırır ve RAG tabanlı sistemlerde en güçlü güven araçlarından biridir. Sistem yeterli bilgiye sahip olmadığında uydurmak yerine bunu söylemeli ve kullanıcıyı bir insana ya da başka bir kaynağa yönlendirmelidir. Sayısal güven skorları çoğu kullanıcı için anlamsız kalabilir; “kaynakta doğrudan geçiyor” ile “yorumlanmış cevap” gibi anlaşılır ayrımlar genellikle daha işe yarar.',
      },
      {
        heading: 'Hata ve geri alma birinci sınıf akıştır',
        body:
          'AI özellikleri zaman zaman yanılacaktır; bu yüzden hata durumu bir istisna değil, ana akışın parçası olarak tasarlanmalıdır. Kullanıcı bir cevabı kolayca düzeltebilmeli, yeniden üretebilmeli, beğenmediğini işaretleyebilmeli ve AI’ın yaptığı bir değişikliği tek adımda geri alabilmelidir. AI’ın kullanıcı adına eylem yaptığı durumlarda (e-posta gönderme, form doldurma, kayıt güncelleme) eylemden önce bir önizleme ve açık bir onay adımı olmalıdır. Geri bildirim butonları dekor değildir; ürün ekibinin kaliteyi izlemesini sağlayan bir veri kaynağıdır.',
      },
      {
        heading: 'Kontrol kullanıcıda',
        body:
          'Kullanıcı, AI’ın ne zaman devreye gireceğine, ne kadar müdahale edeceğine ve hangi verilerinin kullanılacağına karar verebilmelidir. Öneriyi otomatik uygulamak yerine önermek ve AI’ı kapatma ya da daha az müdahaleci bir moda geçme seçeneği sunmak kontrol hissini güçlendirir. AI ile üretilmiş içeriği açıkça etiketlemek hem kullanıcıya karşı dürüstlüğün hem de birçok sektördeki düzenleyici beklentilere uyumun parçasıdır. Bankacılık ve sigorta gibi alanlarda AI önerisinin nihai karar olmadığını arayüzde açıkça belirtmek gerekir.',
      },
      {
        heading: 'AI arayüzlerinde erişilebilirlik',
        body:
          'Kelime kelime akan streaming cevaplar ekran okuyucu kullanıcıları için kafa karıştırıcı olabilir; cevabın tamamlandığını bildirmek ve canlı bölge (live region) duyurularını ölçülü kullanmak gerekir. Sohbet arayüzlerinde odak yönetimi, klavyeyle gezinme ve uzun cevaplardaki başlık yapısı sıkça gözden kaçar. AI’ın ürettiği görsellerin alternatif metni olmalı ve bu metin kontrol edilmeden yayına alınmamalıdır. WCAG ilkeleri AI özellikleri için de geçerlidir; yeni bir arayüz türü olması erişilebilirlik yükümlülüğünü ortadan kaldırmaz.',
      },
    ],
    exercise: {
      title: 'Bir AI özelliğinin deneyim denetimi',
      steps: [
        'Kendi projenden ya da kullandığın bir üründen bir AI özelliği seç ve temel kullanıcı akışını çiz.',
        'Akışı güven, belirsizlik, hata ve geri alma, kontrol ve erişilebilirlik başlıklarında değerlendir ve eksikleri listele.',
        'AI’dan bu özelliğin yanlış cevap, eksik bilgi ve kapsam dışı soru durumları için arayüz önerileri iste.',
        'En kritik iki eksik için bir tasarım çözümü çiz; örneğin kaynak gösterimi ve eylem öncesi önizleme.',
        'Tasarımını ekran okuyucu ve klavyeyle gezinme senaryolarına göre gözden geçir.',
      ],
      outcome: 'Bir AI özelliği için eksikleri belirlenmiş bir deneyim denetimi ve iki kritik soruna yönelik tasarım önerisi.',
    },
    prompts: [
      {
        title: 'AI özelliği deneyim denetimi',
        prompt:
          'Rol: AI ürünleri konusunda deneyimli bir UX tasarımcısısın.\nBağlam: [ürün] içinde [AI özelliği] var. Kullanıcılar: [kullanıcılar]. Özelliğin yaptığı iş: [açıklama]. Mevcut akış: [akış özeti].\nGörev: Bu deneyimi şu başlıklarda değerlendir: 1) Yetenek ve sınırların anlatılması, 2) Belirsizlik ve kaynak gösterimi, 3) Hata, düzeltme ve geri alma, 4) Kullanıcı kontrolü ve onay, 5) AI içeriğinin etiketlenmesi, 6) Erişilebilirlik (streaming, odak, ekran okuyucu).\nFormat: Her başlık için mevcut durum, risk ve somut bir tasarım önerisi.\nKurallar: Üründe olmayan özellikleri varsayma; bilmediğin yerde soru sor.',
      },
      {
        title: 'Hata durumları için arayüz önerileri',
        prompt:
          'Aşağıdaki AI özelliği için üç durumun arayüz ve metin önerilerini yaz: 1) Model yanlış ya da eksik cevap verdi ve kullanıcı bunu fark etti, 2) Sistem soruyu cevaplamak için yeterli bilgiye sahip değil, 3) Kullanıcı kapsam dışı bir şey istedi. Her durum için ekranda ne görüneceğini, metni ve kullanıcının yapabileceği eylemleri (düzelt, yeniden üret, insana yönlendir, geri al) tanımla.\n\nÖzellik:\n[özellik açıklaması]',
        tip: 'Metin önerilerini mikro metin ilkeleriyle kontrol et: suçlamayan, açık ve bir sonraki adımı gösteren.',
      },
    ],
    pitfalls: [
      'AI’ın sınırlarını gizleyip her şeyi yapabiliyormuş gibi sunmak ve fazla güven oluşturmak.',
      'Kullanıcı adına eylem yapan bir özellikte önizleme ve onay adımını atlamak.',
      'Streaming cevapları ve dinamik içeriği erişilebilirlik testinden geçirmemek.',
    ],
    resources: [
      { title: 'People + AI Guidebook (Google PAIR)', type: 'okuma', url: 'https://pair.withgoogle.com/guidebook/' },
      {
        title: 'WCAG standartları ve yönergeleri (W3C WAI)',
        type: 'okuma',
        url: 'https://www.w3.org/WAI/standards-guidelines/wcag/',
      },
    ],
  },
  {
    id: 'ux-06-ai-ozellik-testi',
    track: 'ux',
    level: 3,
    title: 'AI özelliklerini kullanıcıyla test etmek',
    summary:
      'AI özelliklerini klasik kullanılabilirlik testinin ötesinde değerlendirmeyi öğren: değişken çıktılarla test planlamak, güveni ölçmek ve kullanıcı bulgularını eval setine dönüştürmek.',
    durationMin: 150,
    goals: ['quality', 'build-ai-features'],
    tags: ['ai-ux', 'ux-research', 'evals'],
    outcomes: [
      'AI özelliklerinin kullanılabilirlik testini zorlaştıran farkları açıklayabilirsin.',
      'Görev başarısını, güveni ve hata farkındalığını birlikte ölçen bir test planı hazırlayabilirsin.',
      'Kullanıcı bulgularını tasarım, prompt, bilgi kaynağı ve model kaynaklı olarak sınıflandırabilirsin.',
      'Test oturumlarından çıkan sorunlu örnekleri ekibin eval setine aktarabilirsin.',
    ],
    lesson: [
      {
        heading: 'Her oturumda farklı bir sistem',
        body:
          'Klasik kullanılabilirlik testinde her katılımcı aynı arayüzü ve aynı davranışı görür. AI özelliklerinde ise model aynı soruya farklı cevaplar verebilir, bu yüzden iki katılımcının yaşadığı deneyim birbirinden farklı olabilir. Bu durum sonuçları karşılaştırmayı zorlaştırır, ama gerçek kullanımın da böyle olduğunu hatırlatır. Her oturumda modelin ne cevap verdiğini kaydetmek, bulguları yorumlayabilmek için zorunludur.',
      },
      {
        heading: 'Test planı: senaryo, soru ve kayıt',
        body:
          'Senaryoları, modelin güçlü olduğu ve zorlandığı durumları kapsayacak şekilde seç: net bir soru, belirsiz bir soru, kapsam dışı bir istek ve modelin yanılabileceği bir durum. Kontrollü karşılaştırma gerekiyorsa bazı görevlerde önceden hazırlanmış sabit cevaplar kullanan Wizard of Oz yaklaşımına başvurabilirsin. Oturum boyunca katılımcının yazdıklarını, sistemin cevaplarını ve katılımcının tepkilerini birlikte kaydet. Katılımcıların gerçek kişisel bilgilerini yazmaması için senaryolarda kullanacakları sentetik bilgileri önceden hazırla.',
      },
      {
        heading: 'Güveni ve hata farkındalığını ölç',
        body:
          'Görev başarısı ve süre yine önemlidir, ama AI özelliklerinde iki boyut daha kritik hale gelir: güven ve hata farkındalığı. Katılımcı yanlış bir cevabı fark etti mi, fark ettiyse nasıl? Kaynaklara baktı mı, yoksa cevabı doğrudan kabul mü etti? Görev sonrası kısa sorularla güven düzeyini ve nedenini sor; ancak davranışı gözlemlemek, beyandan daha güvenilir bilgi verir. Yanlış bir cevaba yüksek güven gösterilen durumlar, en öncelikli tasarım sorunlarıdır.',
      },
      {
        heading: 'Bulguyu doğru ekibe yönlendir',
        body:
          'AI özelliği testinde çıkan sorunların kaynağı farklı olabilir: arayüz tasarımı (kaynaklar görünmüyor), prompt veya sistem talimatı (ton yanlış, cevap gereksiz uzun), bilgi kaynağı (doküman eski) ya da modelin kendisi (görevde yetersiz). Her bulguyu bu kategorilerden birine ata ve ilgili ekibe yönlendir. Aksi halde model sorunları tasarımla, tasarım sorunları ise prompt ile çözülmeye çalışılır. AI bu sınıflandırmanın ilk taslağını yapabilir, ama son kararı ekip birlikte vermelidir.',
      },
      {
        heading: 'Kullanıcı testinden eval setine',
        body:
          'Test oturumlarında modelin zorlandığı gerçek sorular, ekibin eval setine eklenebilecek en değerli örneklerdir. Her sorunlu örneği anonimleştirip soru, sistemin cevabı, beklenen davranış ve sorun türüyle birlikte kaydet. Böylece bir sonraki model veya prompt değişikliğinde aynı sorunun tekrar edip etmediği sistematik olarak kontrol edilebilir. UX araştırması ile teknik değerlendirme arasındaki bu köprü, AI ürünlerinde tasarımcının en değerli katkılarından biridir.',
      },
    ],
    exercise: {
      title: 'Bir AI özelliği için mini test turu',
      steps: [
        'Test edilecek AI özelliğini seç ve net, belirsiz, kapsam dışı ve yanıltıcı olmak üzere dört senaryo yaz.',
        'Görev başarısını, güveni ve hata farkındalığını ölçen görev sonrası soruları hazırla; katılımcılar için sentetik bilgiler oluştur.',
        'En az üç katılımcıyla, gerekirse ekip dışından meslektaşlarla, oturum yap; yazılanları, cevapları ve tepkileri kaydet.',
        'Bulguları AI yardımıyla tasarım, prompt, bilgi kaynağı ve model kategorilerine ayır ve ekiple kesinleştir.',
        'Modelin zorlandığı örnekleri anonimleştirip eval seti formatında ekibe teslim et.',
      ],
      outcome: 'Kategorilere ayrılmış bir test bulguları raporu ve ekibin eval setine eklenecek gerçek örnekler.',
    },
    prompts: [
      {
        title: 'AI özelliği test planı',
        prompt:
          'Rol: AI ürünlerini test eden deneyimli bir UX araştırmacısısın.\nBağlam: [ürün] içindeki [AI özelliği] test edilecek. Hedef kullanıcılar: [kullanıcılar]. Oturum süresi: [dakika].\nGörev: Bir kullanılabilirlik test planı hazırla. İçerik: araştırma soruları, dört senaryo (net, belirsiz, kapsam dışı, modelin yanılabileceği), her senaryo için görev metni, gözlem noktaları (kaynaklara bakma, yanlışı fark etme, yeniden sorma), görev sonrası güven soruları, kayıt formatı.\nKurallar: Katılımcıların gerçek kişisel bilgi girmesini gerektirmeyecek sentetik bilgiler öner.',
      },
      {
        title: 'Bulguları sınıflandırma ve eval örneği',
        prompt:
          'Aşağıdaki test bulgularını kaynağına göre sınıflandır: arayüz tasarımı, prompt/sistem talimatı, bilgi kaynağı, model yetersizliği, belirsiz. Her bulgu için gerekçeni tek cümleyle yaz. Ardından model veya bilgi kaynağı kaynaklı bulguları şu formatta eval örneğine dönüştür: soru, sistemin verdiği cevap, beklenen davranış, sorun türü. Kişisel bilgi içeren ayrıntıları çıkar.\n\nBulgular:\n[bulgular]',
        tip: 'Belirsiz kategorisine düşen bulguları ekip toplantısında birlikte değerlendir; yanlış sınıflandırma işi yanlış ekibe gönderir.',
      },
    ],
    pitfalls: [
      'Her oturumda modelin ne cevap verdiğini kaydetmemek ve bulguları yorumlayamamak.',
      'Yalnızca katılımcının beyan ettiği güvene bakıp yanlış cevabı fark edip etmediğini gözlemlememek.',
      'Tüm sorunları tasarımla çözmeye çalışmak; model ve bilgi kaynağı sorunlarını ilgili ekibe iletmemek.',
    ],
    resources: [
      {
        title: 'Nielsen Norman Group',
        type: 'okuma',
        url: 'https://www.nngroup.com/',
        note: 'Kullanılabilirlik testi yöntemleri üzerine makaleler.',
      },
      { title: 'People + AI Guidebook (Google PAIR)', type: 'okuma', url: 'https://pair.withgoogle.com/guidebook/' },
    ],
  },
];
