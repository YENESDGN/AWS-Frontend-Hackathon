# Konsept: RESONANCE

Ekibin brief'inin özeti. Teknoloji ve klasör yapısında README geçerlidir, brief'teki Vite, React Router ve `features/` düzeni kullanılmaz.

**Slogan:** Find your frequency. **Felsefe:** Discover. Connect. Create.

Bağımsız müzisyenleri, dinleyicileri ve grupları buluşturan müzik topluluğu. Amacı keşif, anlamlı bağlantı ve birlikte üretim. Spotify kopyası veya genel sosyal medya değil, tüm türlere hitap eder.

## Görsel kimlik

Konser afişi ve fanzin kolajı, landing page ile aynı dil. Dar ve kalın Oswald başlık, kaymış ikinci baskı gölgesi, yanında fırça çizgili Caveat el yazısı. Dikişli etiket düğmeler, yırtık turuncu kâğıt, noktalı baskı, bant, polaroid ve plak. Gövde metni Hanken Grotesk.

| Renk | Kod | Kullanım |
|---|---|---|
| Zemin / panel | `#100D16` / `#20162B` | Gece, altında teal ve lacivert ışık |
| Metin / soluk metin | `#FFF1D3` / `#C6B8AB` | Koyu zeminde |
| Asit sarısı | `#E2FF60` | Ana düğme ve seçili durum, üstüne koyu yazı |
| Turuncu yazı / turuncu kâğıt | `#FF8A52` / `#F46428` | El yazısı koyu zeminde, kâğıt dolgu olarak |
| Krem kâğıt / kâğıtta turuncu | `#F5E7C6` / `#A5360C` | İlan ve polaroid, üstündeki uyarı yazısı |

## Özellikler

- **P0:** responsive ana sayfa ve gezinme, Daily Spin, Discover, Frequency Match, Band Finder
- **P1:** Communities, Complete My Sound, Profiles, mini oynatıcı
- **P2 (yalnızca görsel):** mesajlaşma, gelişmiş bildirim, gerçek zamanlı ortak çalışma

**Daily Spin:** Kenarda küçük plak düğmesi, dialog, "Çevir & Keşfet". Tercih edilen türlerin dışından, bağımsız sanatçı öncelikli, daha önce çıkmamış rastgele şarkı. Takvim günü başına bir kez, LocalStorage'da saklanır. Kaydet, dinle, takip et, geçmiş. Aday kalmazsa boş durum. Cihaz sallama ve hareket sensörü yok.

**Frequency Match:** Müzisyende tür %40, enstrüman %30, konum %15, hedef %15. Dinleyicide enstrüman çıkar, kalanlar oranlanır (57,1 / 21,4 / 21,4). Yüzde, grafik, ortak türler, tamamlayıcı enstrümanlar, bağlan düğmesi. Skor hesaplanır, elle yazılmaz, yapay zekâ denmez.

**Band Finder:** İlan oluşturma; enstrüman, şehir, tür ve deneyim filtresi; açık pozisyonlar ve üyeler; uyum skoru; kaydetme; katılım isteği ve durumu.

## Kurallar

- Arayüz Türkçe, kod adları ve yorumları İngilizce.
- Çalışmayan düğme yok. Backend gerektiren şey "demo" diye açıkça işaretlenir.
- Sanatçılar kurgusaldır ve örnek veri olduğu belirtilir. Ses lisanslı olur.
