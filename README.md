# AI Yetkinlik Pusulası

![Ana sayfa haritası](docs/gorseller/1-ana-sayfa.png)

Canlı: https://ismailharmanda.github.io/ai-yetkinlik-pusulasi/

**Tokenizer · adesso içi + AI Community · MVP**

> “Kime soracağımı bilmiyorum; AI’ı rolüme göre nereden öğreneceğim belli değil.”

Yeni başlayanlar ve rol değiştirenler için iki şey yapan, **internetsiz çalışan** bir web uygulaması:

1. **Role göre kişiselleştirilmiş AI öğrenme rotası.** Rol, tecrübe, hedef ve haftalık süre → aşamalara ve haftalara bölünmüş rota, ilerleme takibi.
2. **“Kime sorayım?” uzman bulucu.** Sorunu serbest metinle yaz → Pusula konuyu tanır, uzmanları neden önerdiğini göstererek sıralar. Uzman kartları **sentetiktir** (gerçek çalışan dizini kapsam dışı).

Ek olarak:

- **Yetkinlik Pusulam** — 12 senaryo sorusuyla 6 eksende (AI temelleri, prompt, sorumlu kullanım, günlük verimlilik, rolde uygulama, AI ürün/proje) öz değerlendirme ve radar. Güçlü olunan eksenlerdeki **başlangıç** modülleri rotada “Biliyorsun” olarak opsiyonele düşer; orta/ileri modüller ve Sorumlu AI her zaman zorunlu kalır. Modül bitirdikçe ve testleri geçtikçe radar dolar.
- **Kendini sına** — her modülün sonunda 3 senaryo sorusu (toplam 174), açıklamalı geri bildirim. 2/3 ile modül tamamlanır.
- **Rozetler ve tamamlama belgesi** — 12 rozet; yazdırılabilir kişisel öğrenme özeti (resmi sertifika değildir).
- **Atölye** — herkesin kendi **prompt, skill, agent, MCP ve plugin**’ini paylaştığı yer. 113 hazır prompt ve 13 örnekle başlar. Türe ve role göre süzülür, her öğede kurulum adımları ve “Neye erişir?” bilgisi vardır. **Prompt kur** ekranı rol, bağlam, görev ve formattan prompt oluşturur.
- **Kütüphane** — tüm roller için modüller ve **AI sözlüğü** (50+ terim; modül sayfasında “bu modüldeki terimler”).
- **Genel arama** (`⌘K` / `Ctrl+K` / `/`) — modül, Atölye öğesi, terim, uzman, sayfa.
- **Uzmana soru taslağı** — önerilen uzmana bağlamı olan bir mesaj taslağı (Teams’e yapıştırmak için).
- **Modül notları** — yalnızca cihazda; Markdown olarak indirilebilir.
- Hoş geldin rehberi, 6 haftalık LLM çalışma grubu planı, mentor eşleştirme formu, açık/koyu tema, yeni sürüm bildirimi.

## Tasarım

Fikir: **oryantiring**. Harita ve pusulayla yolunu bulma sporu. Her ekran haritada bir yer, her yerin bir rengi var.

| Yer | Ne yaparım? | Görsel |
|---|---|---|
| Ana sayfa | Nereye gideceğimi seçerim | Resimli harita, dört tabela |
| Rotam | Sırayla öğrenirim | Kıvrılan parkur, duraklar, zirve |
| Kime sorayım? | Doğru kişiyi bulurum | Soru, konu ve kişi arasındaki bağ |
| Kütüphane | Modül ve terim bakar, Atölye’den hazırını alırım | Basamaklar, renkli kartlar |
| Pusulam | Nerede olduğumu görürüm | Kadran, ibre, zımbalı kontrol kartı |

- Modüller tek sayfa metin değil, ekran başına tek fikir gösteren bir ders oynatıcı. Ortak temelde etkileşimli deneyler var.
- Animasyonlar saf SVG ve CSS. Video ya da animasyon kütüphanesi yok, bu yüzden internetsiz çalışır. "Hareketi azalt" ayarına uyar.
- Yerlerin adı, rengi ve sırası tek dosyada: `src/lib/places.ts`. Renkler ve yazı tipleri: `src/styles/base.css`.

## İçerik

| | |
|---|---|
| Roller | Backend, Frontend, Mobil, QA, İş Analisti, PM/SM, UX/UI, DevOps, Veri (9) |
| Modüller | Ortak Temel 4 + rol başına 6 (2 başlangıç, 2 orta, 2 ileri) = **58** |
| Her modülde | Kazanımlar, 4–5 bölüm ders metni, uygulama egzersizi, kopyalanabilir örnek prompt’lar, sık hatalar, kaynaklar |
| Testler | Modül başına 3 senaryo sorusu = **174 soru** |
| Sözlük | 50+ terim, ilgili modül ve uzman bağlantılı |
| Uzmanlar | 18 sentetik kart, 34 konu etiketi |

Tüm içerik `src/data/` altında, düz TypeScript dosyalarında. Metin düzeltmek için kod bilmek gerekmez; dosyayı açıp metni değiştirmek yeterli.

## Demo (başarı kriteri: 3 rol için rota + doğru uzman)

Ana sayfadaki **Üç kişi, üç rota** bölümünde üç persona var. Her birinde iki düğme:

| Persona | Rol | Soru | Beklenen uzman |
|---|---|---|---|
| Elif | Frontend, yeni başlıyor | React’te streaming sohbet arayüzünü nasıl yaparım? | Deniz Aksoy |
| Burak | Manuel testten otomasyona geçen QA | Playwright testlerini AI ile nasıl yazdırırım? | Selin Kaya |
| Zeynep | İş Analisti | Müşteri toplantısının transkriptinden user story ve kabul kriteri çıkarmak | Mert Yıldız |

