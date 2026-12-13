# Product

<!-- impeccable:product-schema 1 -->

> Durum (2026-12-13): Proje konusu henüz seçilmedi. Aşağıda yalnızca kesinleşen bilgiler var; "Açık karar" yazan satırlar konu seçilince doldurulacak.

## Platform

web

## Users

Açık karar: birincil kullanıcı, bulunduğu durum ve yapmak istediği iş. Şu an doğrudan görüşülebilecek bir kullanıcı grubu yok.

## Product Purpose

AWS Frontend Hackathon için hazırlanan bir proje. Teslimat, ürünü anlatan bir landing page ve ana iş akışını gösteren çalışan bir demo.

Açık karar: ürünün ne yaptığı ve hangi sorunu çözdüğü.

## Positioning

Açık karar: konuyla birlikte belirlenecek.

## Operating Context

- Teslime kalan süre 4 saat (2026-12-13'te bildirildi).
- Erişilebilirlik puanlanan bir ölçüt. Diğer jüri ölçütleri bilinmiyor.

## Capabilities and Constraints

- AWS üzerinde yayınlamak zorunlu ve yeterli; ürünün içinde ayrıca bir AWS servisi kullanmak gerekmiyor.
- Açık karar: hangi AWS barındırma servisinin kullanılacağı.
- Arayüz dili Türkçe (`src/app/layout.tsx`, `lang="tr"`).
- Kod tabanı: Next.js 16, React 19, Tailwind CSS 4. Katman yönü `app -> modules -> shared`; sınırlar `npm run boundaries` ile denetlenir.
- Hareket yalnızca dört amaçla kullanılır: geri bildirim, yönlendirme, süreklilik, durum. Bu dördüne uymayan animasyon eklenmez (`src/shared/motion/motion.css`).

## Evidence on Hand

Henüz gerçek içerik, veri, kullanıcı yorumu, ekran görüntüsü, logo ya da ürün adı yok. Bunlar uydurulmaz; gerekirse örnek veri olduğu açıkça yazılır.

## Product Principles

Açık karar: konu seçilince yazılacak.

## Accessibility & Inclusion

Erişilebilirlik hackathon'da puanlanıyor. Kuralların belirli bir standart isteyip istemediği bilinmiyor.

Varsayım (onaylanmadı): hedef WCAG 2.2 AA. `prefers-reduced-motion` desteği `src/shared/motion/motion.css` içinde hazır.
