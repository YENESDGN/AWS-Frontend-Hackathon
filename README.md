# AWS Frontend Hackathon

Modüler monolit mimarisiyle kurulmuş bir Next.js uygulaması.

## Çalıştırma

Node.js 22 veya üzeri gerekir.

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # saf fonksiyonların testleri
npm run check    # lint, tip kontrolü, modül sınırları, kod tekrarı ve testler
npm run build
```

## Mimari

Tek uygulama, tek deploy. Kod ise birbirinden bağımsız modüllere bölünür. Seçimlerin nedenleri [docs/KARARLAR.md](docs/KARARLAR.md) dosyasındadır.

```
src/
  app/            Route'lar. İş mantığı içermez, modülleri sayfada birleştirir.
  modules/
    <modül>/
      index.ts    Modülün ön kapısı. Dışarıya açılan her şey buradan çıkar.
      ui/         Bileşenler
      hooks/      Saf fonksiyonları React'e ve tarayıcıya bağlar
      model/      Tipler, state ve iş kuralları (gerektiğinde)
  shared/         Modüllerin ortak kullandığı, hiçbir modülü tanımayan kod
    music/        Tür, şehir, enstrüman ve hedef listeleri
    lib/          LocalStorage ve koleksiyon yardımcıları
    motion/       Animasyonların amaç, süre ve easing tanımları
