# Kararlar

Neyi neden seçtiğimizin kaydı. Kurallar [README](../README.md), güncel durum [CLAUDE.md](../CLAUDE.md) içindedir, burada tekrarlanmaz.

## Açık konular

| Konu | Not |
|---|---|
| Ses dosyaları | Henüz yok. Şarkılarda `audioSrc` boş, oynatıcı bu dosyaları bekliyor |
| Referans görsel | Brief'te anılıyor, henüz elimize ulaşmadı |
| Teslim saati | `PRODUCT.md` 11:05'te 4 saat kaldığını yazıyor, yani 15:05 civarı. Teyit edilmedi |
| Erişilebilirlik puanı | `PRODUCT.md` puanlandığını yazıyor. Teyit edilmedi |
| AWS servisi | Öneri Amplify: Git'ten deploy ve önizleme var, Next.js 16.2 ve üzerini tavsiye ediyor. Denenmedi. AWS hesabı ve AWS CLI gerekiyor |

## Alınan kararlar

| Karar | Neden |
|---|---|
| Konsept: RESONANCE | Ekip seçti. Özeti [KONSEPT.md](KONSEPT.md) dosyasında |
| Kapsam: landing, Daily Spin, Discover, Frequency Match. Yetişirse Band Finder | Brief'in tamamına süre yetmez. Bitmeyen sayfa menüde görünmez |
| Modüller: `landing`, `catalog`, `profile`, `daily-spin`, `match`, `player`, yetişirse `band-finder` | `catalog` sanatçı, şarkı ve Discover'ı; `profile` tercih, kayıt ve takibi tutar |
| `/` landing page, uygulama Discover ile açılır, ayrı dashboard yok | Jüri landing page bekliyor |
| 4 kısa başlangıç sorusu ve hazır demo profili | Giriş sistemi yok, ama Daily Spin ve uyum skoru tercih bilgisi istiyor |
| "Demo: yeni güne geç" düğmesi | Günde tek çevirme kuralıyla jüri ikinci kez deneyemez |
| Her modül kendi verisini LocalStorage'da tutar, Context yalnızca oynatıcıda | Modüller ortak state üzerinden birbirine bağlanmaz |
| Dördüncü animasyon amacı: `intent-state` | Dönen veya çalan plak mevcut üç amaca uymuyor |
| CC0 sesler, yüzü seçilmeyen serbest lisanslı fotoğraflar, SVG plak etiketleri | Gerçek kişiler kurgusal sanatçı gibi gösterilmez |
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