`npm test` bu üç eşleşmeyi (ve 14 ek soruyu) otomatik doğrular. **Ayarlar** ekranındaki **Sunum akışı** 4 dakikalık demo senaryosunu adım adım verir.

## Çalıştırma

```bash
npm install
npm run dev        # geliştirme: http://localhost:5173
npm test           # birim testleri (eşleştirici, rota, içerik bütünlüğü)
npm run build      # dist/ üretir
npm run server     # örnek sunucu: giriş, onay ve LLM akışını dener (docs/MIMARI.md)
node scripts/validate-content.mjs   # modül içeriğini doğrular
node scripts/validate-quiz.mjs      # quiz ve sözlüğü doğrular
```

### İnternetsiz dağıtım — iki yol

`npm run build` sonrası `dist/index.html` **tek dosyadır** (tüm JS, CSS ve içerik gömülü):

- **Dosya olarak:** `dist/index.html`’i e-postayla gönder / USB’ye koy, çift tıkla. Sunucu, internet, kurulum gerekmez. İlerleme o tarayıcıda saklanır.
- **Sunucuda (PWA):** `dist/` klasörünü herhangi bir statik sunucuya koy (iç sunucu, GitLab Pages, vb.). İlk ziyarette service worker uygulamayı önbelleğe alır; sonra internet kesilse de açılır, masaüstüne/telefona “uygulama” olarak yüklenebilir.

## Mimari

```
src/
  data/            içerik: types.ts (sözleşme), tags.ts (konu sözlüğü), roles.ts,
                   experts.ts (sentetik), community.ts, demo.ts, competency.ts (eksenler + değerlendirme),
                   glossary.ts, modules/*.ts, quizzes/*.ts
  lib/
    text.ts        Türkçe normalizasyon (İ/ı, ekler, kesme işareti)
    matcher.ts     konu tanıma + uzman puanlama + gerekçe
    route.ts       kişisel rota + haftalık plan (saf fonksiyon; değerlendirmeyi hesaba katar)
    progress.ts    eksen puanları, rozetler, useLearning() hook’u
    glossary.ts    metinde sözlük terimi tanıma
    store.ts       localStorage durumu (profil, ilerleme, mentor talepleri)
    router.ts      hash tabanlı yönlendirme (file:// ile de çalışır)
    offline.ts     service worker kaydı + çevrimdışı durum
    workshop.ts    Atölye öğeleri, süzme, sıralama
    workshopItem.ts  öğenin biçimi ve kuralları (form, testler ve sunucu ortak kullanır)
  services/        dış dünyaya açılan tek kapı
    ports.ts       sözleşme
    local.ts       sunucusuz sürüm
    http.ts        şirket API’si
    live.ts        ekranların kullandığı canlı veri
  pages/, components/  React arayüzü
server/            örnek sunucu: kurallar app.ts, takılan parçalar ports.ts
tests/             vitest
scripts/validate-content.mjs
```

Uygulama bugün sunucusuz çalışır. Aynı derleme bir API adresi verilince giriş, onay ve LLM ile çalışır: **[docs/MIMARI.md](docs/MIMARI.md)**

**Uzman eşleştirme nasıl çalışır?** Sorgu normalize edilir (Türkçe karakterler katlanır, ekler tolere edilir: “kriterlerini” → “kriter”). `tags.ts`’teki eş anlamlılarla konular tanınır; çok kelimeli ifade daha güçlü sayılır ve içerdiği kısa ifadeyi yutar (“prompt injection” varken ayrıca “prompt” sayılmaz). Uzman puanı = Σ (konu ağırlığı × uzmanın o konudaki seviyesi), rol eşleşmesi küçük bir bonus verir. Her öneri hangi konudan geldiğini gösterir.

**Atölye’ye öğe eklemek (onaylayan kişi için):** Kişi uygulamadaki **Seninkini ekle** formunu doldurur ve oluşan `.json` dosyasını gönderir.

1. İçeriğini oku: gizli bilgi, müşteri bilgisi ya da zararlı komut var mı?
2. Dene. Çalışıyorsa dosyaya `"checkedBy": "Adın"` ekle.
3. Dosyayı `src/data/atolye/` içine koy, `npm test` çalıştır, commit et. Kurala uymayan dosya testte durur.

**Yeni içerik eklemek:** Modül → ilgili `src/data/modules/<rol>.ts` dosyasına `Module` tipinde ekle, `node scripts/validate-content.mjs` çalıştır. Yeni konu → `tags.ts`’e etiket + eş anlamlılar, ve en az bir uzmana o beceriyi ekle (`npm test` bunu kontrol eder).

## Yol haritası (MVP sonrası)

- **Sunuculu sürüm:** Arayüz ve uç noktalar hazır. Giriş, depo, LLM ve uzman dizininin gerçek karşılıkları takılacak. Liste: [docs/MIMARI.md](docs/MIMARI.md)
- **Atölye’de beğeni, kullanım sayısı, sürüm:** Ortak depo gerektirir, sunuculu sürümle gelir.
- **İlerleme senkronu:** Şu an ilerleme yalnızca cihazda; dışa/içe aktarma var.
- **Mentor talebi:** Şu an kopyala/JSON indir. Sunucuyla doğrudan topluluk ekibine iletilebilir.

## Notlar

- Uzman kartları kurgusaldır; isimler gerçek kişilere ait değildir.
- Sunucu adresi verilmediği sürece uygulama hiçbir veriyi dışarı göndermez; dış kaynak bağlantıları yalnızca kullanıcı tıklarsa açılır (internet gerekir).
- İçerik Claude Code yardımıyla hazırlandı; yayına almadan önce ekipçe gözden geçirilmesi önerilir.
