# AWS Frontend Hackathon

Modüler monolit mimarisiyle kurulmuş bir Next.js uygulaması.

## Çalıştırma

Node.js 22 veya üzeri gerekir.

```bash
npm install
npm run dev      # http://localhost:3000
npm run check    # lint, tip kontrolü, modül sınırları ve kod tekrarı
npm run build
```

## Mimari

Tek uygulama, tek deploy. Kod ise birbirinden bağımsız modüllere bölünür.

```
src/
  app/            Route'lar. İş mantığı içermez, modülleri sayfada birleştirir.
  modules/
    <modül>/
      index.ts    Modülün ön kapısı. Dışarıya açılan her şey buradan çıkar.
      ui/         Bileşenler
      model/      Tipler, state ve iş kuralları (gerektiğinde)
  shared/         Modüllerin ortak kullandığı, hiçbir modülü tanımayan kod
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

**Denetim**

`npm run check` ve CI şunları hata sayar:

| Araç | Yakaladığı |
|---|---|
| ESLint | `model/` içinde yan etki, yerinde değişen veri ve sınıf; tüm kodda `sort`/`splice` ve modül seviyesinde `let` |
| ESLint (`jsx-a11y`) | Erişilebilirlik hataları: klavyeyle kullanılamayan öğe, alternatif metni olmayan görsel |
| dependency-cruiser | `model/` içinden React, Next.js veya arayüz import'u; modül sınırı ihlalleri |
| jscpd | Birebir kopyalanmış kod blokları |

`npm run duplicates:similar`, adları farklı ama yapısı aynı fonksiyonları da listeler. Sonucu hata değil, inceleme önerisidir.

React Compiler açıktır, bu yüzden `useMemo` ve `useCallback` elle yazılmaz.

### Animasyon

Bileşenler süre veya easing yazmaz, animasyonun amacını belirtir:

| Sınıf | Amaç | Örnek |
|---|---|---|
| `intent-feedback` | Geri bildirim: dokunuşun algılandı | Hover, basma |
| `intent-guidance` | Yönlendirme: sıradaki önemli şey burada | İçeriğin belirmesi |
| `intent-continuity` | Süreklilik: bu hâlâ aynı nesne | Sayfa geçişi |

Kullanım: `className="transition-colors intent-feedback"`. Hareket azaltma tercihi açık olan kullanıcılarda süreler otomatik olarak sıfıra yakın değere iner.
