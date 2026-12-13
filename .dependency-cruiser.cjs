// Modül sınırları. Kural ihlali `npm run boundaries` ve CI'ı kırar.
// Katman yönü: app -> modules -> shared

/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: "shared-modulleri-tanimaz",
      comment: "shared en alt katmandır; modules ve app'e bağımlı olamaz.",
      severity: "error",
      from: { path: "^src/shared/" },
      to: { path: "^src/(modules|app)/" },
    },
    {
      name: "modul-app-i-tanimaz",
      comment: "Modüller route'lardan habersizdir; birleştirme işi app'indir.",
      severity: "error",
      from: { path: "^src/modules/" },
      to: { path: "^src/app/" },
    },
    {
      name: "modul-on-kapidan-girilir",
      comment:
        "Başka bir modüle yalnızca index.ts (veya server.ts) üzerinden erişilir.",
      severity: "error",
      from: { path: "^src/modules/([^/]+)/" },
      to: {
        path: "^src/modules/[^/]+/",
        pathNot: ["^src/modules/$1/", "^src/modules/[^/]+/(index|server)\\.ts$"],
      },
    },
    {
      name: "app-on-kapidan-girer",
      comment: "Route'lar modülün iç dosyasını değil, index.ts'ini import eder.",
      severity: "error",
      from: { path: "^src/app/" },
      to: {
        path: "^src/modules/[^/]+/",
        pathNot: "^src/modules/[^/]+/(index|server)\\.ts$",
      },
    },
    {
      name: "model-saf-kalir",
      comment:
        "model/ saf fonksiyonlardan oluşur; React, Next.js, arayüz ve sunucu kodunu tanımaz.",
      severity: "error",
      from: { path: "^src/modules/[^/]+/model/" },
      to: {
        path: [
          "(^|node_modules/)(@types/)?(react|react-dom|next)(/|$)",
          "^src/modules/[^/]+/(ui/|hooks/|server\\.ts$)",
          "^src/shared/(ui|motion)/",
        ],
      },
    },
    {
      name: "animasyon-motoru-tek-yerde",
      comment:
        "Animasyon kütüphaneleri yalnızca shared/motion içinde import edilir; böylece kütüphane değişirse tek klasör değişir.",
      severity: "error",
      from: { path: "^src/", pathNot: "^src/shared/motion/" },
      to: { path: "(^|node_modules/)(motion|framer-motion|gsap|@gsap)(/|$)" },
    },
    {
      name: "dongu-yok",
      comment: "Döngüsel bağımlılık, iki parçanın aslında tek parça olduğunu gösterir.",
      severity: "error",
      from: {},
      to: { circular: true },
    },
  ],
  options: {
    doNotFollow: { path: "node_modules" },
    tsPreCompilationDeps: true, // sadece tip import'ları da sınır ihlali sayılır
    tsConfig: { fileName: "tsconfig.json" },
    enhancedResolveOptions: {
      exportsFields: ["exports"],
      conditionNames: ["import", "require", "node", "default", "types"],
    },
  },
};
