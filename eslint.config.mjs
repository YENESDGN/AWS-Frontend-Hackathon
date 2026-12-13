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
      "no-restricted-syntax": ["error", ...yerindeDegistirme],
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
