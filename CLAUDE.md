# Bağlam haritası

Otomatik yüklenen tek dosya budur. Aşağıdaki dosyaları yalnızca iş gerektirince, gereken başlığı okuyacak kadar aç. `@` ile dosya bağlama, 45 satırı geçme.

## Proje

- Hackathon, 2 kişi, yalnızca frontend, arayüz Türkçe. AWS'de yayın zorunlu.
- Next.js 16 (App Router), React 19, Tailwind 4, TypeScript. Modüler monolit, fonksiyonel, DRY, önce mobil.
- Puanlanan: özenli ilk izlenim, amaçlı animasyon, özgün yorum, mimari farkındalık. Erişilebilirlik de olabilir, teyit edilmedi.

## Durum (2026-12-13)

- Hazır: iskelet, denetimler, CI, bütün modüllerin mantığı ve testleri. `feature/bercin` (landing v8 ve ana sayfa) `main`'e birleştirildi.
- İş bölümü: Band Finder, Communities, Duets, Music Player, Günün Plağı ve ortak temel YENESDGN'de. Landing ve ana sayfa ekip arkadaşında.
- Arayüz: `/` landing, demo girişi `/ana-sayfa`'yı açar. `/gunun-plagi`, `/grup-bul`, `/duet`, `/topluluklar` ve mini oynatıcı landing'in afiş tarzında. Ayrı Keşfet sayfası silindi, keşif ana sayfada. Yok: Frekans Uyumu ekranı (mantığı hazır), başlangıç soruları.
- Sıradaki: Faz 7 (yayın ve teslim). Faz onaysız kapanmaz, sonraki faza onaysız geçilmez.
- Paralel: boş iskeletle AWS deploy denemesi, henüz yapılmadı.
- Ekipten bekleniyor: referans görsel, AWS hesabı, teslim saati teyidi (15:05 civarı görünüyor).

## Ne lazımsa nerede

| Ne zaman | Oku |
|---|---|
| Faza başlarken ve faz kapatırken | `PLAN.md` → ilgili faz, "Faz sonu değerlendirmesi" |
| Kod, bileşen, animasyon veya responsive düzen yazmadan önce | `README.md` → ilgili başlık |
| Araç, kütüphane, mimari veya konsept önermeden önce | `docs/KARARLAR.md` (açık konular, nedenler, elenenler) |
| Özellik, metin veya tasarım yazmadan önce | `docs/KONSEPT.md`, `PRODUCT.md` |
| Next.js API'si kullanmadan önce (bu sürüm bildiğinden farklı) | `node_modules/next/dist/docs/` → ilgili rehber |
| `npm run check` hata verince | `eslint.config.mjs`, `.dependency-cruiser.cjs` |

## Kod nerede

- `src/app/` route'lar, `globals.css` token'lar ve afiş tarzı sınıfları (`halftone`, `stitched`, `brush`, `tape`, `torn`)
- `src/modules/<modül>/` `index.ts` ön kapı, `ui/` bileşen, `hooks/` React bağlantısı, `model/` saf fonksiyon ve testi
- `src/shared/` ortak kod, `motion/motion.css` `intent-*` sınıfları

## Çalışma kuralları

- Ekip karar vermeden paket, backend, veritabanı veya global state ekleme.
- Denetimi gevşeterek hata çözme, kodu düzelt.
- Bitirmeden `npm run check` ve `npm run build` çalıştır.
- Durum değişince yukarıdaki Durum bölümünü, karar verilince `docs/KARARLAR.md` dosyasını güncelle. Eskiyen satırı değiştir, altına ekleme. Ekibin vermediği kararı "Açık konular"a öneri diye yaz.
