# Mimari: tak, çıkar, ürüne geç

Tek arayüz, iki çalışma şekli. Aynı derleme ikisinde de çalışır; fark yalnızca bir adres.

| | Bugün (yerel) | Ürün (sunuculu) |
|---|---|---|
| API adresi | boş | `/api` |
| Atölye | Uygulamanın içindeki dosyalar | Sunucu, herkes için ortak |
| Yeni öğe | Dosya indirilir, Teams’ten gönderilir | Doğrudan onaya düşer |
| Kişi | Adını kendi yazar | Şirket hesabından gelir |
| Uzmanlar | 18 kurgusal kişi | Gerçek dizin |
| LLM | Yok, düğmeleri görünmez | “Burada dene”, soruyu anlama |
| İnternet yokken | Hepsi çalışır | Son bilinen liste görünür |

## Parçalar

```mermaid
flowchart LR
  E[Ekranlar] --> C[live.ts<br>canlı veri]
  C --> P[ports.ts<br>sözleşme]
  P --> L[local.ts<br>dosyalar]
  P --> H[http.ts<br>API istemcisi]
  H --> A[server/app.ts<br>kurallar]
  A --> K[Giriş]
  A --> D[Depo]
  A --> M[LLM]
```

Ekranlar verinin nereden geldiğini bilmez. `ports.ts` dışında bir yere bağlanmazlar.

## Sunucuya nasıl geçilir?

Adres, `index.html` içindeki tek etikettir:

```html
<meta name="pusula-api" content="/api" />
```

Derlerken `VITE_PUSULA_API=/api npm run build` ile dolar ya da sunucu dosyayı sunarken doldurur. Etiketi boşaltınca uygulama yerel haline döner. Arayüz ile API aynı alan adında olmalı; oturum çerezi böyle güvenli kalır.

## Dene

```bash
npm run build
npm run server     # http://localhost:4180
```

`/giris` adresinden “ekleyen” ya da “onaylayan” olarak gir. Bu sunucu geliştirme içindir: parola sormaz, LLM cevabı sahtedir, yalnızca kendi bilgisayarından açılır. `LLM=yok npm run server` LLM’siz halini gösterir.

## Ürüne geçerken değişecek dört parça

Hepsinin sözleşmesi `server/ports.ts` içinde. Uç noktalar ve arayüz değişmez.

| Parça | Geliştirmede | Üründe |
|---|---|---|
| `Auth` | Parolasız giriş | Şirket hesabı (ör. OIDC / Entra ID), onaylayan grubu |
| `Store` | Tek JSON dosyası | Veritabanı (tek tablo yeter: kimlik, öğe, durum, ekleyen) |
| `Llm` | Sahte cevap | Şirketin onaylı AI servisi. Anahtar yalnızca sunucuda |
| `experts` | Kurgusal kişiler | Çalışan dizini. KVKK ve açık rıza gerekir |

LLM takmak, parça parça metin veren tek bir fonksiyon yazmaktır:

```ts
const llm: Llm = {
  async *ask(prompt, signal) {
    // şirketin AI servisini çağır, gelen parçaları sırayla ver
    yield '…';
  },
};
```

## API

JSON. Oturum çerezle gider. Yazan istekler `content-type: application/json` ister.

| İstek | Kim | Ne döner? |
|---|---|---|
| `GET /session` | Herkes | `{ user, assistant, signInUrl }` |
| `GET /workshop` | Herkes | Yayındakiler, artı kişinin kendi bekleyenleri. Onaylayan hepsini görür |
| `POST /workshop` | Giriş yapan | Öğe, `pending: true` ile. Aynı ad: 409. Kurala uymayan: 422 |
| `POST /workshop/:id/approve` | Onaylayan | Yayındaki öğe. Kendi eklediğini onaylayamaz: 403 |
| `DELETE /workshop/:id` | Ekleyen, onaylayan | `{}` |
| `GET /experts` | Herkes | Uzman listesi |
| `POST /topics` `{ query }` | Giriş yapan | Konu kimlikleri. Yalnızca yerel eşleştirici anlayamazsa çağrılır |
| `POST /assistant` `{ prompt }` | Giriş yapan | Düz metin, parça parça. Kişi başı dakikada 20 |

Öğenin biçimi ve kuralları `src/lib/workshopItem.ts` içinde. Form, testler ve sunucu aynı `problems()` kontrolünü kullanır; gizli bilgi üçünde de durdurulur. Ekleyen kişi, tarih ve onay bilgisi tarayıcıdan alınmaz.

## Testler neyi garanti ediyor?

- `tests/services.test.ts`: yerel sürüm ağa hiç çıkmaz, hata olunca uygulama yerel eşleştiriciye düşer.
- `tests/server.test.ts`: arayüzün API istemcisi ile sunucu karşılıklı konuşur. Yeni bir `Auth`, `Store` ya da `Llm` yazınca aynı testler onunla koşulabilir.
- `tests/workshop.test.ts`: Atölye’deki her dosya kurallara uyar.

## Yayına çıkmadan önce tamamlanacaklar

- Yukarıdaki dört parçanın gerçek karşılıkları
- Veritabanı yedeği, izleme ve hata kaydı
- Kullanım sınırının tek süreçten ortak bir yere taşınması (sunucu birden fazla olursa)
- Kim ekledi, kim onayladı, kim kaldırdı kaydı
- Güvenlik ve KVKK incelemesi
- Kimin onaylayacağı ve ne kadar sürede bakacağı
