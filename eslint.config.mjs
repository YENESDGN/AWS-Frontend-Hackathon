import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Next.js bu eklentiyi zaten getiriyor; ayrıca kurmak ESLint 10 ile sürüm çakışması yaratır.
const a11y = nextVitals.find((config) => config.plugins?.["jsx-a11y"]).plugins[
  "jsx-a11y"
];

const yerindeDegistirme = [
  {
    selector: "CallExpression[callee.property.name=/^(sort|splice)$/]",
    message: "Veriyi yerinde değiştirir. toSorted() veya toSpliced() kullan.",
  },
  {
    selector:
      ":matches(Program, ExportNamedDeclaration) > VariableDeclaration[kind='let']",
    message: "Modül seviyesinde değişen state tutulmaz. const veya React state kullan.",
  },
];

// Desene uyan Tailwind sınıfını içeren her metni seçer.
const sinif = (desen) =>
  `:matches(Literal[value=/${desen}/], TemplateElement[value.raw=/${desen}/])`;

const responsive = [
  {
    selector: sinif(String.raw`(^|[\s:])((min-|max-)?h|(min-|max-)?w)-screen(\s|$)`),
    message: "Mobil tarayıcıda taşar. Yükseklikte min-h-dvh, genişlikte w-full kullan.",
  },
  {
    selector: sinif(
      String.raw`^(?!.*max-w-full).*(^|\s)(w|min-w|basis|size)-(\[(\d{3,}(\.\d+)?px|\d{2,}(\.\d+)?rem)\]|7[3-9]|[89]\d|\d{3,})(\s|$)`,
    ),
    message: "Telefonda taşar. w-full max-w-* kullan veya sabit genişliği md: / lg: ile ver.",
  },
  {
    selector: sinif(String.raw`(^|\s)@?max-(sm|md|lg|xl|2xl|\[[^\]]+\]):`),
    message: "Önce mobil yazılır: öneksiz sınıf telefon içindir, büyük ekranı md: ve lg: ile ekle.",
  },
  {
    selector: sinif(String.raw`(^|\s)((sm|xl|2xl)|min-\[[^\]]+\]):`),
    message: "Yalnızca md: ve lg: kırılımları kullanılır. Ara boyutlar için clamp() veya @container.",
  },
  {
    selector: sinif(
      String.raw`^(?!(?=.*focus)(?=.*pointer-coarse:)).*hover:(opacity-100|visible|block|flex|grid|inline)`,
    ),
    message:
      "Yalnızca hover'da görünen içeriğe dokunmatik ve klavyeyle ulaşılamaz. focus-* ve pointer-coarse: karşılığını da ekle.",
  },
  {
    selector: ":matches(FunctionDeclaration, VariableDeclarator)[id.name=/^(Mobile|Desktop)[A-Z]/]",
    message: "Mobil ve masaüstü için ikiz bileşen yazılmaz. Tek bileşenin düzenini CSS değiştirir.",
  },
  {
    selector: "MemberExpression[property.name=/^(innerWidth|outerWidth)$/]",
    message: "Ekran genişliği JavaScript ile ölçülmez. md:, lg: veya @container kullan.",
  },
  {
    selector: "CallExpression[callee.property.name='matchMedia'] > Literal[value=/width/]",
    message: "Ekran genişliği JavaScript ile ölçülmez. md:, lg: veya @container kullan.",
  },
];

const modelSafligi = [
  {
    selector:
      "CallExpression[callee.property.name=/^(push|pop|shift|unshift|reverse|fill|copyWithin)$/]",
    message: "model/ saf olmalı: yeni dizi döndür (spread, map, filter, toReversed).",
  },
  {
    selector: "AssignmentExpression[left.type='MemberExpression']",
    message: "model/ saf olmalı: nesneyi değiştirme, yenisini döndür ({ ...eski, alan }).",
  },
  {
    selector: "UpdateExpression[argument.type='MemberExpression']",
    message: "model/ saf olmalı: nesneyi değiştirme, yenisini döndür ({ ...eski, alan }).",
  },
  {
    selector: "NewExpression[callee.name='Date'][arguments.length=0]",
    message: "model/ saf olmalı: şimdiki zamanı parametre olarak al.",
  },
  {
    selector: ":matches(ClassDeclaration, ClassExpression)",
    message: "model/ içinde sınıf yerine tip ve saf fonksiyon kullan.",
  },
];

const parametreOlarakAl = "model/ saf olmalı: bu değeri parametre olarak al.";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      ...a11y.flatConfigs.strict.rules,
      "no-restricted-syntax": ["error", ...yerindeDegistirme, ...responsive],
    },
  },
  {
    files: ["src/modules/*/model/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-syntax": ["error", ...yerindeDegistirme, ...modelSafligi],
      "no-restricted-properties": [
        "error",
        { object: "Math", property: "random", message: parametreOlarakAl },
        { object: "Date", property: "now", message: parametreOlarakAl },
        { object: "performance", property: "now", message: parametreOlarakAl },
        { object: "crypto", property: "randomUUID", message: parametreOlarakAl },
      ],
      "no-restricted-globals": [
        "error",
        ...["fetch", "window", "document", "navigator", "localStorage", "sessionStorage"].map(
          (name) => ({
            name,
            message: "model/ saf olmalı: yan etkiyi hook'a, olay işleyiciye veya server.ts'e taşı.",
          }),
        ),
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    ".claude/**",
  ]),
]);

export default eslintConfig;
