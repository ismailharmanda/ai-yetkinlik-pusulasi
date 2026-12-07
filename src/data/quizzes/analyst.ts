import type { QuizBank } from '../types';

// İş Analisti rotası: modül sonu “Kendini sına” soruları (modül başına 3 soru).

export const ANALYST_QUIZ: QuizBank = {
  'analyst-01-gereksinim-cikarma': [
    {
      q: 'Bir saatlik müşteri toplantısının transkriptini AI ile dört kovaya ayırdın. Gereksinimler listesinde “Rapor Excel’e de aktarılabilmeli” maddesi var, ama toplantıda böyle bir şey konuşulduğunu hatırlamıyorsun. Ne yapmalısın?',
      options: [
        'Transkriptte kaynağını aramak; yoksa silmek ya da varsayım diye işaretlemek',
        'Mantıklı bir ihtiyaç olduğu için maddeyi gereksinim listesinde tutmak',
        'Maddeyi aksiyon listesine taşıyıp sorumlu kısmına “belirtilmedi” diye yazmak',
        'Maddeyi daha resmi bir dille yeniden yazıp analiz dokümanına almak',
      ],
      answer: 0,
      explain:
        'Model, söylenmemiş ama mantıklı görünen gereksinimler ekleyebilir; kaynağı gösterilemeyen madde silinir ya da varsayım olarak işaretlenir. “Mantıklı” olduğu için bırakmak, söylenmemiş gereksinimlerin kapsama girmesinin tipik yoludur.',
    },
    {
      q: 'Bir bankacılık projesinde gereksinim taslağın ekranlar ve işlevler açısından ayrıntılı; ama performans, yetkilendirme ve denetim izi başlıkları boş. Bu boşlukları nasıl ele almalısın?',
      options: [
        'Müşteri bunlardan söz etmediği için kapsam dışı kabul etmek',
        'Benzer projelerden makul değerler seçip gereksinim olarak yazmak',
        'Boş başlıkları bir sonraki toplantıda sorulacak sorulara çevirmek',
        'Modelden bu başlıkları sektöre uygun değerlerle doldurmasını istemek',
      ],
      answer: 2,
      explain:
        'Müşteriler fonksiyonel olmayan gereksinimleri nadiren söyler; boş kalan başlıklar sorman gereken sorulardır ve bankacılıkta mevzuat ile denetim izi çoğu zaman tam bu sorularla ortaya çıkar. Değerleri modele ya da başka projelere dayanarak doldurmak, söylenmemiş gereksinimleri kapsama sokar.',
    },
    {
      q: 'Müşterinin izniyle kaydedilen bir toplantının transkriptini AI ile işlemek istiyorsun, ancak projede onaylı bir AI aracı yok. Hangisi en doğru yaklaşım?',
      options: [
        'Transkripti olduğu gibi kişisel AI hesabına yükleyip hızla ayrıştırmak',
        'İsimleri, kurum adını ve tutarları maskeleyip anonim metinle çalışmak',
        'Yalnızca kurum adını silip kişi adları ve tutarlarla birlikte işlemek',
        'Katılımcılar kayda onay verdiği için transkripti dilediğin araçta işlemek',
      ],
      answer: 1,
      explain:
        'Onaylı araç yoksa isimler, kurum adı ve tutarlar maskelenmelidir; dört kovalı ayrım anonim metinle de rahatça yapılır. Kayda onay alınmış olması, transkriptin her araca verilebileceği anlamına gelmez.',
    },
  ],
  'analyst-02-user-story': [
    {
      q: 'AI’dan bir gereksinim için user story’ler istedin; story’lerin tamamı “Bir kullanıcı olarak…” diye başlıyor ve faydalar birbirine çok benziyor. En olası neden ve çözüm hangisi?',
      options: [
        'Model story kalıbını bilmiyor; Gherkin formatında istemek gerekir',
        'Story sayısı az; modelden daha fazla story üretmesini istemek gerekir',
        'Temperature yüksek; daha düşük ayarla yeniden üretmek gerekir',
        'Kullanıcı tipleri ve iş hedefi eksik; bunları prompt’a eklemek gerekir',
      ],
      answer: 3,
      explain:
        'AI rolü ve faydayı yanlış tahmin etmeye yatkındır; kullanıcı tiplerini ve iş hedefini sen vermezsen story’ler jenerik “kullanıcı olarak” metinlerine dönüşür. Gherkin kabul kriterinin formatıdır, story’deki rol ve fayda eksikliğini çözmez.',
    },
    {
      q: 'Para transferi story’si için AI’ın yazdığı kabul kriterleri yalnızca başarılı transfer senaryosunu içeriyor. Prompt’unu nasıl güncellemelisin?',
      options: [
        'Her story’de negatif, sınır değer ve yetki senaryosunu da açıkça istemek',
        'Mevcut senaryonun Then adımlarını daha ayrıntılı yazmasını istemek',
        'Kabul kriterlerini Gherkin yerine daha esnek bir serbest metinle yazmasını istemek',
        'Eksik senaryoları test ekibinin sonradan tamamlamasına bırakmak',
      ],
      answer: 0,
      explain:
        'AI kendiliğinden genellikle mutlu yolu yazar; asıl hatalar geçersiz girişte, sınır değerde ve yetkisiz kullanıcıda çıkar, bu yüzden bunlar prompt’ta açıkça istenmelidir. Mutlu yolu daha ayrıntılı yazdırmak eksik senaryoları ortaya çıkarmaz.',
    },
    {
      q: 'AI’ın yazdığı bir kabul kriterinde “3 hatalı şifre denemesinde hesap kilitlenir” yazıyor; gereksinimde böyle bir kural yok. Ekip arkadaşın “Sektörde standart, kalsın” diyor. Neyi gözden kaçırıyor?',
      options: [
        'Kuralın Given/When/Then adımlarıyla yazılmadığı için test edilemeyeceğini',
        'Kuralın story’yi büyüttüğünü ve INVEST’e göre ayrı story olması gerektiğini',
        'Kaynağı belirsiz kuralın müşteri teyidi olmadan backlog’a girmemesi gerektiğini',
        'Güvenlik kurallarının kabul kriterine değil ayrı bir güvenlik belgesine ait olduğunu',
      ],
      answer: 2,
      explain:
        'Model, kimsenin söylemediği ama mantıklı görünen limit ve deneme sayısı kuralları ekleyebilir; bunlar açık soru olarak işaretlenip müşteriden teyit alınmalıdır. Kural ne kadar yaygın olursa olsun, müşteri söylemiş gibi backlog’a taşımak sık yapılan bir hatadır.',
    },
  ],
  'analyst-03-surec-modelleme': [
    {
      q: 'Saha ekibi hasar dosyası açma sürecini dağınık bir hikâye olarak anlattı ve müşteri bir süreç diyagramı görmek istiyor. Hangisi en doğru başlangıç?',
      options: [
        'Anlatımı doğrudan AI’a verip bitmiş bir BPMN diyagramı ürettirmek',
        'Önce aktör, adım ve karar noktası sütunlarıyla bir adım tablosu çıkarmak',
        'Diyagramı kendin çizip AI’ı yalnızca düzen ve renk için kullanmak',
        'Mermaid kodu ürettirip görüntüleyicide çıkan diyagramı doğrudan müşteriye sunmak',
      ],
      answer: 1,
      explain:
        'Doğrudan çizimle başlamak yanlış anlaşılmaları resme dökmektir; önce süreci yapılandırılmış bir tabloya çevirip tablo üzerinde uzlaşmak daha hızlıdır. AI’ın ürettiği diyagram notasyon kurallarını çiğneyebileceği için kontrol edilmeden sunulmamalıdır.',
    },
    {
      q: 'Darboğaz taraması için AI’a as-is süreç tablosunu verdin; çıktıda “Onay adımı ortalama 3 gün sürüyor” gibi süre ve hacim rakamları var. Bu rakamları nasıl ele almalısın?',
      options: [
        'Modelin genel sektör bilgisine dayandığı için ilk tahmin olarak sunuma koymak',
        'Rakamları yuvarlayıp “yaklaşık” ibaresiyle müşteri raporuna eklemek',
        'Darboğaz adaylarını doğrudan bu sürelere göre önceliklendirmek',
        'Rakamları kullanmayıp gerçek süre ve hacmi süreç sahiplerinden toplamak',
      ],
      answer: 3,
      explain:
        'AI darboğaz taramasını sistematik yapar ama gerçek süreleri ve hacimleri bilmez; bu rakamlar süreç sahiplerinden ya da sistem kayıtlarından toplanmalıdır. “Yaklaşık” ibaresi eklemek, tahmini rakamı ölçüm gibi kullanma hatasını ortadan kaldırmaz.',
    },
    {
      q: 'AI’dan istediğin to-be alternatiflerinden biri, kredi sürecindeki “ikinci imza” onayını gereksiz bekleme sayıp kaldırıyor ve süreyi ciddi biçimde kısaltıyor. Hangisi en doğru tepki?',
      options: [
        'Adımın mevzuat ya da denetim gereği olup olmadığını kontrol etmek',
        'Süreyi en çok kısalttığı için bu alternatifi öncelikli önermek',
        'Diğer alternatifleri eleyip müşteriye yalnızca bu süreci sunmak',
        'Onay adımını otomatik onaya çevirerek süreyi yine kısaltmak',
      ],
      answer: 0,
      explain:
        'Bankacılık ve kamu süreçlerinde AI, mevzuattan gelen onay adımlarını fark etmeden kaldırabilir; bu adımlar özellikle kontrol edilmelidir. Adımı otomatik onaya çevirmek de aynı denetim gereğini atlayabilir, bu yüzden önce adımın neden var olduğunu öğrenmek gerekir.',
    },
  ],
  'analyst-04-dokuman-inceleme': [
    {
      q: 'Teslimden önce analiz dokümanını AI’a “Bu dokümanı incele” diyerek verdin; cevap çoğunlukla övgü ve birkaç genel öneriden oluşuyor. Hangisi en etkili iyileştirme?',
      options: [
        'Modelden daha eleştirel ve sert bir ton kullanmasını istemek',
        'Dokümanın tamamını tek seferde verip daha uzun yorum istemek',
        'Kontrol listesi verip her bulgu için bölüm, alıntı ve önem istemek',
        'Aynı isteği yeni bir sohbette birkaç kez tekrarlayıp sonuçları karşılaştırmak',
      ],
      answer: 2,
      explain:
        'Genel bir inceleme isteği genellikle yüzeysel ve övgü ağırlıklı yorum getirir; kontrol listesi, bölüm numarası, alıntı ve önem derecesi istemek bulguları somut ve önceliklendirilebilir kılar. Yalnızca tonu sertleştirmek neyin kontrol edileceğini tanımlamaz.',
    },
    {
      q: 'AI incelemesi “İptal senaryosu tanımlanmamış” diye kritik bir bulgu verdi. Oysa iptal akışını dokümanın başka bir bölümünde yazdığını hatırlıyorsun. Ne yapmalısın?',
      options: [
        'Kritik işaretlendiği için iptal senaryosunu ilgili bölüme yeniden eklemek',
        'İlgili bölüme bakıp doğrulamak; tanımlıysa bulguyu reddetmek',
        'Model yanıldığı için incelemenin diğer bulgularını da yok saymak',
        'Bulguyu kabul edip iki bölümü tek bölümde birleştirmek',
      ],
      answer: 1,
      explain:
        'Model başka bölümde tanımlanmış bir senaryoyu eksik sanabilir; her bulgu ilgili bölüme bakılarak doğrulanır ve bir kısmını reddetmek sürecin parçasıdır. Doğrulamadan kabul etmek dokümanı gereksiz yere şişirir, diğer bulguları toptan yok saymak ise gerçek sorunları kaçırır.',
    },
    {
      q: 'Dokümanda “Sistem yoğun saatlerde hızlı yanıt vermelidir” cümlesi var ve AI bunun yerine “2 saniye içinde yanıt” yazmayı önerdi. Hangisi en doğru yaklaşım?',
      options: [
        'Öneri makul olduğu için “2 saniye” değerini dokümana yazmak',
        'Cümleyi olduğu gibi bırakmak; uygun değeri teknik ekip belirler',
        '“Kullanıcı dostu bir hızda” gibi daha yumuşak bir ifade seçmek',
        '[X saniye] yer tutucusu koyup değeri müşteriden teyit ettirmek',
      ],
      answer: 3,
      explain:
        'Belirsiz ifadeler ölçülebilir hale getirilmeli ama rakam uydurulmamalıdır; yer tutucu kullanıp değeri müşteriden teyit etmek doğru yoldur. AI’ın önerdiği değer makul görünse de kaynağı yoktur ve doğrudan yazılırsa varsayım gereksinime dönüşür.',
    },
  ],
  'analyst-05-ai-use-case': [
    {
      q: 'Bir sigorta müşterisiyle atölyedesin; yönetici “Elimizde çok veri var, nereye AI koyabiliriz?” diye soruyor. Hangisi en doğru danışman yaklaşımı?',
      options: [
        'Önce yavaş, pahalı, tekrarlı ya da hataya açık işleri ortaya çıkarmak',
        'En etkileyici demo yapılabilecek üç AI fikrini hemen listelemek',
        'Verinin en çok olduğu süreçlerden başlayıp oraya model önermek',
        'Rakiplerin kullandığı AI çözümlerini çıkarıp benzerlerini önermek',
      ],
      answer: 0,
      explain:
        '“Nereye AI koyalım?” çözümden probleme giden bir sorudur; önce ağrı noktalarını bulup sonra hangisinin AI ile çözülebileceğini değerlendirmek gerekir. Veri bolluğundan başlamak da aynı tuzağa düşer ve gösterişli ama değeri düşük fikirler üretebilir.',
    },
    {
      q: 'Bir sigorta müşterisi ilk üretken AI projesi için dört fikir getirdi. “Model yanılırsa bunu kim, ne kadar sürede fark eder?” sorusunu sorduğunda hangisi en güvenli başlangıç adayı olur?',
      options: [
        'Hasar taleplerini otomatik onaylayıp reddeden ve gerekçe yazan bir sistem',
        'Poliçe primlerini kesin olarak hesaplayıp müşteriye doğrudan bildiren bir araç',
        'Gelen şikâyetleri sınıflandırıp temsilciye özet ve öneri sunan bir asistan',
        'Sözleşme maddelerinin hukuki geçerliliğine tek başına karar veren bir araç',
      ],
      answer: 2,
      explain:
        'Sınıflandırma ve özetleme üretken AI’ın güçlü olduğu işlerdir; hata temsilci tarafından kolayca fark edilir ve son onay insandadır. Kesin hesaplama ya da gerekçesi hukuken açıklanması gereken kararlar ilk proje için çok daha riskli adaylardır.',
    },
    {
      q: 'Senaryo kartını hazırlarken AI, başarı kriterine “Verimlilikte %40 artış” yazdı. Müşterinin mevcut süreci ise hiç ölçülmemiş. Hangisi en doğru düzeltme?',
      options: [
        'Oranı daha temkinli bir değere, örneğin %20’ye çekip kartta bırakmak',
        'Ölçülebilir bir kriter yazıp bugünkü durumu ölçmeyi plana eklemek',
        'Başarı kriterini karttan çıkarıp PoC sonuçlarına göre belirlemek',
        'Oranı, modelin sektör bilgisine dayandığı notuyla müşteriye sunmak',
      ],
      answer: 1,
      explain:
        'Başarı kriteri ölçülebilir olmalı ve bugünkü durumu ölçmek plana eklenmelidir; ölçüm yoksa mevcut durum “ölçülecek” diye yazılır. Modelin ürettiği oranı temkinli bir değere çekmek onu ölçüme dönüştürmez; tahmin yine ölçüm gibi sunulmuş olur.',
    },
  ],
  'analyst-06-ai-gereksinim': [
    {
      q: 'LLM tabanlı bir iç doküman asistanının gereksinimlerinde “Sistem kullanıcı sorularına doğru cevap verir” maddesi var. Bu maddedeki temel sorun ne?',
      options: [
        'Cevap uzunluğu ve tonu belirtilmediği için davranış gereksinimi eksik kalıyor',
        'Fonksiyonel olmayan gereksinim olarak ayrı bir başlıkta yazılmamış',
        'User story kalıbında yazılmadığı için geliştirme ekibi önceliklendiremez',
        'Olasılıksal davranışta test edilemez; kabul sınırı ve başarı düzeyi yok',
      ],
      answer: 3,
      explain:
        'LLM aynı soruya farklı cevaplar verebilir ve bazen yanılır; bu yüzden “doğru cevap verir” test edilemez. Gereksinim, kabul edilebilir davranışın sınırlarını ve yeterli sayılacak başarı düzeyini tanımlamalıdır; ton ve uzunluk da gereksinimdir ama asıl sorun bu değildir.',
    },
    {
      q: 'Sigorta asistanı için kabul kriteri yazıyorsun. Ekip “Eval setindeki cevapların %90’ı doğru olsun” hedefini öneriyor; bu oran iş birimiyle hiç konuşulmamış. Hangisi en doğru yaklaşım?',
      options: [
        'Oranı yer tutucu bırakıp iş birimiyle mevcut hata düzeyine göre belirlemek',
        'Sektörde yaygın bir hedef olduğu için %90’ı test planına yazmak',
        'Oran yerine yalnızca örnek bazlı kriterler kullanıp oranı tamamen kaldırmak',
        'Modelden bu kullanım için uygun başarı oranını önermesini istemek',
      ],
      answer: 0,
      explain:
        'Hedef oranı ne ekip ne de model tahminle belirlemeli; iş birimiyle mevcut süreçteki hata düzeyi ve riskin bedeli üzerinden karar verilmelidir. Oran bazlı kriteri tamamen kaldırmak da yanlıştır, çünkü AI özelliklerinde örnek ve oran bazlı kriterler birlikte kullanılır.',
    },
    {
      q: 'Asistan altı aydır canlıda; kullanıcılar yanlış cevapları işaretliyor ve yeni soru tipleri ortaya çıkıyor. Eval seti ise proje başında hazırlandığı gibi duruyor. En doğru adım hangisi?',
      options: [
        'Eval seti bir kez onaylandığı için değiştirmeyip karşılaştırılabilirliği korumak',
        'İşaretlenen gerçek soruları ham haliyle hemen eval setine eklemek',
        'İşaretlenen örnekleri anonimleştirip iş birimi onayıyla eval setine katmak',
        'Eval setini atıp modelden baştan yeni bir soru seti ürettirmek',
      ],
      answer: 2,
      explain:
        'Geri bildirim işaretlerinin eval setine dönmesi gereksinimin parçasıdır; gerçek kullanıcı örnekleri anonimleştirilmeden sete girmemeli ve beklenen cevapları iş birimi onaylamalıdır. Seti hiç güncellememek, gerçek kullanımdan gelen yeni durumları görünmez kılar.',
    },
  ],
};
