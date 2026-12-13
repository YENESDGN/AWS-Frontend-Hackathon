# Uygulama planı

Discover, Music Player, Band Finder, Duets ve Communities için fazlar. Kurallar [README](README.md), kararların nedenleri [docs/KARARLAR.md](docs/KARARLAR.md), özelliklerin içeriği [docs/KONSEPT.md](docs/KONSEPT.md) dosyasındadır.

## Nasıl ilerliyoruz

1. Her fazın sonunda [değerlendirme](#faz-sonu-değerlendirmesi) yapılır ve sonucu [kayda](#değerlendirme-kaydı) yazılır.
2. Onay gelmeden sonraki faza geçilmez. Onaylanan faz tek commit olur.
3. Değerlendirmede çıkan düzeltme, sonraki fazdan önce yapılır.
4. Süre biterse sondaki fazdan vazgeçilir. Yarım kalan sayfa menüye konmaz.

## Fazlar

Saatler, teslimin 15:05 olduğu varsayımına göredir. Teslim saati teyit edilmedi.

| Faz | İş | Süre | En geç |
|---|---|---|---|
| 0 | Ortak temel | 20 dk | 13:15 |
| 1 | Discover | 20 dk | 13:35 |
| 2 | Music Player | 15 dk | 13:50 |
| 3 | Band Finder | 20 dk | 14:10 |
| 4 | Duets: backtrack | 15 dk | 14:25 |
| 5 | Duets: canlı partisyon | 15 dk | 14:40 |
| 6 | Communities | 15 dk | Yalnızca önceki fazlar erken biterse |
| 7 | Birleştirme ve teslim | 25 dk | 15:05 |

**Paralel iş, AWS yayını:** Yayın zorunlu ve henüz hiç denenmedi, planın en büyük riski bu. Faz 0 biter bitmez boş uygulamayla denenmeli. AWS hesabı gerekiyor, kimin yapacağı belli değil.

### Faz 0: Ortak temel

- `globals.css`: konseptteki renkler ve yazı tipleri token olur. Bordo yalnızca dolgu rengidir.
- Yazı tipi: serif başlık, sans-serif arayüz. `ğ ş ı İ` için `latin-ext` alt kümesi yüklenir.
- `motion.css`: dördüncü amaç `intent-state` eklenir (dönen plak). Hareket azaltma açıkken plak tamamen durur. Mevcut 1 ms yöntemi sonsuz animasyonda titreme yapar.
- `shared/ui`: düğme (en az 44 piksel), seçim alanı, SVG plak. Üçünü de birden fazla modül kullanacak.
- `src/app/(app)/layout.tsx`: menü ve uygulama çerçevesi. Menü tek bir listeden oluşur.
- `lucide-react` kurulur.

**Bitti sayılır:** Örnek sayfada düğme, seçim alanı ve plak 360, 768 ve 1280 pikselde doğru görünür. Ekip arkadaşı `main`'i kendi dalına alabilir.

### Faz 1: Discover

`catalog/ui`, route `/kesfet`. Veri ve filtreler hazır, hesap yazılmaz.

- Arama, tür ve şehir filtresi (`filterArtists`), boş sonuç durumu.
- "Yeraltı radarı" (`undergroundRadar`) ve "Yeni çıkanlar" (`newReleases`).
- Şarkı kaydetme ve sanatçı takibi (`useLibrary`).
- Örnek veri notu. Oynat düğmesi henüz yok, Faz 2'de gelir.

**Bitti sayılır:** "isik" araması "ışık" içeren adları bulur, kayıt ve takip sayfa yenilenince durur, filtreler yalnızca klavyeyle kullanılabilir.

### Faz 2: Music Player

Yeni modül: `player`.

- Dummy ses: `scripts/` altındaki betik her tür için kısa bir döngü üretir, şarkılar `audioSrc` ile bunları paylaşır.
- `player` hiçbir modülü tanımaz, kendi `Track` tipini alır. `Song → Track` dönüşümünü `catalog` yapar. Tersi döngüsel bağımlılık olur.
- Context uygulama çerçevesinde durur. Aynı anda tek ses çalar ve sayfa değişince kesilmez.
- Mini oynatıcı: oynat, duraklat, ilerleme, dönen plak. Discover'a oynat düğmesi eklenir.

**Bitti sayılır:** Discover'da başlayan şarkı başka sayfaya geçince sürer, ikinci şarkı birinciyi durdurur, ses yüklenmezse kullanıcı bunu görür.

### Faz 3: Band Finder

Yeni modül: `band-finder`, route `/grup-bul`.

- Dummy ilanlar: grup, üyeler, açık pozisyonlar, şehir, tür, deneyim.
- Enstrüman, şehir, tür ve deneyim filtresi.
- Uyum skoru `match` modülündeki `scoreMatch` ile hesaplanır, yeni formül yazılmaz. `match/index.ts` bu fonksiyonu dışarı açar. `band-finder/model` onu parametre olarak alır, böylece testler başka modülün arayüzünü yüklemez.
- Katılım isteği ve durumu LocalStorage'da durur, "demo" diye işaretlenir.
- Profil yoksa "Demo profille dene" düğmesi çıkar (`startDemo`).
- Süre kalırsa: ilan oluşturma ve ilan kaydetme.

**Bitti sayılır:** Profil değişince skorlar değişir, filtre ve sıralama testlidir, istek gönderilip geri alınabilir.

### Duets hakkında

İki kişi aynı anda, canlı düet yapar ve ekranda kendilerine verilen partisyonu okur. Her düet iki ayrı dosyadan oluşur:

| Dosya | İçerik | Faz |
|---|---|---|
| Backtrack | İki kişinin üstüne çaldığı altyapı sesi | 4 |
| Partisyon | Hangi saniyede kimin ne çalacağı veya söyleyeceği | 5 |

İkisi birleştirilmez: ortak kayıt, miks ve mikrofon yok.

**Varsayım, onay bekliyor:** İki kişi aynı ekranın karşısındadır. Farklı cihazlardan canlı düet için sunucu gerekir, proje ise yalnızca frontend.

### Faz 4: Duets, backtrack

Yeni modül: `duet`, route `/duet`.

- Üç dummy düet: ad, tür, süre, iki rol (örneğin vokal ve gitar).
- Backtrack sesleri Faz 2'deki betikle üretilir ve `player` üzerinden çalar. Ayrı bir ses altyapısı yazılmaz.
- Düet seçme, rollerin iki kişiye dağıtılması, geri sayım, oynat, duraklat, başa al.
- Sayfadan çıkınca backtrack durur. Next.js eski sayfayı gizli olarak açık tuttuğu için bu açıkça yazılır.

**Bitti sayılır:** İki kişi rolünü seçer, geri sayımdan sonra backtrack baştan sona çalar, sayfadan çıkınca susar.

### Faz 5: Duets, canlı partisyon

- Partisyon verisi backtrack'ten ayrı dosyada durur: rol, başlangıç, bitiş, metin veya akor.
- Saf fonksiyon: partisyon ve geçen süre girer, her rol için "şimdi", "sırada" veya "bekle" çıkar. Sınır anları test edilir.
- İki panel: telefonda üst üste, `md:` ve üstünde yan yana. Sıra kimdeyse paneli öne çıkar, ikisi birlikteyse iki panel de yanar.
- Durum yalnızca renkle anlatılmaz, yazıyla da belirtilir.

**Bitti sayılır:** İki kişi ekrana bakarak düeti baştan sona çalabilir, vurgu sesle uyumludur, duraklatıp devam edince kaymaz.

### Faz 6: Communities

Yeni modül: `community`, route `/topluluklar`.

- Türe göre dummy topluluklar, filtre, katıl ve ayrıl (LocalStorage, "demo" işaretli).
- Paylaşım, yorum ve mesajlaşma yok.

**Bitti sayılır:** Katılım sayfa yenilenince durur, çalışmayan düğme yoktur.

### Faz 7: Birleştirme ve teslim

- `development` ile birleştirme, menüde yalnızca biten sayfalar.
- AWS yayını, yayındaki adreste telefon ve bilgisayarla baştan sona deneme.
- Jüri akışının provası: ana sayfa, Discover, oynatıcı, Band Finder, Duets.

## Faz sonu değerlendirmesi

Önce `npm run check` ve `npm run build` geçer. Sonra şu sorular yanıtlanır:

| Paradigma | Soru | Nasıl bakılır |
|---|---|---|
| Modüler monolit | Modüle yalnızca `index.ts` üzerinden mi giriliyor, bağımlılık tek yönlü mü? | `npm run boundaries` |
| Fonksiyonel | Hesaplar `model/` içinde saf ve testli mi, yan etki yalnızca hook ve olay işleyicide mi? | ESLint, `npm test`, kod okuma |
| DRY | Aynı kural veya değer iki yerde mi, ortak sanılan kod gerçekten ortak mı? | `npm run duplicates:similar`, kod okuma |
| Responsive | 360, 768 ve 1280 pikselde ve yatay telefonda taşma var mı? | Tarayıcıda gözle |
| Amaçlı animasyon | Her hareketin bir `intent-*` amacı var mı, hareket azaltma açıkken sayfa sakin mi? | Kod okuma, tarayıcı |
| Erişilebilirlik | Klavyeyle kullanılıyor mu, odak görünüyor mu, kontrast yeterli mi? | Tarayıcıda klavyeyle |
| Dürüst arayüz | Çalışmayan düğme var mı, dummy veri belirtilmiş mi? | Gözle |

Değerlendirme üç satırla biter: ne çalışıyor, ne eksik kaldı, sonraki fazda ne değişiyor.

## Değerlendirme kaydı

| Faz | Sonuç | Eksik kalan veya değişen |
|---|---|---|
| 0 | Tamam | Token'lar, yazı tipi, düğme, seçim alanı, plak, menü, `intent-state` hazır. AWS yayını denenmedi |
| 1 | Tamam | `/kesfet`: ortada sürüklenen radyo düğmeli ve sesli frekans ayarı, arama, şehir, karışık akış, kaydet ve takip. Değişen: sanatçı ve şarkılar tek rastgele akışta, radar ve yeni çıkanlar sıralama seçeneği. Tarayıcıda 320-1280 piksel denendi |
| 2 | Tamam | Mini oynatıcı, `Dinle` düğmeleri, türe göre 20 sn demo döngüleri (`npm run audio`), `intent-state`. Şarkı çalarken frekans ayarlanırsa şarkı durur ve sonra devam eder. Ses kulakla ve gerçek telefonda denenmedi |
| 3 | Tamam | `/grup-bul`: 8 demo ilan, dört filtre, `scoreMatch` ile uyum, boş koltuklu kadro, katılım isteği ve ilan kaydetme. İlan oluşturma yapılmadı. Gerçek telefonda denenmedi |
| 4 | Tamam | `/duet`: üç demo düet, rol dağıtımı, ses içinde dört vuruşluk sayım, akor ve ölçü takibi, duraklat, başa al. Sayfadan çıkınca susar. Arayüz bilerek sade. İki kişiyle ve gerçek telefonda denenmedi |
| 5 | Tamam | Her düette vokal rolü, ayrı dosyada partisyon (`model/parts.ts`), iki panel: şimdi sen, hazırlan, bekle. Mini oynatıcı bu sayfada gizli. İki kişiyle ve gerçek telefonda denenmedi |
| 6 | Tamam | `/topluluklar`: tür başına bir demo topluluk, tür ve Katıldıklarım filtresi, katıl ve ayrıl. Paylaşım ve mesajlaşma yok |
| 7 | Sürüyor | `feature/bercin` birleşti, bütün sayfalar landing tarzına geçti, ana sayfa ekip arkadaşının keşif sayfası oldu, Faz 1'in `/kesfet` sayfası silindi, demo girişi eklendi. AWS yayını ve gerçek telefonda deneme yapılmadı |

## Ekip arkadaşıyla ortak dosyalar

Çakışma çıkmasın diye bu dosyaları Faz 0'da biz yazarız, sonrasında değiştiren haber verir:

- `src/app/globals.css`, `src/app/layout.tsx`, `src/app/(app)/layout.tsx` ve menü listesi
- `src/shared/ui/`, `src/shared/motion/motion.css`
- `src/modules/match/index.ts` (Faz 3'te tek satır eklenir)
