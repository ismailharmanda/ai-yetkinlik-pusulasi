import type { QuizBank } from '../types';

// UX/UI Tasarımcı rotası: modül sonu “Kendini sına” soruları (modül başına 3 soru).

export const UX_QUIZ: QuizBank = {
  'ux-01-arastirma-sentezi': [
    {
      q: 'Sağlık sigortası uygulaması için yaptığın altı görüşmenin notlarını AI ile sentezlemek istiyorsun. Notlarda katılımcı adları, çalıştıkları kurumlar ve tedavi bilgileri var. İlk adımın ne olmalı?',
      options: [
        'Notları yükleyip modelden kişisel bilgileri çıktıda göstermemesini istemek',
        'Yalnızca adları silip kurum ve tedavi bilgileriyle birlikte yüklemek',
        'Adları K1, K2 gibi kodlarla değiştirip tanımlayıcı ayrıntıları çıkarmak',
        'Katılımcılar görüşmeyi kabul ettiği için notları doğrudan yüklemek',
      ],
      answer: 2,
      explain:
        'Notlar AI’a verilmeden önce isimler katılımcı kodlarıyla değiştirilmeli ve tanımlayıcı ayrıntılar çıkarılmalıdır; sağlık sigortası gibi projelerde bu adım pazarlık konusu değildir. Yalnızca adları silmek yetmez, kurum ve sağlık bilgileri kişiyi tanınabilir kılabilir.',
    },
    {
      q: 'AI sentezinde “Kullanıcılar ödeme ekranına güvenmiyor” diye güçlü görünen bir tema var. Destekleyen katılımcılara baktığında yalnızca K4’ün bundan söz ettiğini görüyorsun. Ne yapmalısın?',
      options: [
        'Temayı zayıf sinyal ya da doğrulanacak hipotez olarak işaretlemek',
        'AI öne çıkardığı için temayı ana bulgular arasında tutmak',
        'Tek kişiden geldiği için temayı tamamen silip konuyu kapatmak',
        'Temayı “bazı kullanıcılar” diye genelleştirip raporda bırakmak',
      ],
      answer: 0,
      explain:
        'Tek katılımcının söylediği bir şey genel bir tema gibi sunulmamalıdır; destek zayıfsa zayıf sinyal ya da doğrulanacak hipotez olarak işaretlenir. Tamamen silmek de doğru değildir, çünkü sonraki araştırmada doğrulanabilecek bir sinyal kaybolur.',
    },
    {
      q: 'Zaman baskısı yüzünden ekip arkadaşın görüşme notlarını hiç okumadan sentezi tamamen AI’a bırakmayı öneriyor. Bu yaklaşımda, AI ne kadar iyi çalışırsa çalışsın yakalayamayacağı şey hangisi?',
      options: [
        'Notlarda birden çok katılımcının tekrarladığı ifade ve şikâyetler',
        'Katılımcıların görüşleri arasındaki açıkça dile getirilmiş çelişkiler',
        'Yalnızca tek bir katılımcının notlarında geçen zayıf sinyaller',
        'Söylenenle kastedilen arasındaki fark, tereddüt ve sessizlikler',
      ],
      answer: 3,
      explain:
        'Sentezin özü kullanıcının söylediği ile kastettiği arasındaki farkı yakalamaktır; tereddüt, sessizlik ve beden dili transkripte yansımaz, yalnızca araştırmacının notlarında yaşar. Tekrar eden ifadeler, çelişkiler ve zayıf sinyaller ise doğru prompt’la AI’ın listeleyebileceği şeylerdir.',
    },
  ],
  'ux-02-ux-writing': [
    {
      q: 'Kredi başvurusunun son adımında oturum süresi dolan kullanıcı için AI’a hata mesajı yazdırıyorsun. Hangi istek en iyi sonucu verir?',
      options: [
        'Yalnızca “oturum süresi doldu” durumunu belirtip kısa ve sade bir mesaj istemek',
        'Ekranı, kullanıcının veri kaybı endişesini, karakter sınırını ve tonu vermek',
        'Bağlam vermeden yaratıcı ve esprili on farklı alternatif istemek',
        'Hata kodunu ve teknik nedeni açıkça içeren bir mesaj istemek',
      ],
      answer: 1,
      explain:
        'Bağlam olmadan iyi metin olmaz; ekranı, kullanıcının o anki amacını ve duygusal durumunu, karakter sınırını ve tonu vermek gerekir. Bu kullanıcı önce girdiği bilgileri kaybetmekten endişe eder; yalnızca durumu söyleyen kısa bir istek jenerik bir metin üretir.',
    },
    {
      q: 'AI’ın önerdiği hata mesajı şu: “Geçersiz giriş yaptınız. Hata kodu: 4012.” Bu mesajı nasıl değerlendirmelisin?',
      options: [
        'Kısa ve net olduğu için mesaj olduğu gibi kullanılabilir',
        'Hata kodunu çıkarmak mesajı kullanılabilir hale getirmeye yeter',
        'Daha resmi bir dille yeniden yazdırmak sorunu çözmeye yeter',
        'Suçlayıcı ve teknik; neden ve sonraki adım belirsiz kalıyor',
      ],
      answer: 3,
      explain:
        'İyi bir hata mesajı ne olduğunu, neden olduğunu ve şimdi ne yapılacağını söyler; “Geçersiz giriş yaptınız” kullanıcıyı suçlar, hata kodu ise tekniktir. Hata kodunu çıkarmak tek başına yetmez, çünkü suçlayıcı dil ve eksik sonraki adım sorunu sürer.',
    },
    {
      q: 'Bir bankacılık uygulamasının ekranları için AI ile farklı günlerde metin ürettin. Bir ekranda “hesap”, diğerinde “profil” denmiş; bazı ekranlarda “siz”, bazılarında “sen” hitabı var. Bunu önlemenin en etkili yolu hangisi?',
      options: [
        'Ses ve ton tanımını, hitabı ve terim listesini her prompt’a eklemek',
        'Tüm ekranların metinlerini tek seferde, tek bir prompt’la yeniden ürettirmek',
        'Tutarsızlıkları tasarım bittikten sonra toplu bir düzeltmeyle gidermek',
        'Modelden önceki ekranları hatırlayıp aynı dili kullanmasını istemek',
      ],
      answer: 0,
      explain:
        'Ses ve ton ilkeleri, hitap ve kullanılan terimlerin listesi prompt’a eklendiğinde farklı zamanlarda yazılan metinler de aynı ürünün sesi gibi okunur. Modelden önceki sohbetleri hatırlamasını beklemek güvenilir değildir; model yalnızca o an verilen bağlamı kullanır.',
    },
  ],
  'ux-03-prototipleme': [
    {
      q: 'Ekip, randevu alma özelliği için AI ile bir günde 15 farklı ekran üretti; ekranlar şık ama toplantıda ne öğrendiğinizi kimse söyleyemiyor. Baştan neyi atladınız?',
      options: [
        'Prototipin cevaplayacağı soruyu en başta tek cümleyle yazmayı',
        'Ekranları statik çizim yerine tıklanabilir kodla üretmeyi',
        'Her ekran için en az üç farklı yerleşim alternatifi üretmeyi',
        'Ekranları baştan tasarım sistemi bileşenleriyle hazırlamayı',
      ],
      answer: 0,
      explain:
        'Prototipin amacı güzel görünmek değil, bir soruyu cevaplamaktır; soru baştan yazılmazsa güzel ama hiçbir şey öğretmeyen ekranlar birikir. Amaç belirsizken daha fazla alternatif üretmek bu sorunu büyütür.',
    },
    {
      q: 'AI’a ürettirdiğin tıklanabilir HTML prototip kullanılabilirlik testinde çok iyi sonuç verdi. Bir paydaş “Kod zaten hazır, bunu doğrudan canlıya alalım” diyor. En doğru cevap hangisi?',
      options: [
        'Kod çalıştığı için küçük düzeltmelerle canlıya alınabileceğini kabul etmek',
        'Önce prototipteki sentetik veriyi gerçek müşteri verisiyle değiştirmeyi önermek',
        'Prototip kodunun öğrenmek için yazıldığını, canlı kod olmadığını anlatmak',
        'Prototipi frontend ekibine verip üretim kod tabanına eklemelerini istemek',
      ],
      answer: 2,
      explain:
        'Prototip kodu hızlı öğrenmek içindir ve kalite standardı canlı koddan farklıdır; bunu ekiple baştan açıkça konuşmak gerekir. Prototipe gerçek müşteri verisi koymak da bir hatadır; gerçekçi ama sentetik veri kullanılmalıdır.',
    },
    {
      q: 'AI ile üretilen prototipi yarın paydaşlara göstereceksin. Ekranlar şık ama jenerik görünüyor. Göstermeden önce en önemli kontrol hangisi?',
      options: [
        'Renkleri ve görselleri canlandırıp sunumdaki görsel etkiyi olabildiğince artırmak',
        'Tasarım sistemi, kontrast ve klavyeyle gezinme kontrolünden geçirmek',
        'Ekran sayısını artırıp tüm olası akışları prototipe eklemek',
        'Prototipi baştan tek bir uzun prompt’la yeniden ürettirmek',
      ],
      answer: 1,
      explain:
        'AI’ın ürettiği ekranlar projenin tasarım sistemini ve erişilebilirlik kurallarını bilmez; paydaşa göstermeden önce bileşen eşleşmesi, renk kontrastı ve klavyeyle gezinme kontrol edilmelidir. Prototipi baştan ürettirmek yerine belirli ekranlarda hedefli değişiklik istemek de daha verimlidir.',
    },
  ],
  'ux-04-persona-yolculuk': [
    {
      q: 'Proje yöneticisi, araştırma bütçesi olmadığı için AI’dan “35 yaşında, iki çocuklu, bisiklet seven” bir persona yazdırıp ekiple paylaşmayı öneriyor. Bu yaklaşımın temel sorunu nedir?',
      options: [
        'Personaya yeterince demografik ayrıntı eklenmemiş olması',
        'Personanın görselinde gerçek bir kişi fotoğrafı kullanılmamış olması',
        'Personanın akılda kalıcı bir alıntıyla desteklenmemiş olması',
        'İnandırıcı görünse de hiçbir gerçek veriye dayanmaması',
      ],
      answer: 3,
      explain:
        'AI’ın sıfırdan yazdığı persona inandırıcı ama kurgusal bir karakterdir ve gerçek veriye dayanmadığı için ekibi yanlış yöne götürebilir. Doğru kullanım, araştırma bulgularını verip persona formatında özetletmektir; demografik ayrıntı eklemek sorunu derinleştirir.',
    },
    {
      q: 'Ekip, araştırma bütçesi kısıtlı olduğu için “sentetik kullanıcı” görüşmeleri yapmayı ve sonuçları müşteriye araştırma bulgusu olarak sunmayı öneriyor. En doğru tutum hangisi?',
      options: [
        'Sentetik görüşme sayısı artarsa bulguların güvenilir olacağını kabul etmek',
        'Yöntemi soru provası için kullanıp bulgu olarak raporlamamak',
        'Sentetik görüşmeleri, gerçek görüşmelere ek bulgu olarak rapora koymak',
        'Model ortalama kullanıcıyı iyi temsil ettiği için yöntemi tercih etmek',
      ],
      answer: 1,
      explain:
        'Sentetik kullanıcı yöntemi görüşme sorularını prova etmek ya da varsayımları yazıya dökmek için faydalı olabilir, ama model gerçek bağlamı ve beklenmedik davranışı bilmez. Bu yüzden çıktısı araştırma bulgusu olarak raporlanmamalıdır; görüşme sayısını artırmak yalnızca kalıplaşmış cevapları çoğaltır.',
    },
    {
      q: 'AI ile hazırladığın hasar süreci yolculuk haritasında “Duygular” satırı tamamen dolu, ama bazı hücreler için katılımcı ifadesi yok; model bunları tahminle doldurmuş. Ne yapmalısın?',
      options: [
        'Duygu eğrisi akıcı görünsün diye tahminleri olduğu gibi bırakmak',
        'Tahmini hücreleri kendi sezgine göre düzeltip haritayı eksiksiz tamamlamak',
        'Dayanağı olmayan hücrelere “veri yok” yazıp varsayımları ayırt etmek',
        'Riskli olduğu için Duygular satırını haritadan tamamen kaldırmak',
      ],
      answer: 2,
      explain:
        'Duygu eğrisi gibi öğeler model tahminiyle değil, kullanıcıların kendi ifadeleriyle doldurulmalıdır; desteklenmeyen hücreler “veri yok” olarak işaretlenir. Hücreleri kendi sezginle doldurmak da varsayımı veri gibi sunar.',
    },
  ],
  'ux-05-ai-deneyim-tasarimi': [
    {
      q: 'Bir sigorta şirketinin poliçe asistanı için onboarding ekranı tasarlıyorsun. Pazarlama ekibi “Her sorunuzu anında cevaplar” sloganını istiyor. Hangisi en doğru tasarım yaklaşımı?',
      options: [
        'Sloganı kullanıp asistanın yanılabileceğini yardım sayfasında belirtmek',
        'Sloganı kullanıp güveni artırmak için cevaplara yüksek güven skoru eklemek',
        'Asistanın neleri yapıp neleri yapamadığını baştan açıkça anlatmak',
        'Sınırları anlatmak yerine özenle seçilmiş örnek cevaplarla tanıtmak',
      ],
      answer: 2,
      explain:
        'Güven, sistemin ne yapabildiğini ve ne yapamadığını baştan anlatmakla kurulur; sınırları gizleyip her şeyi yapabiliyormuş gibi sunmak fazla güvene yol açar. Sınırı yalnızca yardım sayfasına saklamak, kullanıcıyı karar anında bilgisiz bırakır.',
    },
    {
      q: 'Tasarladığın asistan, kullanıcı adına müşteriye e-posta gönderebilecek. Ürün sahibi akışı hızlandırmak için “AI cevabı hazırlayınca e-posta otomatik gitsin” diyor. Hangisi en doğru tasarım?',
      options: [
        'Göndermeden önce önizleme ve açık bir onay adımı koymak',
        'Otomatik göndermek ama sonradan geri alma seçeneği sunmak',
        'Otomatik göndermek ve e-postaya “AI ile üretildi” etiketi eklemek',
        'Yalnızca uzun e-postalarda onay istemek, kısaları otomatik göndermek',
      ],
      answer: 0,
      explain:
        'AI’ın kullanıcı adına eylem yaptığı durumlarda eylemden önce önizleme ve açık bir onay adımı olmalıdır. Gönderilmiş bir e-posta geri alınamayabileceği için yalnızca geri alma sunmak yetmez; etiketlemek dürüstlük sağlar ama yanlış içeriğin gitmesini önlemez.',
    },
    {
      q: 'Sohbet asistanında cevaplar kelime kelime akıyor (streaming). Ekran okuyucu kullanan bir test katılımcısı, cevabın ne zaman bittiğini anlayamadığını söylüyor. En uygun çözüm hangisi?',
      options: [
        'Streaming’i görsel olarak hızlandırıp cevabın ekranda daha çabuk bitmesini sağlamak',
        'Her yeni kelimeyi canlı bölge (live region) ile tek tek duyurmak',
        'Ekran okuyucu kullanıcıları için AI özelliğini tamamen kapatmak',
        'Cevabın tamamlandığını bildirmek ve canlı bölge duyurularını ölçülü kullanmak',
      ],
      answer: 3,
      explain:
        'Streaming cevaplar ekran okuyucu kullanıcıları için kafa karıştırıcı olabilir; cevabın tamamlandığını bildirmek ve live region duyurularını ölçülü kullanmak gerekir. Her kelimeyi ayrı duyurmak sorunu büyütür; WCAG ilkeleri AI arayüzleri için de geçerlidir.',
    },
  ],
  'ux-06-ai-ozellik-testi': [
    {
      q: 'Bir AI asistanının kullanılabilirlik testinde iki katılımcı aynı görevde çok farklı deneyimler yaşadı ve bulguları yorumlayamıyorsun. En olası eksik hangisi?',
      options: [
        'Katılımcı sayısının istatistiksel olarak yetersiz kalması',
        'Her oturumda sistemin hangi cevabı verdiğinin kaydedilmemesi',
        'Görev sürelerinin saniye hassasiyetiyle ölçülmemiş olması',
        'Katılımcıların önceki AI deneyiminin önceden sorulmaması',
      ],
      answer: 1,
      explain:
        'AI özelliklerinde model aynı soruya farklı cevaplar verebilir; her oturumda sistemin ne cevap verdiği kaydedilmezse bulgular yorumlanamaz. Katılımcı sayısını artırmak bu farkın nedenini açıklamaz.',
    },
    {
      q: 'Testte bir katılımcı, asistanın verdiği yanlış bir cevabı kaynaklara bakmadan kabul etti; görev sonrası ankette “Sisteme çok güvendim” yazdı. Bu bulguyu nasıl değerlendirmelisin?',
      options: [
        'Yüksek güven beyanı olumlu bir sonuç olduğu için başarı saymak',
        'Katılımcının dikkatsizliği olarak görüp analiz dışı bırakmak',
        'Yalnızca anket cevabını raporlayıp gözlemi ayrıntı olarak geçmek',
        'Yanlış cevaba yüksek güveni en öncelikli tasarım sorunu saymak',
      ],
      answer: 3,
      explain:
        'Yanlış bir cevaba yüksek güven gösterilen durumlar en öncelikli tasarım sorunlarıdır; davranışı gözlemlemek beyandan daha güvenilir bilgi verir. Bunu katılımcı hatası saymak, kaynakların görünürlüğü gibi gerçek tasarım sorunlarını gizler.',
    },
    {
      q: 'Test bulgularından biri: “Asistan, geçen yıl değişen iade kuralını eski haliyle anlatıyor.” Ekip bunu arayüze daha belirgin bir uyarı metni ekleyerek çözmeyi planlıyor. En doğru yönlendirme hangisi?',
      options: [
        'Bilgi kaynağı sorunu olarak sınıflayıp dokümanı yöneten ekibe iletmek',
        'Arayüze “Bilgiler güncel olmayabilir” uyarısı ekleyip bulguyu kapatmak',
        'Prompt’a “güncel bilgiyi kullan” talimatı ekleyerek çözmeye çalışmak',
        'Sorunu model yetersizliği sayıp daha yetenekli bir modele geçmeyi önermek',
      ],
      answer: 0,
      explain:
        'Eski doküman bir bilgi kaynağı sorunudur ve ilgili ekibe yönlendirilmelidir; aksi halde model ya da kaynak sorunları tasarımla çözülmeye çalışılır. Uyarı metni ya da prompt talimatı, kaynaktaki eski bilgiyi düzeltmez.',
    },
  ],
};
