import type { Module } from '../types';

// İş Analisti rotası: gereksinim, süreç ve AI fırsat keşfi.

export const ANALYST_MODULES: Module[] = [
  {
    id: 'analyst-01-gereksinim-cikarma',
    track: 'analyst',
    level: 1,
    title: 'Toplantıdan ve dokümandan gereksinim çıkarmak',
    summary:
      'Müşteri toplantısı transkriptini ya da dağınık bir dokümanı AI ile karar, açık soru, gereksinim ve aksiyon olarak ayrıştırmayı öğren; çıktıyı kaynağa bağlayarak doğrula.',
    durationMin: 75,
    goals: ['productivity'],
    tags: ['meetings', 'requirements'],
    outcomes: [
      'Bir toplantı transkriptinden kararları, açık soruları, gereksinimleri ve aksiyonları ayrı listeler halinde çıkarabilirsin.',
      'Her maddeyi transkriptteki ilgili cümleye bağlatarak AI çıktısını hızlıca doğrulayabilirsin.',
      'Fonksiyonel ve fonksiyonel olmayan gereksinimleri ayırıp ilk gereksinim taslağını oluşturabilirsin.',
      'Hangi kayıt ve dokümanı hangi araca verebileceğine dair şirket kuralını uygulayabilirsin.',
    ],
    lesson: [
      {
        heading: 'Ham malzeme her zaman dağınıktır',
        body:
          'Müşteri toplantılarında kararlar, istekler ve fikirler çoğu zaman aynı cümlenin içinde karışık gelir. Biri “raporu PDF olarak da alalım” dediğinde bunun bir karar mı, bir istek mi yoksa yüksek sesle düşünme mi olduğu belli değildir. AI’ın buradaki değeri, bir saatlik konuşmayı dakikalar içinde kategorilere ayırıp sana bir başlangıç noktası vermesidir. Ama son ayrımı yine sen yaparsın; çünkü toplantıdaki tonu, ima edilenleri ve müşterinin önceliklerini model bilmez.',
      },
      {
        heading: 'Dört kova: karar, açık soru, gereksinim, aksiyon',
        body:
          'Transkripti işlerken modelden çıktıyı dört kovaya ayırmasını iste. Karar, toplantıda üzerinde uzlaşılan ve artık tartışılmayan şeydir; açık soru ise cevabı bilinmeyen ya da sonraya bırakılan konudur ve analistin en değerli listesidir. Gereksinim, sistemin yapması ya da sağlaması gereken bir davranış veya kısıttır; aksiyon ise kimin neyi ne zamana kadar yapacağıdır. Bu ayrım netleşince toplantı notu bir özet olmaktan çıkar ve doğrudan analiz dokümanına girdi olur.',
      },
      {
        heading: 'Kaynağa bağla, uydurmayı yakala',
        body:
          'Model, toplantıda söylenmemiş ama mantıklı görünen gereksinimler ekleyebilir. Bunu yakalamanın en pratik yolu, her madde için transkriptten kısa bir alıntı ya da zaman damgası istemektir. Kaynağı gösterilemeyen maddeyi ya sil ya da “varsayım” olarak işaretle. Böylece doğrulama, tüm transkripti baştan okumak yerine birkaç dakikalık bir kontrol listesine dönüşür.',
      },
      {
        heading: 'Fonksiyonel olan ve olmayan',
        body:
          'Müşteriler genellikle sistemin ne yapacağını anlatır, ne kadar hızlı, güvenli ya da erişilebilir olması gerektiğini ise nadiren söyler. Modelden gereksinimleri fonksiyonel ve fonksiyonel olmayan (performans, güvenlik, yetki, erişilebilirlik, mevzuat) olarak ayırmasını iste. Fonksiyonel olmayan tarafta boş kalan başlıklar, bir sonraki toplantıda sorman gereken sorulardır. Bankacılık ve sigorta projelerinde mevzuat ve denetim izi gereksinimleri çoğu zaman tam da bu sorularla ortaya çıkar.',
      },
      {
        heading: 'Kayıt ve doküman kimin verisi?',
        body:
          'Toplantı kaydı ve transkript; müşteri adlarını, iç süreçleri ve bazen kişisel verileri içerir. Kaydı almadan önce katılımcıların onayını al ve transkripti yalnızca şirketin onayladığı AI araçlarına ver. Onaylı araç yoksa önce isimleri, kurum adını ve tutarları maskele; dört kovalı ayrım anonim metinle de rahatça yapılır. Çıktıyı müşteriye göndermeden önce mutlaka kendin oku, çünkü AI’ın özeti senin imzanla gider.',
      },
    ],
    exercise: {
      title: 'Bir toplantıyı dört kovaya ayır',
      steps: [
        'Yakın zamanda katıldığın bir toplantının notunu ya da transkriptini seç; gerekiyorsa isimleri ve kurum adını maskele.',
        'Aşağıdaki prompt ile kararları, açık soruları, gereksinimleri ve aksiyonları kaynak alıntılarıyla birlikte çıkart.',
        'Transkriptte bulamadığın ya da kaynağı gösterilmeyen her maddeyi işaretle ve listeden çıkar.',
        'Gereksinimleri fonksiyonel ve fonksiyonel olmayan diye ayırt; boş kalan başlıklardan müşteriye sorulacak bir soru listesi hazırla.',
        'Kendi el notlarınla karşılaştır: AI neyi yakaladı, neyi kaçırdı, neyi uydurdu?',
      ],
      outcome:
        'Kaynağa bağlanmış bir gereksinim taslağı, bir sonraki toplantı için açık soru listesi ve AI’ın bu iş için güçlü ve zayıf yönlerine dair kendi gözlemin.',
    },
    prompts: [
      {
        title: 'Transkriptten dört kova',
        prompt:
          'Rol: Deneyimli bir iş analistisin.\nBağlam: Aşağıda [müşteri sektörü] alanındaki [proje adı] için yapılan bir toplantının transkripti var. Kişi ve kurum adları maskelendi.\nGörev: İçeriği dört başlıkta ayrıştır: Kararlar, Açık sorular, Gereksinimler, Aksiyonlar.\nKurallar: Her maddenin yanına transkriptten kısa bir alıntı ekle. Transkriptte açıkça geçmeyen hiçbir şeyi ekleme; tahmin ettiklerini ayrı bir “Varsayımlar” başlığında topla. Aksiyonlarda sorumlu veya tarih yoksa “belirtilmedi” yaz.\nFormat: Her başlık için bir tablo.\n\nTranskript:\n[transkript]',
        tip: 'Alıntı istemek doğrulamayı hızlandırır ve modelin uydurduğu maddeleri fark etmeni kolaylaştırır.',
      },
      {
        title: 'Fonksiyonel olmayan boşlukları bul',
        prompt:
          'Aşağıdaki gereksinim listesini incele. Fonksiyonel olmayan gereksinimler açısından (performans, güvenlik, yetkilendirme, erişilebilirlik, denetim izi, mevzuat, veri saklama) hangi başlıklarda hiç bilgi olmadığını belirt. Her boşluk için müşteriye sorulabilecek, teknik olmayan dille yazılmış bir soru öner.\n\nGereksinimler:\n[gereksinim listesi]',
      },
    ],
    pitfalls: [
      'Model çıktısını kaynağa bakmadan analiz dokümanına kopyalamak; söylenmemiş gereksinimler kapsama böyle girer.',
      'Toplantı kaydını katılımcılara haber vermeden almak ya da onaysız bir araca yüklemek.',
      'Açık soruları özetin içinde kaybetmek; asıl değer çoğu zaman cevaplanmamış sorulardadır.',
    ],
    resources: [
      { title: 'IIBA – International Institute of Business Analysis', type: 'okuma', url: 'https://www.iiba.org/' },
      {
        title: 'Onaylı AI araçları ve veri sınıflandırma kuralları',
        type: 'iç-kaynak',
        note: 'Bilgi güvenliği politikasında; hangi verinin hangi araca girebileceğini anlatır.',
      },
    ],
  },
  {
    id: 'analyst-02-user-story',
    track: 'analyst',
    level: 1,
    title: 'User story ve kabul kriterini AI ile yazmak',
    summary:
      'Ham gereksinimleri INVEST’e uygun user story’lere ve Gherkin formatında test edilebilir kabul kriterlerine dönüştürmeyi; AI’ın atladığı negatif ve sınır senaryolarını yakalamayı öğren.',
    durationMin: 90,
    goals: ['productivity', 'quality'],
    tags: ['requirements', 'prompt'],
    outcomes: [
      'Bir gereksinimi “rol, istek, fayda” kalıbında net bir user story’e dönüştürebilirsin.',
      'Gherkin (Given/When/Then) formatında test edilebilir kabul kriterleri yazdırıp düzeltebilirsin.',
      'AI’dan mutlu yolun yanında hata, sınır ve yetki senaryolarını da üretmesini isteyebilirsin.',
      'Üretilen story’leri INVEST ölçütleriyle eleştirip çok büyük olanları bölebilirsin.',
    ],
    lesson: [
      {
        heading: 'İyi user story bir konuşma vaadidir',
        body:
          'User story, “Bir [rol] olarak, [fayda] için [istek] istiyorum” kalıbıyla yazılan kısa bir ihtiyaç tanımıdır. Amacı her detayı yazmak değil, ekip ile müşteri arasında doğru konuşmayı başlatmaktır. AI bu kalıbı saniyeler içinde doldurur, ama rolü ve faydayı yanlış tahmin etmeye çok yatkındır. Bu yüzden kullanıcı tiplerini ve iş hedefini modele sen ver; yoksa her story “kullanıcı olarak” diye başlayan jenerik metinlere dönüşür.',
      },
      {
        heading: 'Gherkin: kabul kriterinin ortak dili',
        body:
          'Gherkin, kabul kriterini Given (ön koşul), When (eylem) ve Then (beklenen sonuç) adımlarıyla yazmanı sağlar. Bu format hem müşterinin okuyabileceği kadar sade hem de test ekibinin doğrudan senaryoya çevirebileceği kadar yapılandırılmıştır. Modelden kabul kriterlerini Gherkin ile yazmasını istediğinde belirsiz ifadeler daha kolay görünür hale gelir. Her Then adımında gözlemlenebilir bir sonuç olmalıdır; “sistem doğru çalışır” bir kabul kriteri değildir.',
      },
      {
        heading: 'Mutlu yol yetmez',
        body:
          'AI kendiliğinden genellikle her şeyin yolunda gittiği senaryoyu yazar. Oysa asıl hatalar geçersiz girişte, yetkisiz kullanıcıda, zaman aşımında, tekrar eden işlemde ve sınır değerlerde çıkar. Prompt’unda açıkça “her story için en az bir negatif, bir sınır ve bir yetki senaryosu yaz” de. Örneğin bir para transferi story’sinde günlük limitin tam sınırı, limitin aşılması ve yetkisi olmayan bir kullanıcının denemesi ayrı senaryolar olmalıdır.',
      },
      {
        heading: 'INVEST ile eleştir, gerekirse böl',
        body:
          'INVEST, iyi bir story’nin bağımsız (Independent), pazarlığa açık (Negotiable), değerli (Valuable), tahmin edilebilir (Estimable), küçük (Small) ve test edilebilir (Testable) olmasını ifade eder. Modelden ürettiği story’leri bu ölçütlere göre değerlendirmesini ve zayıf olanları gerekçesiyle göstermesini isteyebilirsin. Çok büyük çıkan story’leri iş akışı adımına, kullanıcı tipine ya da veri çeşidine göre bölmesini iste. Son kararı ise ekip ve ürün sahibiyle refinement toplantısında ver.',
      },
      {
        heading: 'Backlog’a girmeden önce son kontrol',
        body:
          'Jira ya da Azure DevOps’a aktarmadan önce her story’yi bir kez yüksek sesle oku: Müşteri bunu okusa kendi isteğini tanır mı? Kabul kriterlerinde geçen her sayının ve iş kuralının kaynağı belli mi? Model, “3 hatalı denemede hesap kilitlenir” gibi mantıklı görünen ama kimsenin söylemediği kurallar ekleyebilir. Böyle kuralları açık soru olarak işaretle ve müşteriden teyit almadan backlog’a koyma.',
      },
    ],
    exercise: {
      title: 'Bir gereksinimden test edilebilir story setine',
      steps: [
        'Gerçek bir projeden, hassas bilgileri maskeleyerek, 3–5 cümlelik bir gereksinim paragrafı seç.',
        'Kullanıcı tiplerini ve iş hedefini belirterek AI’dan user story’ler ürettir.',
        'Her story için Gherkin kabul kriterleri iste; en az bir negatif, bir sınır ve bir yetki senaryosu olsun.',
        'Story’leri INVEST ile değerlendirt ve en zayıf ikisini bölmesini ya da yeniden yazmasını iste.',
        'Kaynağı belirsiz her iş kuralını işaretle ve müşteriye soracağın soruları ayrı bir listede topla.',
      ],
      outcome:
        'Refinement’a götürülebilecek, kabul kriterleri test edilebilir bir story seti ve müşteriden teyit edilmesi gereken iş kuralları listesi.',
    },
    prompts: [
      {
        title: 'Gereksinimden story ve Gherkin',
        prompt:
          'Rol: Kıdemli bir iş analistisin.\nBağlam: [ürün / modül] için çalışıyoruz. Kullanıcı tipleri: [kullanıcı tipleri]. İş hedefi: [hedef].\nGörev: Aşağıdaki gereksinimi user story’lere böl. Her story için “Bir ... olarak, ... için ... istiyorum” kalıbını kullan ve Gherkin formatında (Given/When/Then) kabul kriterleri yaz.\nKurallar: Her story’de en az bir mutlu yol, bir negatif, bir sınır değer ve bir yetki senaryosu olsun. Gereksinimde geçmeyen bir iş kuralı kullanman gerekirse onu “[TEYİT]” etiketiyle işaretle.\n\nGereksinim:\n[gereksinim metni]',
        tip: '[TEYİT] etiketi, modelin kendi eklediği kuralları tek bakışta bulmanı sağlar.',
      },
      {
        title: 'INVEST eleştirisi',
        prompt:
          'Aşağıdaki user story’leri INVEST ölçütlerine göre değerlendir. Her biri için zayıf olduğu ölçütü ve nedenini tek cümleyle yaz. “Small” ölçütünü karşılamayanları iş akışı adımına göre en fazla 3 parçaya böl ve yeni story’leri aynı formatta yaz.\n\n[story listesi]',
      },
    ],
    pitfalls: [
      'Rol ve iş hedefi vermeden story istemek; sonuç herkese uyan ama kimsenin işine yaramayan metinler olur.',
      'Modelin eklediği iş kurallarını (limit, süre, deneme sayısı) müşteri söylemiş gibi backlog’a taşımak.',
      '“Sistem hızlı olmalı” gibi ölçülemeyen ifadeleri kabul kriteri olarak bırakmak.',
    ],
    resources: [
      { title: 'Gherkin referansı (Cucumber dokümantasyonu)', type: 'okuma', url: 'https://cucumber.io/docs/gherkin/reference/' },
      {
        title: 'Proje story ve Definition of Ready şablonu',
        type: 'iç-kaynak',
        note: 'Projenin Confluence alanındaki analiz şablonlarında; yoksa ekip liderinden iste.',
      },
    ],
  },
  {
    id: 'analyst-03-surec-modelleme',
    track: 'analyst',
    level: 2,
    title: 'AI ile süreç modelleme: as-is, to-be ve darboğazlar',
    summary:
      'Süreç anlatımlarından AI ile adım tablosu ve BPMN taslağı çıkarmayı, as-is ile to-be’yi karşılaştırmayı ve darboğazları kanıtla tartışmaya açmayı öğren.',
    durationMin: 120,
    goals: ['productivity', 'lead-ai-projects'],
    tags: ['process', 'requirements'],
    outcomes: [
      'Serbest bir süreç anlatımını aktör, adım, karar noktası ve istisna olarak yapılandırabilirsin.',
      'AI’dan BPMN mantığına uygun bir taslak ya da metin tabanlı diyagram kodu alabilirsin.',
      'As-is süreçte bekleme, tekrar ve el değiştirme noktalarını darboğaz adayı olarak işaretleyebilirsin.',
      'To-be alternatiflerini varsayımları ve riskleriyle birlikte müşteriye sunulabilir hale getirebilirsin.',
    ],
    lesson: [
      {
        heading: 'Önce metin, sonra diyagram',
        body:
          'Süreç modellemeye doğrudan çizimle başlamak, yanlış anlaşılmaları resme dökmek demektir. Önce süreci yapılandırılmış bir metne çevir: her adımın aktörü, girdisi, çıktısı, kullandığı sistem ve karar noktaları. AI bu dönüşümde çok güçlüdür; saha ekibinin anlattığı dağınık bir hikayeyi numaralı bir adım tablosuna çevirebilir. Tablo üzerinde müşteriyle uzlaşmak, diyagram üzerinde uzlaşmaktan çok daha hızlıdır.',
      },
      {
        heading: 'BPMN taslağı: başlangıç noktası, bitmiş model değil',
        body:
          'BPMN, süreçleri havuz (pool), kulvar (lane), görev, olay ve geçit (gateway) gibi standart öğelerle modelleyen bir notasyondur. Modelden adım tablosunu kulvarlara dağıtmasını ve karar noktalarını geçit olarak belirtmesini isteyebilirsin. Mermaid gibi metin tabanlı diyagram dillerinde kod istemek de hızlı bir görselleştirme sağlar. Ancak AI’ın ürettiği diyagram notasyon kurallarını çiğneyebilir; kurumsal BPMN aracına aktarmadan önce kontrol etmen gerekir.',
      },
      {
        heading: 'As-is: darboğaz nerede saklanıyor?',
        body:
          'Darboğazlar genellikle adımların kendisinde değil, adımlar arasındaki beklemede, el değiştirmede ve tekrar işte saklanır. Modelden as-is süreci şu gözle taramasını iste: işin başka ekibe geçtiği yerler, aynı verinin iki kez girildiği adımlar ve süresi belirsiz onay beklemeleri. AI bu taramayı sistematik yapar, ama gerçek süreleri ve hacimleri bilmez. Bu rakamları süreç sahiplerinden ya da sistem kayıtlarından sen toplamalısın.',
      },
      {
        heading: 'To-be: tek öneri değil, seçenekler',
        body:
          'To-be tasarımında modelden tek bir ideal süreç yerine iki üç alternatif istemek daha verimlidir; örneğin yalnızca kural sadeleştirme, kısmi otomasyon ve uçtan uca dijitalleşme. Her alternatif için hangi adımların kalktığını, hangi rollerin değiştiğini ve hangi varsayıma dayandığını yazdır. Bu yapı, müşteriyle “hangisi bize uygun?” konuşmasını kolaylaştırır. Kamu ve bankacılık süreçlerinde mevzuattan gelen onay adımlarını AI fark etmeden kaldırabilir; bunları özellikle kontrol et.',
      },
      {
        heading: 'Doğrulama: süreci yaşayanlara göster',
        body:
          'AI’ın ürettiği model ne kadar düzgün görünürse görünsün, süreci her gün yaşayan kişilerle gözden geçirilmeden doğru sayılmaz. Taslağı bir walkthrough toplantısında adım adım anlat ve her adımda “burada gerçekte ne oluyor?” diye sor. Toplantıda çıkan istisnaları modele geri verip taslağı güncelletmek iterasyonu hızlandırır. Süreç dokümanlarında müşterinin iç bilgileri bulunduğunu unutma ve yalnızca onaylı araçlarla çalış.',
      },
    ],
    exercise: {
      title: 'Bir süreç anlatımından as-is ve to-be taslağına',
      steps: [
        'Bildiğin bir iş sürecini (ör. izin onayı, hasar dosyası açma, satın alma talebi) yarım sayfalık serbest metinle anlat.',
        'AI’dan süreci aktör, adım, girdi, çıktı, sistem ve karar noktası sütunlarıyla bir tabloya çevirmesini iste.',
        'Tablodan bir Mermaid flowchart kodu ürettir ve bir görüntüleyicide açıp mantık hatalarını düzelt.',
        'Darboğaz taraması prompt’unu çalıştır; çıkan adayları kendi bilginle doğrula ve gerçek olmayanları ele.',
        'İki farklı to-be alternatifi iste ve her birinin varsayımlarını ve kaldırdığı adımları karşılaştır.',
      ],
      outcome:
        'Yapılandırılmış bir as-is adım tablosu, görsel bir süreç taslağı, doğrulanmış darboğaz listesi ve iki alternatifli to-be karşılaştırması.',
    },
    prompts: [
      {
        title: 'Süreç anlatımından adım tablosu ve diyagram',
        prompt:
          'Rol: BPMN bilen bir süreç analistisin.\nGörev 1: Aşağıdaki süreç anlatımını şu sütunlarla bir tabloya çevir: No, Aktör (kulvar), Adım, Girdi, Çıktı, Kullanılan sistem, Karar noktası mı?\nGörev 2: Tabloyu Mermaid flowchart koduna çevir. Aktörleri subgraph olarak, karar noktalarını eşkenar dörtgen düğüm olarak göster.\nKurallar: Anlatımda olmayan adım ekleme. Belirsiz kalan yerleri tablodan sonra “Netleştirilecekler” başlığında listele.\n\nSüreç anlatımı:\n[süreç metni]',
      },
      {
        title: 'Darboğaz taraması',
        prompt:
          'Aşağıdaki as-is süreç tablosunu darboğaz açısından incele. Şunları ayrı ayrı işaretle: ekipler arası el değiştirme, aynı verinin birden fazla girilmesi, onay beklemesi, manuel kontrol, geri dönüş veya tekrar iş döngüsü. Her madde için neden darboğaz adayı olduğunu ve doğrulamak için süreç sahibine hangi soruyu sormam gerektiğini yaz. Süre veya hacim tahmini yapma.\n\n[süreç tablosu]',
        tip: '“Süre tahmini yapma” demek, modelin uydurma rakam üretmesini engeller; gerçek süreleri sahadan topla.',
      },
    ],
    pitfalls: [
      'AI’ın ürettiği diyagramı süreç sahipleriyle doğrulamadan müşteri sunumuna koymak.',
      'Mevzuat ya da denetim gereği olan onay adımlarını “verimsiz” diye to-be’den çıkarmak.',
      'Modelin tahmin ettiği süre ve hacimleri gerçek ölçüm gibi kullanmak.',
    ],
    resources: [
      { title: 'BPMN resmi sitesi (OMG)', type: 'okuma', url: 'https://www.bpmn.org/' },
      {
        title: 'Kurumsal süreç modelleme aracı ve notasyon kılavuzu',
        type: 'iç-kaynak',
        note: 'Projede hangi BPMN aracı ve notasyon kurallarının kullanıldığını ekipten öğren.',
      },
    ],
  },
  {
    id: 'analyst-04-dokuman-inceleme',
    track: 'analyst',
    level: 2,
    title: 'Analiz dokümanını AI ile gözden geçirmek',
    summary:
      'Analiz dokümanını teslimden önce AI’a bir eleştirmen gibi okutmayı; tutarsızlıkları, eksik senaryoları ve belirsiz ifadeleri bulup bilinçli olarak düzeltmeyi öğren.',
    durationMin: 90,
    goals: ['quality', 'productivity'],
    tags: ['requirements', 'docs'],
    outcomes: [
      'AI’a dokümanı belirli bir rol ve kontrol listesiyle eleştirtebilirsin.',
      'Bölümler arası tutarsızlıkları (terim, sayı, iş kuralı) sistematik olarak tespit ettirebilirsin.',
      '“Uygun şekilde”, “gerektiğinde” gibi belirsiz ifadeleri ölçülebilir ifadelerle değiştirebilirsin.',
      'Bulguları önem derecesine göre sınıflandırıp hangisini düzelteceğine kendin karar verebilirsin.',
    ],
    lesson: [
      {
        heading: 'Kendi metnini okuyamazsın, model okuyabilir',
        body:
          'Bir dokümanı yazan kişi, eksik kalan cümleleri zihninde otomatik olarak tamamlar; bu yüzden kendi metnindeki boşlukları görmek zordur. AI ise bağlamı bilmediği için dokümanı yalnızca yazılanla okur ve bu burada bir avantajdır. Ondan bir geliştirici, bir test uzmanı ya da müşteri tarafındaki bir onaylayıcı gibi okumasını istediğinde farklı türde sorular gelir. Bu, meslektaş incelemesinin yerini tutmaz ama onu çok daha verimli kılar.',
      },
      {
        heading: 'Üç sık hata türü',
        body:
          'Gözden geçirmede en çok üç tür sorun çıkar. Tutarsızlık, aynı kavramın farklı bölümlerde farklı adla ya da farklı değerle geçmesidir; örneğin bir yerde “müşteri”, başka yerde “abone” denmesi ya da iki farklı limit değeri. Eksik senaryo, hata, iptal, zaman aşımı veya yetki gibi durumların hiç tanımlanmamasıdır. Belirsiz ifade ise “hızlı”, “kullanıcı dostu”, “gerekli durumlarda” gibi farklı kişilerin farklı yorumlayacağı kelimelerdir.',
      },
      {
        heading: 'Kontrol listesiyle iste, genel yorumla yetinme',
        body:
          '“Bu dokümanı incele” dediğinde genellikle yüzeysel ve övgü ağırlıklı bir yorum alırsın. Bunun yerine modelden belirli bir kontrol listesini sırayla uygulamasını ve her bulguda bölüm numarası ile alıntı vermesini iste. Bulguları “kritik, önemli, öneri” gibi bir önem derecesiyle sınıflandırması, önce neye bakacağını netleştirir. Uzun dokümanlarda bölüm bölüm ilerlemek, tüm metni tek seferde vermekten daha tutarlı sonuç verir.',
      },
      {
        heading: 'Her bulgu doğru değildir',
        body:
          'Model, aslında başka bir bölümde tanımlanmış bir senaryoyu “eksik” diye işaretleyebilir ya da bilinçli verilmiş bir proje kararını hata sanabilir. Bu yüzden her bulguyu kabul etmeden önce ilgili bölüme bakarak doğrula. Bulguların bir kısmını reddetmek normaldir ve sürecin parçasıdır. Önemli olan, AI’ın senin gözden kaçırdığın gerçek sorunları yakalamasıdır; neyin düzeltileceğine ise sen karar verirsin.',
      },
      {
        heading: 'Gizlilik ve değişiklik disiplini',
        body:
          'Analiz dokümanları müşterinin iş kurallarını, sistem mimarisini ve bazen fiyat bilgilerini içerir. Dokümanı yalnızca şirketin onayladığı araçlara yükle; gerekiyorsa müşteri adını ve hassas rakamları maskele. AI’ın önerdiği düzeltmeleri dokümana doğrudan yapıştırmak yerine değişiklik takibiyle uygula. Böylece ekip arkadaşların ve müşteri neyin neden değiştiğini görebilir.',
      },
    ],
    exercise: {
      title: 'Bir analiz dokümanına AI incelemesi',
      steps: [
        'Üzerinde çalıştığın ya da tamamlanmış bir analiz dokümanından 2–3 bölüm seç ve hassas bilgileri maskele.',
        'Kontrol listeli inceleme prompt’u ile tutarsızlık, eksik senaryo ve belirsiz ifade taraması yaptır.',
        'Her bulguyu ilgili bölümde doğrula ve kabul, red ya da tartışılacak olarak işaretle.',
        'Kabul ettiğin belirsiz ifadeler için modelden ölçülebilir alternatifler iste ve en uygununu kendin seç.',
        'Aynı bölümleri test uzmanı bakışıyla tekrar incelet ve yeni çıkan bulguları not et.',
      ],
      outcome: 'Önem derecesine göre sınıflanmış, doğrulanmış bir bulgu listesi ve düzeltilmiş doküman bölümleri.',
    },
    prompts: [
      {
        title: 'Kontrol listeli doküman incelemesi',
        prompt:
          'Rol: Analiz dokümanlarını teslim öncesi inceleyen titiz bir kalite uzmanısın.\nGörev: Aşağıdaki doküman bölümlerini şu kontrol listesine göre sırayla incele:\n1) Tutarsızlık: aynı kavram için farklı terim, çelişen sayı veya iş kuralı.\n2) Eksik senaryo: hata, iptal, zaman aşımı, yetkisiz erişim, boş veri durumları.\n3) Belirsiz ifade: ölçülemeyen veya farklı yorumlanabilecek kelimeler.\nFormat: Tablo; sütunlar: Bölüm, Alıntı, Sorun türü, Açıklama, Önem (kritik/önemli/öneri), Önerilen soru veya düzeltme.\nKurallar: Dokümanda başka bir yerde cevaplanmış bir konuyu eksik diye işaretleme. Emin olmadığın bulguları “emin değilim” notuyla ver.\n\n[doküman bölümleri]',
        tip: 'Önce kritik bulgulara odaklan; öneri seviyesindekileri zamanın kalırsa ele al.',
      },
      {
        title: 'Belirsiz ifadeyi ölçülebilir yap',
        prompt:
          'Aşağıdaki cümlelerdeki belirsiz ifadeleri bul. Her biri için ölçülebilir ya da test edilebilir iki alternatif yaz ve hangi bilginin müşteriden teyit edilmesi gerektiğini belirt. Rakam uydurma; gerekiyorsa [X saniye] gibi yer tutucu kullan.\n\n[cümleler]',
      },
    ],
    pitfalls: [
      '“Bu dokümanı incele” gibi genel bir istekle yetinip yüzeysel övgüyü inceleme sanmak.',
      'Modelin her bulgusunu doğrulamadan kabul edip dokümanı gereksiz yere şişirmek.',
      'Müşteri dokümanını maskelemeden ya da onaysız bir araçla incelemek.',
    ],
    resources: [
      {
        title: 'Analiz dokümanı inceleme kontrol listesi',
        type: 'iç-kaynak',
        note: 'Analist topluluğunun ortak kontrol listesi; projene göre uyarlayarak kullan.',
      },
    ],
  },
  {
    id: 'analyst-05-ai-use-case',
    track: 'analyst',
    level: 3,
    title: 'AI kullanım senaryosu keşfi ve fizibilite',
    summary:
      'Müşterinin süreçlerinde hangi işlerin AI’a gerçekten uygun olduğunu ayırt etmeyi; fırsatları değer, risk, veri hazırlığı ve fizibilite açısından önceliklendirmeyi öğren.',
    durationMin: 150,
    goals: ['lead-ai-projects', 'responsible-ai'],
    tags: ['use-case', 'ai-projects', 'responsible-ai'],
    outcomes: [
      'Bir işin AI’a uygun olup olmadığını görev tipi, hata toleransı ve veri durumu üzerinden değerlendirebilirsin.',
      'Kullanım senaryolarını değer ve uygulanabilirlik eksenlerinde önceliklendiren bir matris kurabilirsin.',
      'Her senaryonun veri, regülasyon ve itibar risklerini keşif aşamasında görünür kılabilirsin.',
      'Müşteriye sunulabilir, ölçülebilir başarı kriterli tek sayfalık bir senaryo kartı hazırlayabilirsin.',
    ],
    lesson: [
      {
        heading: '“Nereye AI koyalım?” yanlış sorudur',
        body:
          'Müşteri atölyelerinde sık duyulan “nereye AI koyabiliriz?” sorusu çözümden probleme giden bir yaklaşımdır ve çoğu zaman gösterişli ama değeri düşük fikirler üretir. Daha verimli olan, hangi işlerin yavaş, pahalı, tekrarlı ya da hataya açık olduğunu sormaktır. Önce ağrı noktalarını bul, sonra bunların hangisinin AI ile çözülebileceğini değerlendir. Bazen doğru cevap AI değil; bir kural motoru, bir form iyileştirmesi ya da süreç sadeleştirmesidir ve bunu söylemek de danışmanlığın parçasıdır.',
      },
      {
        heading: 'Hangi iş AI’a uygun?',
        body:
          'Üretken AI genellikle metin özetleme, sınıflandırma, bilgi çıkarma, taslak üretme ve doğal dilde arama gibi işlerde iyi sonuç verir. Kesin hesaplama, sıfır hata toleransı ve gerekçesi hukuken açıklanması gereken kararlar ise çok daha fazla dikkat ister. Faydalı bir test şudur: Model yanlış cevap verdiğinde bunu kim, ne kadar sürede fark eder ve bedeli nedir? Hatanın kolay yakalandığı ve son onayı bir insanın verdiği işler, ilk projeler için en güvenli adaylardır.',
      },
      {
        heading: 'Değer ve uygulanabilirlik matrisi',
        body:
          'Senaryoları iki eksende puanla: iş değeri (zaman kazancı, hata azalması, müşteri deneyimi, gelir etkisi) ve uygulanabilirlik (veri erişimi ve kalitesi, entegrasyon zorluğu, regülasyon, ekip yetkinliği). Yüksek değer ve yüksek uygulanabilirlik kutusundakiler PoC adayıdır; yüksek değerli ama uygulanabilirliği düşük olanlar ise önce veri veya altyapı hazırlığı ister. AI bu puanlamanın ilk taslağını yapabilir, ama her puanın gerekçesini yazdır ve müşteri paydaşlarıyla birlikte düzelt. Puanlar kesin ölçüm değil, tartışmayı yapılandıran bir araçtır.',
      },
      {
        heading: 'Riskleri erkenden masaya koy',
        body:
          'Her senaryo için üç risk sorusu sor: Hangi veriyi kullanıyor ve bu veri kişisel veya gizli mi? Yanlış çıktının müşteriye, son kullanıcıya ya da şirkete etkisi ne olur? Hangi regülasyon veya iç politika devreye giriyor? Bankacılık, sigorta ve kamu müşterilerinde KVKK, sektörel düzenlemeler ve verinin yurt dışına çıkışına dair kurallar çoğu zaman fizibiliteyi belirleyen asıl faktördür. Bu soruları PoC’dan sonra değil keşif aşamasında sormak, projenin ileride durmasını önler.',
      },
      {
        heading: 'Senaryo kartı: tek sayfada karar',
        body:
          'Her öncelikli senaryoyu tek sayfalık bir kartla özetle: problem, mevcut durum, önerilen AI yaklaşımı, kullanılacak veri, başarı kriteri, insan onayı noktası, riskler ve açık sorular. Başarı kriteri ölçülebilir olmalıdır; “verimlilik artışı” yerine “dosya başına ön inceleme süresinin bugünkü ölçüme göre kısalması” gibi bir ifade kullan ve bugünkü durumu ölçmeyi plana ekle. AI kartın taslağını hızla doldurur, ama mevcut durum ölçümlerini ve paydaş görüşlerini sen getirmelisin. Bu kart, müşteri yönetimiyle devam ya da dur kararını konuşmak için ideal bir araçtır.',
      },
    ],
    exercise: {
      title: 'Bir müşteri süreci için mini keşif atölyesi',
      steps: [
        'Tanıdığın bir müşteri alanı seç (ör. sigorta hasar süreci, banka müşteri hizmetleri, kamu başvuru işlemleri) ve 5–8 ağrı noktası listele.',
        'AI’dan her ağrı noktası için olası bir AI yaklaşımı ve AI dışı bir alternatif önermesini iste.',
        'Değer ve uygulanabilirlik puanlamasını gerekçeleriyle yaptır; puanları kendi bilginle düzelt.',
        'En yüksek öncelikli iki senaryo için veri, hata etkisi ve regülasyon risklerini çıkar.',
        'Birini seçip tek sayfalık senaryo kartını hazırla ve bir meslektaşına “bunu müşteriye sunar mıydın?” diye sor.',
      ],
      outcome:
        'Önceliklendirilmiş bir senaryo listesi ve müşteriyle devam ya da dur kararını konuşmaya hazır bir senaryo kartı.',
    },
    prompts: [
      {
        title: 'Ağrı noktasından AI senaryosuna',
        prompt:
          'Rol: Kurumsal müşterilere AI danışmanlığı yapan deneyimli bir iş analistisin.\nBağlam: [sektör] alanında [süreç adı] süreci inceleniyor. Ağrı noktaları aşağıda.\nGörev: Her ağrı noktası için şunları yaz: olası AI yaklaşımı (özetleme, sınıflandırma, bilgi çıkarma vb.), AI dışı bir alternatif, gereken veri, model yanıldığında etkisi, önerilen insan onay noktası.\nArdından her senaryoyu 1–5 arası iş değeri ve uygulanabilirlik ile puanla ve her puanın gerekçesini tek cümleyle yaz.\nKurallar: İstatistik veya oran uydurma. Bilmediğin bir şey varsa “müşteriden öğrenilmeli” yaz.\n\nAğrı noktaları:\n[liste]',
        tip: 'AI dışı alternatif istemek, modelin her soruna AI önerme eğilimini dengeler.',
      },
      {
        title: 'Senaryo kartı taslağı',
        prompt:
          'Aşağıdaki senaryo için tek sayfalık bir kart taslağı hazırla. Başlıklar: Problem, Mevcut durum (ölçüm yoksa “ölçülecek” yaz), Önerilen yaklaşım, Kullanılacak veri ve hassasiyeti, Ölçülebilir başarı kriteri, İnsan onayı noktası, Riskler (veri, hata etkisi, regülasyon), Açık sorular, Önerilen sonraki adım.\n\nSenaryo:\n[senaryo açıklaması]',
      },
    ],
    pitfalls: [
      'Teknolojiden başlayıp problem aramak ve AI’ın gerekmediği yerde AI önermek.',
      'Veri erişimi ve regülasyon sorularını PoC sonrasına bırakmak.',
      'Modelin ürettiği değer puanlarını ya da tasarruf tahminlerini müşteriye ölçüm gibi sunmak.',
    ],
    resources: [
      { title: 'People + AI Guidebook (Google PAIR)', type: 'okuma', url: 'https://pair.withgoogle.com/guidebook/' },
      {
        title: 'AI kullanım senaryosu kartı şablonu',
        type: 'iç-kaynak',
        note: 'AI Community kanalında paylaşılan şablonu kendi müşterine uyarlayarak kullan.',
      },
    ],
  },
  {
    id: 'analyst-06-ai-gereksinim',
    track: 'analyst',
    level: 3,
    title: 'AI çözümleri için gereksinim yazmak',
    summary:
      'Olasılıksal çıktı üreten sistemler için gereksinim yazmayı öğren: davranış sınırları, ölçülebilir kabul kriterleri, eval seti ve insan onayı noktaları.',
    durationMin: 150,
    goals: ['build-ai-features', 'quality', 'responsible-ai'],
    tags: ['requirements', 'evals', 'responsible-ai'],
    outcomes: [
      'Klasik ve AI tabanlı gereksinimler arasındaki farkı, deterministik ve olasılıksal davranış üzerinden açıklayabilirsin.',
      'AI özellikleri için örnek bazlı ve oran bazlı kabul kriterleri yazabilirsin.',
      'İş birimiyle birlikte temsili bir eval seti tasarlayıp bakımını planlayabilirsin.',
      'İnsan onayını, geri bildirimi ve sistemin yapmaması gereken davranışları gereksinim olarak tanımlayabilirsin.',
    ],
    lesson: [
      {
        heading: 'Aynı girdi, farklı çıktı',
        body:
          'Klasik yazılımda aynı girdi her zaman aynı çıktıyı verir ve kabul kriteri “şu girdide şu sonuç” diye yazılır. LLM tabanlı bir özellikte ise aynı soru farklı zamanlarda farklı kelimelerle cevaplanabilir ve bazen yanlış olabilir. Bu yüzden “sistem doğru cevap verir” gibi bir gereksinim test edilemez. Gereksinimi, kabul edilebilir davranışın sınırlarını ve hangi başarı düzeyinin yeterli sayılacağını tanımlayacak şekilde yazman gerekir.',
      },
      {
        heading: 'Davranışı tanımla: ne yapar, ne yapmaz',
        body:
          'AI gereksinimlerinde yapmaması gerekenler en az yapması gerekenler kadar önemlidir. Örneğin bir sigorta asistanı poliçe kapsamı hakkında yalnızca verilen dokümanlara dayanarak cevap verir, dokümanda olmayan konuda “bilmiyorum” deyip müşteri temsilcisine yönlendirir ve hiçbir durumda tazminat onayı vermez. Ton, dil, cevap uzunluğu, kaynak gösterme ve hassas konularda reddetme davranışı da birer gereksinimdir. Bu maddeler hem geliştirme ekibine hem de test ekibine net bir hedef verir.',
      },
      {
        heading: 'Kabul kriteri: örnekler ve oranlar',
        body:
          'AI özelliklerinde iki tür kabul kriteri birlikte kullanılır. Örnek bazlı kriter, kritik durumlarda beklenen davranışı tek tek tanımlar; “kişisel veri isteyen her soruyu reddeder” gibi istisnasız kurallar bu türdendir. Oran bazlı kriter ise temsili bir test setinde ulaşılması gereken başarıyı ifade eder; örneğin “eval setindeki cevapların iş birimiyle belirlenen oranından fazlası uzman değerlendirmesinden geçer”. Hedef oranı ne sen ne de model tahminle belirlemeli; iş birimiyle mevcut süreçteki hata düzeyi ve riskin bedeli üzerinden birlikte karar vermelisiniz.',
      },
      {
        heading: 'Eval seti: gereksinimin çalışan hali',
        body:
          'Eval seti, sistemin karşılaşacağı gerçek durumları temsil eden soru ve beklenen davranış çiftlerinden oluşur. İçinde sık sorulan sorular, zor ve belirsiz sorular, kapsam dışı sorular ve kötü niyetli denemeler bulunmalıdır. Beklenen cevapları iş biriminin uzmanları belirler ve onaylar; analistin rolü bu süreci yapılandırmak ve kapsamı takip etmektir. AI eval seti için soru çeşitlemesi üretmekte çok faydalıdır, ama gerçek kullanıcı verisinden gelen örnekler anonimleştirilmeden sete girmemelidir.',
      },
      {
        heading: 'İnsan onayı ve geri bildirim döngüsü',
        body:
          'Yüksek etkili kararlarda AI öneri sunar, karar insanda kalır; bu ilke gereksinimlerde açıkça yazılmalıdır. Hangi adımda kimin onay vereceğini, onaylayanın AI çıktısını hangi bilgilerle birlikte göreceğini ve reddettiğinde ne olacağını tanımla. Kullanıcıların yanlış cevapları işaretleyebileceği bir geri bildirim mekanizması ve bu işaretlerin eval setine nasıl döneceği de gereksinimin parçasıdır. Kişisel veri işleme, kayıt saklama ve denetim izi gereksinimlerini ise veri koruma sorumlusuyla birlikte netleştir.',
      },
    ],
    exercise: {
      title: 'Bir AI özelliği için gereksinim paketi',
      steps: [
        'Gerçekçi bir AI özelliği seç (ör. çağrı merkezi için cevap önerisi, sözleşmeden madde çıkarma, iç doküman asistanı).',
        'Özelliğin yapması ve kesinlikle yapmaması gereken davranışları ayrı listeler halinde yaz.',
        'Üç istisnasız örnek bazlı kabul kriteri ve bir oran bazlı kabul kriteri yaz; oranı yer tutucu bırakıp kimin belirleyeceğini not et.',
        'AI ile 20 soruluk bir eval seti taslağı oluştur: sık, zor, kapsam dışı ve kötü niyetli kategorilerinden örnekler olsun.',
        'İnsan onayı noktasını ve geri bildirim döngüsünü bir paragrafla tanımla; paketi bir geliştiriciye ve bir test uzmanına okut.',
      ],
      outcome:
        'Davranış sınırları, kabul kriterleri, eval seti taslağı ve insan onayı tanımı içeren, geliştirme ve test ekibinin üzerinde çalışabileceği bir gereksinim paketi.',
    },
    prompts: [
      {
        title: 'AI özelliği için davranış gereksinimleri',
        prompt:
          'Rol: LLM tabanlı ürünler için gereksinim yazan kıdemli bir iş analistisin.\nBağlam: [sektör] müşterisi için [özellik açıklaması] geliştiriyoruz. Kullanıcılar: [kullanıcılar]. Bilgi kaynakları: [kaynaklar].\nGörev: Şu başlıklarda gereksinim taslağı yaz: 1) Yapması gerekenler, 2) Kesinlikle yapmaması gerekenler, 3) Belirsiz veya kapsam dışı sorularda davranış, 4) Ton ve format, 5) İnsan onayı gereken durumlar, 6) Kayıt ve veri koruma gereksinimleri.\nKurallar: Her maddeyi test edilebilir yaz. Başarı oranı gibi sayısal hedefleri uydurma; [hedef: iş birimiyle belirlenecek] yer tutucusunu kullan.',
      },
      {
        title: 'Eval seti çeşitlemesi',
        prompt:
          'Aşağıdaki AI özelliği ve davranış gereksinimleri için bir eval seti taslağı hazırla. Dört kategoride beşer soru üret: sık sorulanlar, zor veya belirsiz olanlar, kapsam dışı olanlar, sistemi kuralları çiğnemeye zorlayan denemeler. Her soru için beklenen davranışı (cevap içeriği değil; cevaplar, reddeder, yönlendirir, kaynak gösterir gibi) tek cümleyle yaz. Gerçek kişi adı veya kişisel veri kullanma.\n\nÖzellik ve gereksinimler:\n[metin]',
        tip: 'Beklenen cevapların içeriğini iş birimi uzmanlarına onaylat; model yalnızca soru çeşitlemesinde yardımcıdır.',
      },
    ],
    pitfalls: [
      '“Sistem doğru cevap verir” gibi test edilemeyen gereksinimler yazmak.',
      'Başarı oranı hedefini iş birimiyle konuşmadan, modelin ya da ekibin tahminiyle belirlemek.',
      'Eval setini proje başında bir kez hazırlayıp gerçek kullanımdan gelen yeni örneklerle güncellememek.',
    ],
    resources: [
      { title: 'People + AI Guidebook (Google PAIR)', type: 'okuma', url: 'https://pair.withgoogle.com/guidebook/' },
      {
        title: 'Veri koruma ve AI kullanım politikası',
        type: 'iç-kaynak',
        note: 'Kişisel veri işleme ve kayıt saklama gereksinimlerini yazmadan önce güncel politikayı kontrol et.',
      },
    ],
  },
];