```

### Kurallar

1. Bağımlılık tek yönlüdür: `app → modules → shared`.
2. Bir modüle yalnızca `index.ts` üzerinden erişilir. İç dosyaları serbestçe değişebilir, diğer modüller etkilenmez.
3. Animasyon kütüphanesi eklenirse yalnızca `shared/motion` içinde import edilir.
4. Döngüsel bağımlılık olmaz.

Bu kurallar [.dependency-cruiser.cjs](.dependency-cruiser.cjs) içinde tanımlıdır. İhlal, `npm run check` komutunu ve CI'ı kırar.

`npm run graph`, modüller arası bağımlılık grafiğini `docs/module-graph.mmd` dosyasına yazar.

### Yeni modül eklemek

1. `src/modules/<modül>/ui/` altında bileşeni yaz.
2. Dışarıya açılacak olanı `src/modules/<modül>/index.ts` dosyasından export et.
3. `src/app/` altındaki route'ta `@/modules/<modül>` yolundan import et.

Modülün sunucu kodu olursa ayrı bir kapıdan, `server.ts` dosyasından çıkar. Böylece sunucu kodu tarayıcı paketine karışmaz.

### Arayüzün kullanacağı kapılar

Bileşenler hesap yapmaz ve LocalStorage'a dokunmaz, bu hook'ları çağırır:

| Hook | Verdiği |
|---|---|
| `useProfile()` | `profile`, `submitDraft(cevaplar)`, `startDemo()`, `resetProfile()` |
| `useLibrary()` | `savedSongIds`, `followedArtistIds`, `toggleSaved(id)`, `toggleFollowed(id)` |
| `useDailySpin()` | `status` (`loading`, `ready`, `completed`), `history`, `spin(tür?)`, `skipToNextDay()` |
| `useMatches()` | `matches` (skora göre sıralı, gerekçeli), `requestedIds`, `toggleRequest(id)` |
| `usePlayer()` | `playback`, `play(track)`, `seek(saniye)`, `interrupt(ms)`, `close()`, `release(trackId)` |

`catalog` hook değil veri ve fonksiyon verir: `artists`, `songs`, `filterArtists`, `undergroundRadar`, `newReleases`.

Başka sayfaya girecek hazır parçalar: `FeedPost` ve `Sleeve` (catalog), `BandPost` (band-finder), `DuetPost` (duet), `CommunityPicks` (community), `PeoplePicks` (match), `DailyRecord` (daily-spin). `home` modülü bunları tek akışta dizer.

- `isReady` yanlışken veya `status` `loading` iken iskelet gösterilir, çünkü sunucu kullanıcının kayıtlarını bilmez.
- Kaydeden fonksiyonlar tarayıcı kaydı reddederse `false` döndürür.
- Sanatçılar, şarkılar ve kişiler kurgusal örnek veridir, arayüzde belirtilir.

### Kod ilkeleri

**Fonksiyonel programlama**

- Hesaplamalar `model/` içinde saf fonksiyonlardır: aynı girdi aynı sonucu verir, gelen veri değiştirilmez.
- Yan etkiler (`fetch`, zaman, rastgelelik, tarayıcı API'leri) yalnızca olay işleyicilerde, hook'larda ve `server.ts` içinde bulunur.
- Tekrar eden davranış, fonksiyon alan veya döndüren fonksiyonlarla (HOF) parametreleştirilir.

**DRY**

- Her bilginin tek bir kaynağı vardır. Bir iş kuralı, sabit veya tasarım değeri iki yerde tanımlanmaz.
- Modül içindeki tekrar modülün içinde ortaklaştırılır. Birden fazla modülün kullandığı genel kod `shared`'a taşınır.
- Bir modüle ait iş kuralı `shared`'a taşınmaz, ihtiyaç duyan onu modülün `index.ts` dosyasından alır.
- Yalnızca görünüşü benzeyen, farklı nedenlerle değişecek kodlar birleştirilmez.

**Responsive**

- Önce mobil yazılır. Öneksiz sınıf telefondur, `md:` (768 px) ve `lg:` (1024 px) üzerine ekler. Başka kırılım kullanılmaz, ara boyutlarda `clamp()` ile akıcı büyür.
- Sayfa ekrana, modül içindeki bileşen kabına (`@container`) göre düzenlenir.
- Sabit genişlik yerine `w-full max-w-*` kullanılır. 320 pikselde bile yatay kaydırma çıkmaz.
- Tam ekran yükseklik için `min-h-dvh` kullanılır.
- Her işlev dokunma, fare ve klavyeyle çalışır. Dokunma alanı en az 44 pikseldir (`min-h-11`).
- Mobil ve masaüstü için ayrı bileşen yazılmaz, düzeni CSS değiştirir.
- Her ekran 360, 768 ve 1280 pikselde gözle kontrol edilir.

**Denetim**

`npm run check` ve CI şunları hata sayar:

| Araç | Yakaladığı |
|---|---|
| ESLint | `model/` içinde yan etki, yerinde değişen veri ve sınıf; tüm kodda `sort`/`splice` ve modül seviyesinde `let` |
| ESLint (`jsx-a11y`) | Erişilebilirlik hataları: klavyeyle kullanılamayan öğe, alternatif metni olmayan görsel |
| ESLint (responsive) | `h-screen`, telefonda taşan sabit genişlik, `md:` ve `lg:` dışındaki kırılımlar, yalnızca hover'da görünen içerik, `MobileX`/`DesktopX` ikizleri, ekran genişliğini JavaScript ile ölçme |
| dependency-cruiser | `model/` içinden React, Next.js veya arayüz import'u; modül sınırı ihlalleri |
| jscpd | Birebir kopyalanmış kod blokları |
| Node test | `model/` ve `shared/lib` içindeki fonksiyonların yanlış sonuç vermesi |

`npm run duplicates:similar`, adları farklı ama yapısı aynı fonksiyonları da listeler. Sonucu hata değil, inceleme önerisidir.

React Compiler açıktır, bu yüzden `useMemo` ve `useCallback` elle yazılmaz.

### Animasyon

Bileşenler süre veya easing yazmaz, animasyonun amacını belirtir:

| Sınıf | Amaç | Örnek |
|---|---|---|
| `intent-feedback` | Geri bildirim: dokunuşun algılandı | Hover, basma |
| `intent-guidance` | Yönlendirme: sıradaki önemli şey burada | İçeriğin belirmesi |
| `intent-continuity` | Süreklilik: bu hâlâ aynı nesne | Sayfa geçişi |
| `intent-state` | Durum: şu an çalışıyor | Çalan plağın dönüşü (`animate-record` ile) |

Kullanım: `className="transition-colors intent-feedback"`. Hareket azaltma tercihi açık olan kullanıcılarda süreler otomatik olarak sıfıra yakın değere iner.
