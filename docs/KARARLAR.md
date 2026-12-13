# Kararlar

Neyi neden seçtiğimizin kaydı. Kurallar [README](../README.md), güncel durum [CLAUDE.md](../CLAUDE.md) içindedir, burada tekrarlanmaz.

## Açık konular

| Konu | Not |
|---|---|
| Duets'te cihaz sayısı | Öneri: iki kişi aynı ekranın karşısında. Farklı cihazlardan canlı düet sunucu gerektirir |
| AWS yayınını kim yapacak | Öneri: ortak temel biter bitmez boş uygulamayla deneme |
| Referans görsel | Brief'te anılıyor, henüz elimize ulaşmadı |
| Teslim saati | `PRODUCT.md` 11:05'te 4 saat kaldığını yazıyor, yani 15:05 civarı. Teyit edilmedi |
| Erişilebilirlik puanı | `PRODUCT.md` puanlandığını yazıyor. Teyit edilmedi |
| AWS servisi | Öneri Amplify: Git'ten deploy ve önizleme var, Next.js 16.2 ve üzerini tavsiye ediyor. Denenmedi. AWS hesabı ve AWS CLI gerekiyor. Git bağlamadan da olur: `next.config.ts` içinde `output: "export"`, `trailingSlash: true` ve `cacheComponents` ile `partialPrefetching` kapalıyken çıkan `out/` klasörü düz dosya sunucusunda çalıştı, AWS'de denenmedi |

## Alınan kararlar

