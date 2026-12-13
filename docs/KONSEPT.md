# Konsept: RESONANCE

Ekibin brief'inin özeti. Teknoloji ve klasör yapısında README geçerlidir, brief'teki Vite, React Router ve `features/` düzeni kullanılmaz.

**Slogan:** Find your frequency. **Felsefe:** Discover. Connect. Create.

Bağımsız müzisyenleri, dinleyicileri ve grupları buluşturan müzik topluluğu. Amacı keşif, anlamlı bağlantı ve birlikte üretim. Spotify kopyası veya genel sosyal medya değil, tüm türlere hitap eder.

## Görsel kimlik

Underground müzik kültürü, vintage plak ve modern editoryal tasarım. Serif başlık, sans-serif arayüz, hafif gren, ölçülü bordo ışık. Logo: ses dalgası detaylı plak. Genel dashboard şablonu ve aşırı gradyan yok.

| Renk | Kod | Koyu zeminde kontrast |
|---|---|---|
| Ana zemin / ikincil zemin | `#100C0E` / `#23191E` | |
| Metin | `#EFE1D3` | 15,2 |
| Soluk metin | `#A69A9E` | 7,2 |
| İkincil vurgu | `#CB9BA8` | 8,1 |
| Ana vurgu (bordo) | `#872C42` | 2,3: yazı ve ikonda kullanılmaz, dolgu olur. Üstüne `#EFE1D3` yazılır (6,6) |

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
