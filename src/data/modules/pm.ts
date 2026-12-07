import type { Module } from '../types';

// Proje Yöneticisi / Scrum Master rotası: iletişim, planlama ve AI projelerini yönetmek.

export const PM_MODULES: Module[] = [
  {
    id: 'pm-01-durum-raporu',
    track: 'pm',
    level: 1,
    title: 'AI ile durum raporu ve paydaş iletişimi',
    summary:
      'Dağınık sprint verisini ve notları AI ile farklı paydaşlara uygun durum raporlarına ve e-postalara dönüştürmeyi; tonu, netliği ve doğruluğu korumayı öğren.',
    durationMin: 60,
    goals: ['productivity'],
    tags: ['meetings', 'project-mgmt'],
    outcomes: [
      'Sprint ve proje verisinden yapılandırılmış bir haftalık durum raporu taslağı üretebilirsin.',
      'Aynı bilgiyi yönetici, müşteri ve ekip için farklı ayrıntı düzeyinde yazdırabilirsin.',
      'Kötü haber içeren e-postaları net, sakin ve çözüm odaklı bir tonla taslak haline getirebilirsin.',
      'AI taslağındaki rakamları ve tarihleri kaynağa göre kontrol etmeyi alışkanlık haline getirebilirsin.',
    ],
    lesson: [
      {
        heading: 'Rapor yazmak değil, rapor düşünmek',
        body:
          'Durum raporunun zor kısmı yazmak değil, neyin önemli olduğuna karar vermektir. AI bu kararı senin yerine veremez, ama kararı verdikten sonra metni dakikalar içinde düzenli hale getirebilir. Bu yüzden önce kendine üç soru sor: Bu hafta ne ilerledi, ne risk altında, paydaştan ne istiyorum? Bu üç cevabı ham notlarınla birlikte modele verdiğinde rapor kendiliğinden toparlanır.',
      },
      {
        heading: 'Yapı: durum, karar talebi, ilerleme, risk',
        body:
          'Okunabilir bir durum raporu genellikle aynı iskeleti izler: tek cümlelik gerekçesiyle genel durum (yeşil, sarı veya kırmızı), paydaştan beklenen karar ya da destek, tamamlananlar, sıradakiler ve riskler. Bu iskeleti bir kez şablona çevirip her hafta Jira’dan aldığın özetle ve kendi notlarınla doldurman yeterlidir. Modelden her riskin yanına etkisini ve önerilen aksiyonu da yazmasını iste. Karar talebinin raporun sonunda değil başında olması okuyucunun zamanını korur.',
      },
      {
        heading: 'Bir bilgi, üç okuyucu',
        body:
          'Aynı sprint durumu müşterinin üst yönetimi için üç cümlelik bir özet, müşteri tarafındaki proje sorumlusu için ayrıntılı bir tablo, ekip için ise yapılacaklar listesi olarak yazılmalıdır. AI’ın en pratik kullanımlarından biri bu dönüşümdür: doğru içeriği bir kez yaz, sonra hedef kitleye göre yeniden yazdır. Prompt’unda okuyucunun kim olduğunu, neyi önemsediğini ve ne kadar vakti olduğunu belirt. Yönetici versiyonunda teknik terimleri sadeleştirmesini açıkça iste.',
      },
      {
        heading: 'Kötü haberi iyi yazmak',
        body:
          'Gecikme, bütçe aşımı ya da kapsam değişikliği gibi konularda e-posta yazmak, bir PM’in en çok zaman harcadığı işlerdendir. AI, duygusal yükü azaltarak net ve profesyonel bir ilk taslak yazmakta çok yardımcıdır. İyi bir kötü haber e-postası durumu açıkça söyler, nedenini kısaca açıklar, etkisini belirtir ve çözüm seçenekleri sunar. Modelin aşırı özür dileyen ya da sorumluluğu bulanıklaştıran ifadelerini mutlaka düzelt; ilişkiyi yöneten sensin.',
      },
      {
        heading: 'Rakamlar senin sorumluluğunda',
        body:
          'AI, notlarındaki bir tarihi yanlış aktarabilir, iki sayıyı karıştırabilir ya da hiç olmayan bir ilerleme cümlesi ekleyebilir. Göndermeden önce her rakamı, tarihi ve isim geçen her cümleyi kaynağıyla karşılaştır. Müşteri adı, sözleşme bedeli ve ekip üyelerinin performans bilgisi gibi hassas içerikleri yalnızca şirketin onayladığı araçlarla işle. Paydaşın gözünde rapor senindir, AI’ın değil.',
      },
    ],
    exercise: {
      title: 'Haftalık raporu üç okuyucuya yaz',
      steps: [
        'Geçen haftanın sprint özetini ve kendi notlarını, hassas bilgileri maskeleyerek bir araya getir.',
        'Durum, karar talebi, ilerleme ve risk iskeletiyle bir rapor taslağı ürettir.',
        'Aynı içeriği müşteri yöneticisi için üç cümleye, ekip için yapılacaklar listesine dönüştürt.',
        'Gerçek ya da hayali bir gecikme için kötü haber e-postası taslağı iste ve tonunu kendin düzelt.',
        'Tüm taslaklardaki rakam ve tarihleri kaynağa göre kontrol et ve bulduğun hataları not al.',
      ],
      outcome: 'Her hafta yeniden kullanabileceğin bir rapor şablonu ve üç farklı okuyucu için yazılmış örnek çıktılar.',
    },
    prompts: [
      {
        title: 'Haftalık durum raporu',
        prompt:
          'Rol: Deneyimli bir proje yöneticisisin.\nBağlam: [proje adı] projesinin [hafta] haftası. Okuyucu: [müşteri proje sorumlusu / üst yönetim].\nGörev: Aşağıdaki notlardan bir durum raporu yaz.\nFormat: 1) Genel durum (yeşil/sarı/kırmızı + tek cümle gerekçe), 2) Paydaştan beklenen karar veya destek, 3) Tamamlananlar, 4) Sıradakiler, 5) Riskler (etki + önerilen aksiyon). En fazla 250 kelime.\nKurallar: Notlarda olmayan hiçbir ilerleme veya rakam ekleme. Belirsiz bir nokta varsa sonda “Kontrol et” başlığıyla listele.\n\nNotlar:\n[notlar]',
        tip: '“Kontrol et” listesi, gözden kaçabilecek belirsizlikleri göndermeden önce önüne getirir.',
      },
      {
        title: 'Kötü haber e-postası',
        prompt:
          'Müşteriye [konu: ör. teslim tarihinin iki hafta kayması] hakkında bir e-posta taslağı yaz. Durumu ilk paragrafta açıkça söyle, nedenini iki cümleyle açıkla, etkisini belirt ve iki çözüm seçeneği sun. Ton: profesyonel, sakin, savunmacı değil. Aşırı özür ifadesi kullanma. En fazla 180 kelime.\n\nArka plan:\n[arka plan bilgisi]',
      },
    ],
    pitfalls: [
      'AI taslağını rakam ve tarih kontrolü yapmadan müşteriye göndermek.',
      'Her okuyucuya aynı uzunlukta ve aynı ayrıntıda rapor göndermek.',
      'Ekip üyelerinin performans veya kişisel bilgilerini onaysız araçlara yazmak.',
    ],
    resources: [
      {
        title: 'Proje durum raporu şablonu',
        type: 'iç-kaynak',
        note: 'PMO’nun standart rapor şablonunu temel al; prompt’unu bu iskelete göre uyarla.',
      },
    ],
  },
  {
    id: 'pm-02-toplanti-verimliligi',
    track: 'pm',
    level: 1,
    title: 'AI ile toplantı verimliliği: ajanda, aksiyon ve retro',
    summary:
      'Toplantıları AI ile daha amaçlı hale getirmeyi öğren: hedefli ajanda hazırlamak, kararları ve aksiyonları takip etmek, retrospektifleri derinleştirmek.',
    durationMin: 60,
    goals: ['productivity'],
    tags: ['meetings', 'project-mgmt'],
    outcomes: [
      'Toplantının amacından yola çıkarak zaman kutulu, karar odaklı bir ajanda hazırlatabilirsin.',
      'Toplantı notlarından sahibi ve tarihi belli bir aksiyon listesi çıkarabilirsin.',
      'Retrospektif notlarını temalara ayırıp somut iyileştirme deneylerine dönüştürebilirsin.',
      'Toplantı kaydı ve transkript kullanırken onay ve gizlilik kurallarını uygulayabilirsin.',
    ],
    lesson: [
      {
        heading: 'Ajanda, toplantının hedefidir',
        body:
          'Verimsiz toplantıların çoğu, sonunda neyin elde edilmesi gerektiği belli olmadığı için uzar. AI’dan ajanda isterken önce toplantının amacını tek cümleyle yaz: bilgi paylaşımı mı, karar mı, problem çözme mi? Ardından katılımcıları, süreyi ve ön okuma gerektiren dokümanları belirt. Model sana her maddeye süre, sorumlu ve beklenen çıktı atanmış bir ajanda önerir; çoğu zaman en iyi düzenleme madde sayısını azaltmaktır.',
      },
      {
        heading: 'Karar ve aksiyon: toplantının kalıcı çıktısı',
        body:
          'Toplantı bittiğinde geriye kalması gereken iki şey vardır: alınan kararlar ve sahibi belli aksiyonlar. Toplantı notunu ya da transkripti AI’a verip bu ikisini ayrı tablolar halinde çıkartmak birkaç dakikalık bir iştir. Sahibi veya tarihi olmayan aksiyonları model “belirtilmedi” diye işaretlesin; bunlar senin takip etmen gereken boşluklardır. Listeyi toplantının hemen ardından katılımcılara göndermek, yanlış anlaşılmaları erken yakalar.',
      },
      {
        heading: 'Aksiyon takibini sürekli kıl',
        body:
          'Aksiyonlar bir sonraki toplantıda hatırlanmadığında aynı konular tekrar tekrar konuşulur. Önceki toplantının aksiyon listesini yeni notlarla birlikte modele verip hangilerinin kapandığını, hangilerinin açık kaldığını ve hangilerinden hiç bahsedilmediğini sordurabilirsin. Bu karşılaştırma, Jira’daki görevlerle toplantı kararları arasındaki kopukluğu da görünür kılar. Ancak bir aksiyonun kapandı sayılması için ilgili kişiden teyit al; model yalnızca konuşulanı yorumlar.',
      },
      {
        heading: 'Retroyu derinleştirmek',
        body:
          'Retrospektiflerde genellikle çok sayıda not toplanır ve tartışma birkaç belirgin konuya sıkışır. Notları isimsiz olarak modele verip temalara ayırmasını, tekrar eden konuları ve önceki retrolarla bağlantıları göstermesini isteyebilirsin. Daha değerli olan, her tema için küçük ve ölçülebilir bir iyileştirme deneyi önermesidir; örneğin bir sprint boyunca günlük toplantıyı 15 dakikayla sınırlayıp etkisini bir sonraki retroda konuşmak. Hangi deneyin seçileceğine ise model değil ekip karar verir.',
      },
      {
        heading: 'Kayıt, onay ve güven',
        body:
          'Toplantıyı kaydetmeden ve AI ile transkript çıkarmadan önce katılımcılara haber ver ve onaylarını al; müşteri toplantılarında bu daha da önemlidir. Retro gibi psikolojik güven gerektiren toplantılarda isimleri notlardan çıkar, çünkü amaç kişileri değil süreci iyileştirmektir. Transkriptleri yalnızca şirketin onayladığı araçlarda işle ve saklama süresiyle ilgili kurallara uy. Güven bir kez zedelenirse ekip retroda gerçek sorunları konuşmayı bırakır.',
      },
    ],
    exercise: {
      title: 'Bir toplantı döngüsünü AI ile iyileştir',
      steps: [
        'Önümüzdeki hafta yapacağın bir toplantı seç ve amacını tek cümleyle yaz.',
        'AI ile zaman kutulu, her maddesi beklenen bir çıktıya bağlı bir ajanda hazırlat ve gereksiz maddeleri çıkar.',
        'Toplantıdan sonra notlarından karar ve aksiyon tablolarını çıkart; eksik sahip ve tarihleri tamamla.',
        'Son retronun notlarını isimsiz olarak temalara ayırt ve her tema için bir iyileştirme deneyi önerisi al.',
        'Önerilen deneylerden birini ekiple tartışmak üzere bir sonraki retroya taşı.',
      ],
      outcome:
        'Yeniden kullanılabilir bir ajanda şablonu, takip edilebilir bir aksiyon listesi ve ekiple tartışılacak bir retro iyileştirme deneyi.',
    },
    prompts: [
      {
        title: 'Karar odaklı ajanda',
        prompt:
          'Rol: Toplantıları verimli yöneten bir scrum master’sın.\nBağlam: Toplantının amacı: [amaç]. Katılımcılar: [roller]. Süre: [dakika]. Ön bilgi: [kısa bağlam].\nGörev: Zaman kutulu bir ajanda hazırla. Her madde için süre, sorumlu rol ve beklenen çıktı (karar / bilgi / aksiyon) yaz.\nKurallar: Toplam süreyi aşma, son 5 dakikayı karar ve aksiyon özetine ayır. Amaçla ilgisi zayıf maddeleri “başka kanala taşınabilir” başlığıyla ayrıca listele.',
      },
      {
        title: 'Retro notlarından tema ve deney',
        prompt:
          'Aşağıda isimleri çıkarılmış retro notları var. Notları en fazla 5 temaya ayır ve her temanın kaç notta geçtiğini yaz. Her tema için bir sonraki sprintte denenebilecek küçük ve ölçülebilir bir iyileştirme deneyi öner: ne yapılacak, nasıl ölçülecek, ne zaman değerlendirilecek. Notlarda olmayan bir sorunu ekleme.\n\nNotlar:\n[retro notları]',
        tip: 'Önceki retronun deneylerini de ekleyip “bu sefer ne değişti?” diye sormak, sürekli iyileştirmeyi görünür kılar.',
      },
    ],
    pitfalls: [
      'Katılımcılara haber vermeden toplantı kaydı almak ya da transkripti onaysız araçlara yüklemek.',
      'Modelin kapandı dediği aksiyonları sahibine teyit ettirmeden kapatmak.',
      'Retro notlarını isimleriyle AI’a vermek ve ekibin güvenini zedelemek.',
    ],
    resources: [
      { title: 'Scrum Guide', type: 'okuma', url: 'https://www.scrumguides.org/' },
      {
        title: 'Toplantı kaydı ve transkript kuralları',
        type: 'iç-kaynak',
        note: 'Şirketin toplantı kaydı ve AI not alma araçlarıyla ilgili politikasını kontrol et.',
      },
    ],
  },
  {
    id: 'pm-03-planlama-risk',
    track: 'pm',
    level: 2,
    title: 'AI destekli planlama, tahmin ve risk analizi',
    summary:
      'İş kırılımı, efor tahmini ve risk analizinde AI’ı ikinci bir göz olarak kullanmayı öğren; AI tahmininin karar değil, tartışmayı besleyen bir girdi olduğunu unutmadan.',
    durationMin: 120,
    goals: ['productivity', 'lead-ai-projects'],
    tags: ['project-mgmt', 'requirements'],
    outcomes: [
      'Bir epiği AI yardımıyla iş paketlerine ve bağımlılıklara ayırabilirsin.',
      'AI’dan gelen efor tahminlerini ekibin kendi tahmini ve geçmiş verisiyle karşılaştırabilirsin.',
      'Proje bağlamından olasılık, etki ve erken uyarı işaretleri içeren bir risk listesi oluşturabilirsin.',
      'AI çıktısının neden karar değil girdi olduğunu paydaşlara açıklayabilirsin.',
    ],
    lesson: [
      {
        heading: 'AI planlamada ne işe yarar?',
        body:
          'Planlamada AI’ın en büyük katkısı, unutulan işleri ve gözden kaçan bağımlılıkları hatırlatmaktır. Bir epiği verdiğinde model; test, dokümantasyon, ortam hazırlığı, veri taşıma, güvenlik onayı ve eğitim gibi sık atlanan kalemleri önerebilir. Bu öneriler, ekibin kendi kırılımını kontrol etmesi için iyi bir kontrol listesidir. Ancak model ekibin teknoloji yığınını, müşterinin onay süreçlerini ve ekibin gerçek hızını bilmez.',
      },
      {
        heading: 'Tahmin: AI girdi verir, ekip karar verir',
        body:
          'AI’dan efor tahmini istediğinde makul görünen ama hiçbir geçmiş veriye dayanmayan rakamlar alırsın. Bu rakamları doğrudan plana koymak, sorumluluğu belirsiz bir kaynağa devretmek demektir. Daha doğru kullanım, ekibin planning poker gibi bir yöntemle kendi tahminini yapmasından sonra AI’dan bağımsız bir tahmin ve gerekçe istemektir. İki tahmin arasında büyük fark varsa bu bir hata değil, konuşulması gereken bir belirsizlik sinyalidir.',
      },
      {
        heading: 'Geçmiş veriyi konuştur',
        body:
          'Ekibinin geçmiş sprint verisi, yani tamamlanan iş miktarı, taşan işler ve tahmin ile gerçekleşme farkları, AI ile analiz edilmeye çok uygundur. Jira’dan dışa aktardığın anonim bir tabloyu verip “hangi iş tiplerinde tahminlerimiz sistematik olarak sapıyor?” diye sorabilirsin. Bu tür bir analiz, gelecekteki tahminleri modelin genel bilgisinden çok daha iyi destekler. Model hesaplamada hata yapabileceği için önemli rakamları bir tablolama aracında kendin doğrula.',
      },
      {
        heading: 'Risk analizi: geniş düşün, dar karar ver',
        body:
          'AI, proje tanımından yola çıkarak teknik, organizasyonel, müşteri kaynaklı ve dış riskleri hızla listeleyebilir. Her risk için olasılık, etki, erken uyarı işareti ve azaltma aksiyonu istemek listeyi kullanılabilir hale getirir. Bu liste genellikle uzun ve jeneriktir; asıl iş, projeye gerçekten özgü olanları seçip ekip ve müşteriyle önceliklendirmektir. Risk kaydını bir kez hazırlayıp bırakma, her sprintte güncelleyerek canlı tut.',
      },
      {
        heading: 'Sorumluluk ve şeffaflık',
        body:
          'Plan ve tahminler müşteriye taahhüt olarak gider ve bu taahhüdün sahibi her zaman proje ekibi ile PM’dir. Bir planın hazırlanmasında AI’dan destek aldıysan bunu yöntemin parçası olarak söylemekte sakınca yoktur, ama “AI böyle dedi” cümlesi hiçbir zaman gerekçe değildir. Sözleşme bilgilerini, fiyatları ve kişi bazlı verileri yalnızca onaylı araçlarda kullan. Kişi bazlı hız karşılaştırması gibi analizlerden ise tamamen kaçın; ekip performansı bireysel sıralamaya dönüşmemelidir.',
      },
    ],
    exercise: {
      title: 'Bir epik için plan ve risk taslağı',
      steps: [
        'Yaklaşan ya da yakın zamanda biten bir epik seç ve kapsamını kısa bir paragrafla yaz.',
        'AI’dan iş kırılımı ve bağımlılık listesi iste; ekibinin kırılımıyla karşılaştırıp eksik kalemleri işaretle.',
        'Ekibin tahmini ile AI’ın tahminini yan yana koy ve farkın büyük olduğu kalemler için olası nedenleri yaz.',
        'Risk analizi prompt’unu çalıştır, projeye özgü olmayan riskleri ele ve kalanları önceliklendir.',
        'Geçmiş sprint verisi varsa anonim haliyle sapma analizi yaptır ve sonucu bir tablolama aracında doğrula.',
      ],
      outcome:
        'Eksik kalemleri tamamlanmış bir iş kırılımı, gerekçeli bir tahmin karşılaştırması ve önceliklendirilmiş bir risk listesi.',
    },
    prompts: [
      {
        title: 'Epik kırılımı ve unutulan işler',
        prompt:
          'Rol: Kurumsal yazılım projelerinde deneyimli bir proje yöneticisisin.\nBağlam: Müşteri sektörü [sektör], teknoloji [teknoloji], ekip [ekip yapısı].\nGörev: Aşağıdaki epiği iş paketlerine böl ve bağımlılıkları belirt. Ardından bu tür projelerde sık unutulan iş kalemlerini (test, ortam, veri taşıma, güvenlik onayı, dokümantasyon, eğitim, canlıya geçiş) ayrı bir listede öner.\nKurallar: Efor rakamı verme; yalnızca kalemleri ve bağımlılıkları yaz.\n\nEpik:\n[epik açıklaması]',
        tip: 'Efor istemeden kırılım istemek, ekibin tahminini modelin rakamlarına çapalanmaktan korur.',
      },
      {
        title: 'Risk kaydı taslağı',
        prompt:
          'Aşağıdaki proje bağlamına göre bir risk kaydı taslağı hazırla. Riskleri teknik, organizasyonel, müşteri kaynaklı ve dış olarak grupla. Her risk için tanım, olasılık (düşük/orta/yüksek), etki (düşük/orta/yüksek), erken uyarı işareti ve azaltma aksiyonu yaz. En sonda bu projeye özgü olduğunu düşündüğün ilk 5 riski gerekçesiyle belirt.\n\nBağlam:\n[proje bağlamı]',
      },
    ],
    pitfalls: [
      'AI’ın verdiği efor rakamlarını ekip tahmini yapılmadan plana yazmak.',
      'Uzun ve jenerik risk listesini filtrelemeden müşteriye sunmak.',
      'Sprint verisiyle kişi bazlı performans karşılaştırması yaptırmak.',
    ],
    resources: [
      { title: 'Scrum Guide', type: 'okuma', url: 'https://www.scrumguides.org/' },
      {
        title: 'PMO risk kaydı şablonu',
        type: 'iç-kaynak',
        note: 'Şirketin standart risk kaydı formatını kullan; AI çıktısını bu formata dönüştür.',
      },
    ],
  },
  {
    id: 'pm-04-ekipte-ai-benimseme',
    track: 'pm',
    level: 2,
    title: 'Ekipte AI benimsenmesini yönetmek',
    summary:
      'Ekibinde AI kullanımını dağınık denemelerden ölçülebilir bir pratiğe dönüştürmeyi öğren: kurallar, onaylı araçlar, öğrenme ritüelleri ve anlamlı ölçüm.',
    durationMin: 90,
    goals: ['lead-ai-projects', 'responsible-ai'],
    tags: ['ai-projects', 'responsible-ai', 'project-mgmt'],
    outcomes: [
      'Ekibin için kısa ve uygulanabilir bir AI çalışma anlaşması hazırlayabilirsin.',
      'Hangi araçların ve hangi veri türlerinin kullanılabileceğini netleştiren bir rehber oluşturabilirsin.',
      'Ekipte deneyim paylaşımını teşvik eden öğrenme ritüelleri kurabilirsin.',
      'AI kullanımının etkisini kişileri değil süreci izleyen göstergelerle takip edebilirsin.',
    ],
    lesson: [
      {
        heading: 'Benimseme bir değişim yönetimidir',
        body:
          'Ekibe bir AI aracının lisansını vermek benimsemenin başlangıcıdır, kendisi değildir. Bazı ekip üyeleri hemen her şeyi denerken bazıları güvenlik kaygısı, işini kaybetme endişesi ya da kötü bir ilk deneyim nedeniyle uzak durur. Senin görevin, merak edenleri hızlandırmak, çekinenlere güvenli bir başlangıç noktası sunmak ve herkesin aynı kurallarla çalışmasını sağlamaktır. Bu bir araç kurulumu değil, ekip alışkanlıklarının değişimidir.',
      },
      {
        heading: 'Çalışma anlaşması: kısa, net, ekipçe yazılmış',
        body:
          'Ekibin AI kullanımını yönlendiren kısa bir çalışma anlaşması, uzun bir politika dokümanından daha etkilidir. Anlaşmada hangi araçların kullanıldığı, hangi verilerin bu araçlara asla girmeyeceği, AI ile üretilen kod veya dokümanın nasıl inceleneceği ve AI kullanımının teslimatlarda nasıl belirtileceği net olmalıdır. Anlaşmayı ekiple birlikte yazmak sahiplenmeyi artırır. Şirket politikasıyla çelişmediğinden emin olmak için taslağı bilgi güvenliği ekibine göstermeyi de unutma.',
      },
      {
        heading: 'Onaylı araçlar ve veri sınırları',
        body:
          'Ekiplerde sık görülen risklerden biri, iyi niyetli bir çalışanın müşteri verisini ya da kaynak kodunu kişisel bir AI hesabına yapıştırmasıdır. Bunu önlemenin yolu yalnızca yasaklamak değil, onaylı ve kullanışlı bir alternatif sunmak ve sınırları somut örneklerle anlatmaktır. “Anonim test verisiyle prompt denemek serbest, gerçek müşteri kaydı yalnızca onaylı araçta” gibi net kurallar, soyut uyarılardan çok daha akılda kalıcıdır. Müşteri sözleşmesinde AI kullanımıyla ilgili bir madde olup olmadığını da projenin başında kontrol et.',
      },
      {
        heading: 'Öğrenme ritüelleri',
        body:
          'AI becerisi en hızlı, ekip içinde paylaşılan küçük deneyimlerle gelişir. Sprint içinde 15 dakikalık bir “bu hafta AI ile ne denedim” paylaşımı, ortak bir prompt şablon kütüphanesi ve başarısız denemelerin de konuşulduğu bir kanal benimsemeyi hızlandırır. Başarısızlıkları paylaşmak özellikle önemlidir, çünkü AI’ın nerede yanıldığını bilmek nerede işe yaradığını bilmek kadar değerlidir. Deneyimli kullanıcıları gönüllü mentor olarak eşleştirmek de çekinen ekip üyelerine güven verir.',
      },
      {
        heading: 'Neyi ölçmeli, neyi ölçmemeli?',
        body:
          'AI benimsemesini ölçerken kişi bazlı kullanım sayılarından ya da kimin ne kadar prompt yazdığından kaçın; bu tür metrikler yanlış davranışları teşvik eder ve güveni zedeler. Bunun yerine süreç göstergelerine bak: döngü süresi, incelemede bulunan hata türleri, dokümantasyonun güncelliği ve ekibin kendi bildirdiği kazanımlar ile zorluklar. Kısa ve anonim bir ekip anketi, sayısal metriklerin göremediği endişeleri ortaya çıkarır. Ölçümün amacı kimseyi değerlendirmek değil, neyin işe yaradığını öğrenmektir.',
      },
    ],
    exercise: {
      title: 'Ekibin için AI çalışma anlaşması',
      steps: [
        'Kısa ve anonim bir soruyla ekibinin bugünkü AI kullanımını öğren: kim neyi hangi araçla kullanıyor, neyden çekiniyor?',
        'Şirketin onaylı araç listesini ve veri sınıflandırma kurallarını kontrol et.',
        'AI yardımıyla bir sayfalık çalışma anlaşması taslağı hazırla ve somut “yapılır / yapılmaz” örnekleri ekle.',
        'Taslağı bir ekip toplantısında birlikte düzenle ve bilgi güvenliği sorumlusunun görüşüne sun.',
        'Bir öğrenme ritüeli ve kişi bazlı olmayan iki süreç göstergesi seç; bir ay sonra birlikte değerlendir.',
      ],
      outcome: 'Ekipçe sahiplenilmiş, şirket politikasıyla uyumlu bir AI çalışma anlaşması ve takip edilecek bir benimseme planı.',
    },
    prompts: [
      {
        title: 'Çalışma anlaşması taslağı',
        prompt:
          'Rol: Yazılım ekiplerinde değişim yönetimi deneyimi olan bir scrum master’sın.\nBağlam: [ekip büyüklüğü] kişilik ekip, [müşteri sektörü] müşterisi için [proje tipi] geliştiriyor. Onaylı araçlar: [araçlar]. Şirket kuralları: [veri kuralları özeti].\nGörev: Bir sayfayı geçmeyen bir AI çalışma anlaşması taslağı yaz. Başlıklar: Kullandığımız araçlar, Asla paylaşmadığımız veriler, AI çıktısını nasıl inceleriz, AI kullanımını nasıl belirtiriz, Öğrendiklerimizi nasıl paylaşırız.\nKurallar: Her başlıkta en az bir somut “yapılır” ve bir “yapılmaz” örneği ver. Şirket kurallarıyla çelişebilecek bir öneri varsa işaretle.',
        tip: 'Taslak yalnızca başlangıçtır; anlaşmanın değeri ekiple birlikte yazılmasından gelir.',
      },
      {
        title: 'Anonim ekip anketi',
        prompt:
          'Ekibimdeki AI benimsemesini anlamak için en fazla 8 soruluk anonim bir anket hazırla. Sorular şunları ölçsün: hangi işlerde kullanıldığı, algılanan fayda, karşılaşılan zorluklar, güvenlik veya kalite endişeleri, öğrenme ihtiyacı. Kişiyi tanımlayabilecek soru sorma. Ölçekli sorularla açık uçlu soruları dengele.',
      },
    ],
    pitfalls: [
      'Kural koymadan araç dağıtmak ya da hiçbir alternatif sunmadan her şeyi yasaklamak.',
      'Kişi bazlı AI kullanım istatistiği tutup bunu performans göstergesi gibi kullanmak.',
      'Müşteri sözleşmesinde AI kullanımına dair bir kısıt olup olmadığını kontrol etmemek.',
    ],
    resources: [
      {
        title: 'Şirket AI kullanım politikası ve onaylı araç listesi',
        type: 'iç-kaynak',
        note: 'Bilgi güvenliği ekibinin yayınladığı güncel sürümü esas al.',
      },
      {
        title: 'AI Community kanalı',
        type: 'iç-kaynak',
        note: 'Diğer ekiplerin çalışma anlaşmalarını ve öğrenme ritüellerini burada bulabilirsin.',
      },
    ],
  },
  {
    id: 'pm-05-ai-projesi-yonetimi',
    track: 'pm',
    level: 3,
    title: 'AI projesini yönetmek: PoC’dan canlıya',
    summary:
      'Belirsizliği yüksek AI projelerini yönetmeyi öğren: keşif ve PoC aşamalarını kurgulamak, başarı kriterini önceden belirlemek, müşteri beklentisini yönetmek ve canlıya geçişi planlamak.',
    durationMin: 150,
    goals: ['lead-ai-projects', 'responsible-ai'],
    tags: ['ai-projects', 'use-case', 'evals'],
    outcomes: [
      'AI projelerini klasik projelerden ayıran belirsizlik kaynaklarını açıklayabilirsin.',
      'Bir PoC için kapsamı, süreyi ve önceden kararlaştırılmış başarı kriterlerini tanımlayabilirsin.',
      'Müşteriyle olasılıksal sonuçlar hakkında gerçekçi bir beklenti konuşması yapabilirsin.',
      'PoC’dan canlıya geçiş için operasyon, izleme ve sorumluluk planı oluşturabilirsin.',
    ],
    lesson: [
      {
        heading: 'AI projesi neden farklı?',
        body:
          'Klasik bir yazılım projesinde gereksinim netleşince çözümün çalışıp çalışmayacağı büyük ölçüde bellidir; AI projesinde ise iyi bir planla bile sonucun yeterli kalitede olup olmayacağı baştan bilinmez. Belirsizlik üç kaynaktan gelir: verinin gerçekte ne durumda olduğu, modelin bu görevde ne kadar başarılı olacağı ve kullanıcıların sonuca ne kadar güveneceği. Bu yüzden AI projelerini tek bir büyük plan yerine, her aşamanın sonunda devam ya da dur kararı verilen kısa döngülerle yönetmek daha sağlıklıdır. Bu yapı hem müşterinin bütçesini hem de ekibin motivasyonunu korur.',
      },
      {
        heading: 'Aşamalar: keşif, PoC, pilot, canlı',
        body:
          'Keşif aşamasında problem, veri ve başarı kriteri netleşir. PoC en riskli varsayımı, örneğin modelin bu dokümanlardan doğru bilgiyi çıkarıp çıkaramayacağını, küçük ve kontrollü bir ortamda test eder; amacı ürün değil öğrenmektir. Pilot, sınırlı sayıda gerçek kullanıcıyla gerçek süreçte çalışır ve kullanım, güven ve operasyon sorularını cevaplar. Canlıya geçiş ise izleme, destek, maliyet ve sorumluluk yapıları hazır olduğunda yapılır.',
      },
      {
        heading: 'Başarı kriteri PoC’dan önce yazılır',
        body:
          'En sık görülen hata, PoC bittikten sonra sonuçlara bakıp başarının tanımını o an yapmaktır. Başarı kriterini PoC başlamadan müşteriyle birlikte yaz: hangi test setinde, hangi ölçüyle ve hangi eşiğin üzerindeki sonuç devam anlamına gelir? Kriter yalnızca model kalitesiyle sınırlı kalmamalı; işlem süresi, maliyet, kullanıcı kabulü ve güvenlik gereksinimleri de dahil edilmelidir. Eşikler tahmine dayalı rakamlarla değil, müşterinin mevcut süreç performansı ve riskin bedeli üzerinden belirlenmelidir.',
      },
      {
        heading: 'Müşteri beklentisini yönetmek',
        body:
          'Müşteriler çoğu zaman AI’dan kusursuz sonuç ya da gösterilerde gördükleri performansı bekler. Projenin başında modelin bazen yanılacağını ve bu yüzden insan onayı ile geri bildirim mekanizmasının sistemin parçası olduğunu açıkça konuş. Sonuçları raporlarken genel başarının yanında başarısız örnekleri de göster; somut hata örnekleri soyut oranlardan daha iyi anlaşılır. Demo ile canlı ortam arasındaki farkı (veri çeşitliliği, ölçek, uç durumlar) önceden anlatmak, ileride yaşanacak hayal kırıklığını önler.',
      },
      {
        heading: 'Canlıya geçiş: model değil, servis teslim edilir',
        body:
          'Canlıdaki bir AI özelliği, kalitesi zamanla değişebilen bir servistir; kullanıcı soruları değişir, model sürümleri güncellenir, veri kaynakları eskir. Canlıya geçiş planında kalite izleme (eval setinin düzenli çalıştırılması, kullanıcı geri bildirimleri), maliyet takibi, olay yönetimi ve modelin ya da prompt’un kim tarafından nasıl güncelleneceği yer almalıdır. Kişisel veri işleme, kayıt saklama ve denetim gereksinimlerini müşterinin hukuk ve bilgi güvenliği ekipleriyle canlıdan önce netleştir. Bu sürekli bakım sorumluluğunun kimde olduğu sözleşmede açıkça yazılmalıdır.',
      },
    ],
    exercise: {
      title: 'Bir AI PoC’u için proje kartı',
      steps: [
        'Gerçekçi bir AI kullanım senaryosu seç (ör. hasar dosyalarından bilgi çıkarma, iç mevzuat asistanı).',
        'En riskli üç varsayımı yaz ve PoC’un hangisini test edeceğine karar ver.',
        'PoC kapsamını, süresini, test setini ve devam/dur kriterlerini tanımla; eşikleri kimin onaylayacağını not et.',
        'AI ile müşteri beklenti toplantısı için bir konuşma akışı ve olası itirazlara cevaplar hazırla.',
        'Canlıya geçiş için izleme, maliyet, olay yönetimi ve güncelleme sorumluluklarını içeren bir kontrol listesi çıkar.',
      ],
      outcome: 'Müşteriyle paylaşılabilecek bir PoC proje kartı ve canlıya geçiş hazırlık kontrol listesi.',
    },
    prompts: [
      {
        title: 'PoC tasarımı',
        prompt:
          'Rol: AI projelerinde deneyimli bir proje yöneticisisin.\nBağlam: Müşteri [sektör]. Senaryo: [senaryo]. Kullanılabilecek veri: [veri ve hassasiyeti]. Süre ve bütçe kısıtı: [kısıtlar].\nGörev: Bir PoC tasarımı öner. Başlıklar: Test edilecek en riskli varsayım, Kapsam ve kapsam dışı, Süre ve aşamalar, Test setinin nasıl oluşturulacağı, Devam/dur kriterleri (kalite, süre, maliyet, kullanıcı kabulü), Gerekli müşteri katkısı, Riskler.\nKurallar: Eşik değerleri uydurma; [eşik: müşteriyle belirlenecek] yer tutucusunu kullan.',
      },
      {
        title: 'Beklenti toplantısı hazırlığı',
        prompt:
          'Müşteri yönetimiyle yapılacak bir AI projesi beklenti toplantısına hazırlanıyorum. Şu konuları anlatan 10 dakikalık bir konuşma akışı hazırla: modelin olasılıksal çalışması, insan onayının rolü, PoC ile canlı arasındaki fark, başarı kriterlerinin önceden belirlenmesi. Ardından müşterinin sorabileceği 5 zorlu soruyu ve her birine dürüst, teknik olmayan bir cevap öner.\n\nProje bağlamı:\n[bağlam]',
        tip: 'Cevapları kendi projenin gerçekleriyle düzelt; jenerik güvenceler müşteri güvenini artırmaz.',
      },
    ],
    pitfalls: [
      'Başarı kriterini PoC sonuçlarını gördükten sonra belirlemek.',
      'Etkileyici bir demonun ardından canlı tarih ve performans taahhüdü vermek.',
      'Canlıdaki kalite izleme ve bakım sorumluluğunu sözleşmede tanımsız bırakmak.',
    ],
    resources: [
      { title: 'People + AI Guidebook (Google PAIR)', type: 'okuma', url: 'https://pair.withgoogle.com/guidebook/' },
      {
        title: 'AI proje teklif ve PoC şablonları',
        type: 'iç-kaynak',
        note: 'Satış öncesi ve PMO ekiplerinin ortak şablonlarını kontrol et.',
      },
    ],
  },
  {
    id: 'pm-06-ai-maliyet',
    track: 'pm',
    level: 3,
    title: 'AI maliyet ve bütçe yönetimi',
    summary:
      'LLM tabanlı çözümlerin maliyet kalemlerini anlamayı, token bazlı maliyet tahmini yapmayı ve bütçe sayacı, kota ve uyarılarla harcamayı kontrol altında tutmayı öğren.',
    durationMin: 120,
    goals: ['lead-ai-projects'],
    tags: ['cost', 'ai-projects', 'llm-basics'],
    outcomes: [
      'Token bazlı fiyatlandırmanın mantığını ve maliyeti etkileyen başlıca faktörleri açıklayabilirsin.',
      'Bir AI özelliği için kullanım varsayımlarına dayalı aylık maliyet tahmini kurabilirsin.',
      'Bütçe sayacı, kota ve uyarı eşikleriyle bir harcama kontrol mekanizması tasarlayabilirsin.',
      'Maliyet ile kalite arasındaki dengeyi müşteriye seçenekler halinde sunabilirsin.',
    ],
    lesson: [
      {
        heading: 'Token: AI maliyetinin birimi',
        body:
          'LLM servisleri kullanımı çoğunlukla token üzerinden ücretlendirir; token kabaca bir kelime parçasıdır ve Türkçe gibi eklemeli dillerde aynı içerik İngilizceye göre daha fazla token tutabilir. Genellikle modele gönderilen girdi token’ları ile modelin ürettiği çıktı token’ları ayrı fiyatlandırılır ve çıktı daha pahalıdır. Daha yetenekli modeller genellikle daha pahalı, küçük modeller daha ucuzdur. Fiyatlar sık değiştiği için güncel rakamları her zaman sağlayıcının resmi fiyat sayfasından kontrol et.',
      },
      {
        heading: 'Maliyeti büyüten gizli kalemler',
        body:
          'Kullanıcının yazdığı kısa soru, toplam maliyetin küçük bir kısmıdır. Her çağrıda yeniden gönderilen sistem prompt’u, RAG ile eklenen doküman parçaları, sohbet geçmişi ve agent senaryolarındaki çok adımlı araç çağrıları token sayısını katlayabilir. Bunlara embedding üretimi, vektör veritabanı, izleme araçları, eval çalıştırmaları ve geliştirme sırasındaki denemeler de eklenir. Tahmin yaparken yalnızca canlı kullanımı değil, geliştirme ve test maliyetini de ayrı bir kalem olarak hesapla.',
      },
      {
        heading: 'Tahmin modeli: varsayımları görünür kıl',
        body:
          'Basit bir maliyet tahmini şu çarpımla kurulur: aktif kullanıcı sayısı, kullanıcı başına istek sayısı, istek başına ortalama girdi ve çıktı token’ı ve token fiyatı. Her değişkenin bir varsayım olduğunu açıkça yaz ve düşük, beklenen ve yüksek kullanım için üç senaryo hazırla. AI bu tabloyu kurmanda ve formülleri yazmanda yardımcı olabilir, ama hesaplamayı bir tablolama aracında kendin doğrula. En güvenilir yöntem, PoC sırasında gerçek token tüketimini ölçüp tahmini bu veriyle güncellemektir.',
      },
      {
        heading: 'Bütçe sayacı, kota ve uyarılar',
        body:
          'Canlı bir AI özelliğinde maliyet kontrolü, ay sonunda gelen faturayı beklemek yerine sürekli izlemeyle yapılmalıdır. Kullanıcı, ekip veya müşteri bazında token tüketimini sayan bir bütçe sayacı, belirlenen eşiklerde uyarı veren bir mekanizma ve bütçe aşıldığında ne olacağını tanımlayan bir kota politikası gerekir. Kota aşıldığında servisi durdurmak mı, daha küçük bir modele geçmek mi yoksa yalnızca uyarı vermek mi gerektiği bir iş kararıdır ve müşteriyle konuşulmalıdır. Bu mekanizmaları gereksinim olarak backlog’a erken koy, çünkü sonradan eklemek zordur.',
      },
      {
        heading: 'Maliyet ve kalite dengesi',
        body:
          'Maliyeti düşürmenin bilinen yolları vardır: basit işler için küçük model kullanmak, tekrar eden sorularda önbellek, prompt’u kısaltmak, RAG ile gönderilen içeriği sınırlamak ve çıktı uzunluğunu kısıtlamak. Ancak her optimizasyon kaliteyi etkileyebilir; bu yüzden değişiklikleri eval setiyle ölçmeden canlıya alma. Müşteriye tek bir rakam yerine “daha yüksek kalite, daha yüksek maliyet” ve “yeterli kalite, daha düşük maliyet” gibi seçenekler sunmak kararı birlikte vermeyi sağlar. Maliyet özetini düzenli olarak paydaş raporuna eklemek sürprizleri önler.',
      },
    ],
    exercise: {
      title: 'Bir AI özelliği için maliyet tahmini ve kontrol planı',
      steps: [
        'Bir AI özelliği seç (ör. iç doküman asistanı) ve kullanıcı sayısı, istek sıklığı ve istek boyutu varsayımlarını yaz.',
        'Sağlayıcının resmi fiyat sayfasından güncel fiyatları al ve bir tablolama aracında düşük, beklenen ve yüksek senaryolu bir tahmin kur.',
        'Sistem prompt’u, RAG içeriği ve sohbet geçmişinin token etkisini ayrı satırlar olarak ekle.',
        'AI ile bütçe sayacı, uyarı eşikleri ve kota aşım davranışı için gereksinim taslağı hazırla.',
        'İki maliyet optimizasyonu seçeneğini kalite etkisiyle birlikte müşteriye sunulacak şekilde özetle.',
      ],
      outcome:
        'Varsayımları açık bir maliyet tahmin tablosu, bütçe kontrol gereksinimleri ve müşteriyle konuşulacak maliyet ve kalite seçenekleri.',
    },
    prompts: [
      {
        title: 'Maliyet tahmin tablosu kurulumu',
        prompt:
          'Rol: AI projelerinde maliyet analizi yapan bir proje yöneticisisin.\nGörev: Bir LLM tabanlı özellik için aylık maliyet tahmin tablosunun yapısını hazırla. Satırlar: kullanıcı sayısı, kullanıcı başına günlük istek, istek başına sistem prompt’u token’ı, RAG içeriği token’ı, sohbet geçmişi token’ı, kullanıcı mesajı token’ı, çıktı token’ı, girdi ve çıktı token fiyatı. Düşük, beklenen ve yüksek senaryo sütunları olsun.\nKurallar: Fiyat ve kullanım rakamı uydurma; tüm değerleri [yer tutucu] bırak. Formülleri tablolama aracında kullanılabilecek şekilde açıkla. Geliştirme ve eval maliyetini ayrı bir bölüm olarak ekle.',
        tip: 'Tabloyu kurduktan sonra rakamları sen gir ve birkaç satırı elle hesaplayarak formülleri kontrol et.',
      },
      {
        title: 'Bütçe kontrol gereksinimleri',
        prompt:
          'Aşağıdaki AI özelliği için bütçe kontrol gereksinimlerini user story ve kabul kriteri olarak yaz: kullanıcı ve müşteri bazında token sayacı, eşik uyarıları, kota aşıldığında davranış (servisi durdurma / küçük modele geçiş / yalnızca uyarı seçenekleri), yöneticiye maliyet raporu. Eşik değerlerini [yer tutucu] bırak.\n\nÖzellik:\n[özellik açıklaması]',
      },
    ],
    pitfalls: [
      'Yalnızca kullanıcı mesajını hesaba katıp sistem prompt’unu, RAG içeriğini ve sohbet geçmişini unutmak.',
      'Ezberdeki ya da eski fiyatlarla tahmin yapıp güncel fiyatı resmi sayfadan kontrol etmemek.',
      'Maliyet optimizasyonlarını kalite etkisini ölçmeden canlıya almak.',
    ],
    resources: [
      {
        title: 'Onaylı LLM sağlayıcılarının fiyat sayfaları',
        type: 'iç-kaynak',
        note: 'Kullandığın sağlayıcının resmi fiyatlandırma sayfasını esas al; fiyatlar sık güncellenir.',
      },
      {
        title: 'Proje maliyet takip şablonu',
        type: 'iç-kaynak',
        note: 'PMO’nun bütçe takip şablonuna AI kullanım kalemini ekleyerek kullan.',
      },
    ],
  },
];