| Karar | Neden |
|---|---|
| Konsept: RESONANCE | Ekip seçti. Özeti [KONSEPT.md](KONSEPT.md) dosyasında |
| Kapsam: landing, Daily Spin, Frequency Match, Discover, Music Player, Band Finder, Duets, Communities | Sıra [PLAN.md](../PLAN.md) dosyasında. Süre yetmezse sondan vazgeçilir, bitmeyen sayfa menüde görünmez |
| İş bölümü: Discover, Band Finder, Communities, Duets, Music Player ve ortak temel YENESDGN'de | Ekip böyle paylaştı. Ortak temeli tek kişi yazınca renk ve düğmeler çakışmaz |
| Discover: frekans kadranı ve sanatçı ile şarkıların tek rastgele akışı. Arayüz yazısı Hanken Grotesk | Ekip kadranı seçti. Yazı tipleri `latin-ext` destekler |
| Frekans ayarında cızırtı ve türe özgü kısa müzik, Web Audio ile üretilir, kapatılabilir | Ekip istedi. Ses dosyası ve lisans gerektirmez |
| Demo şarkılar radyo melodilerinden üretilip `public/audio/` içine yazılır. Şarkı çalarken frekans ayarlanırsa şarkı durur, sonra devam eder | Notalar tek yerde kalır, iki ses üst üste binmez |
| Düet sayımı ses dosyasının içindedir, ekran oynatma saatini izler | Sayım, akor ve partisyon tek saate bağlı kalır, duraklatınca kaymaz |
| Her düette bir vokal rolü, sözler ekranda okunur ve bu demo için yazılmıştır. Sese insan sesi eklenmez | Ekip vokal istedi, vokali kullanıcı canlı söyler |
| Günün Plağı ayrı sayfadır, şarkının 8–16. saniyesini çalar, Spotify ve YouTube Music arama sayfasına yönlendirir | Ekip istedi. Şarkılar kurgusal, gerçek dinlenme verisi ve parça bağlantısı yok |
| Faz faz ilerleme, her faz sonunda değerlendirme | Paradigmalardan sapma erken görülür |
| Duets: iki kişi aynı anda canlı çalar, backtrack ve partisyon ayrı iki dosyadır | Ekip böyle tanımladı. Birleşik kayıt yok. Önce backtrack yapılır |
| Modüller: `landing`, `catalog`, `profile`, `daily-spin`, `match`, `player`, `band-finder`, `duet`, `community`, `home` | `catalog` sanatçı, şarkı ve Discover'ı; `profile` tercih, kayıt ve takibi tutar |
| `/` landing page, demo girişi `/ana-sayfa` akışını açar | Ekip istedi: LinkedIn, Reddit, Facebook gibi. Girmeyen tanıtımı, giren akışı görür. Jüri landing page bekliyor |
| Ana sayfa akışını `home` modülü dizer, her gönderi kendi modülünün bileşenidir | Yeni modül kendi gönderisini getirir, akış içini bilmez |
| Kaydırmaya bağlı geçiş yok, akış "Daha fazla göster" ile uzar | Ekip sürekli kaydırma geçişlerini yorucu buldu |
| Görsel dil landing v8'den gelir: Oswald, Caveat, asit sarısı etiket, turuncu yırtık kâğıt, bant | Ekip istedi. Renkler ve şekiller `globals.css` içinde tek yerde |
| Kapaklar türe göre kodla çizilir (`GenreArt`, `Sleeve`), gerçek albüm kapağı kullanılmaz | Gerçek kapakların hakkı sahiplerinde, sanatçılarımız kurgusal |
| Keşfet'te sonuçlar Instagram gibi kare ızgara, radyo ve filtreler kenar çubuğunda | Ekip istedi, içerik öne çıkar |
| Günün Plağı rastgele veya türü seçilerek çevrilir | Ekip istedi. Seçilen tür, alışılanın dışı kuralının önüne geçer |
| 4 kısa başlangıç sorusu ve hazır demo profili | Giriş sistemi yok, ama Daily Spin ve uyum skoru tercih bilgisi istiyor |
| "Demo: yeni güne geç" düğmesi | Günde tek çevirme kuralıyla jüri ikinci kez deneyemez |
| Her modül kendi verisini LocalStorage'da tutar, Context yalnızca oynatıcıda | Modüller ortak state üzerinden birbirine bağlanmaz |
| Dördüncü animasyon amacı: `intent-state` | Dönen veya çalan plak mevcut üç amaca uymuyor |
| Dummy veri, kendi ürettiğimiz sesler, yüzü seçilmeyen serbest lisanslı fotoğraflar, SVG plak etiketleri | Seste lisans sorunu çıkmaz, gerçek kişiler kurgusal sanatçı gibi gösterilmez |
| Slogan İngilizce, özellik adları Türkçe ("Günün Plağı", "Frekans Uyumu") | Arayüz Türkçe |
| Logic `main`, ekip arkadaşının işi `development` dalında | İki kişi birbirini beklemez. Logic `model/` ve `hooks/`, arayüz `ui/` klasöründe kalır |
| Testler Node'un kendi aracıyla | Yeni paket gerektirmez, saf fonksiyonlar için yeterli |
| Uyumda eksik kriter düşer, kalanlar oranlanır | Dinleyicide enstrüman sorusu anlamsız. Aynı kural kimse enstrüman aramıyorsa da geçerli |
| Yeni paket yalnızca `lucide-react` | İkonlar için, React 19 ile uyumlu |
| Modüler monolit | Parçalar esnek bağlı kalır, anlatması kolaydır. Bu ölçekte mikroservis gereksiz |
| Next.js, React, yalnızca frontend | Backend tasarımı yok. Gerekirse ilgili modüle `server.ts` eklenir |
| Fonksiyonel programlama | Saf fonksiyonlar ve HOF kodu okunur ve yeniden kullanılır yapar |
| React Compiler | Elle `useMemo` yazmadan gereksiz render'ları azaltır, saf kod bekler |
| DRY | Tekrar önlenir, ama yalnızca benzeyen kod modülleri birbirine bağlamasın diye birleştirilmez |
| Responsive, önce mobil | Hem telefonda hem web'de verimli çalışmalı |
| Kuralları araçlar denetler | Yazılı kural zamanla unutulur, kontrol ve CI unutmaz |
| Animasyon sınıfları amacını söyler | "Amaçlı Animasyon" kriteri kodda da görünür |

## Elenenler

| Seçenek | Neden |
|---|---|
| GSAP, Motion | Yoğun scroll sahnesi beklenmiyor. React'in `<ViewTransition>` bileşeni ve CSS yeterli. Gerekirse `shared/motion` içine girer |
| Micro-frontend, Turborepo, Redux | 2 kişi ve tek uygulama için fazla, anlatımı zorlaştırır |
| `fp-ts`, HOC | Öğrenme yükü getirir. Yerine sade fonksiyon, hook ve kompozisyon |
| DURMA, ACELE ETME ve diğer konsept adayları | Ekip RESONANCE'ı seçti |
| Graphify | Küçük projede kazancı yok, kararları bu dosya tutuyor. Proje birkaç düzine dosyayı geçerse yeniden bakılır |

## Kabul edilen trade-off'lar

Şimdilik otomatik denetlenmiyor, elle bakılacak:

- 44 piksellik dokunma alanı. `shared/ui` içindeki ortak düğmeye bir kez konacak.
- `.css` dosyalarına elle yazılan `100vh` gibi değerler.
- Görünüm: 360, 768 ve 1280 piksel, yatay telefon ve %200 yazı boyutu.
- Renk kontrastı ve odak sırası.
- Birkaç satırlık küçük kopyalar.
