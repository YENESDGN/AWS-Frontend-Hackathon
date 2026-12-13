// Teaches Node's built-in test runner the "@/" alias and extensionless imports used in src/.
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath } from "node:url";

const src = new URL("../src/", import.meta.url);

registerHooks({
  resolve(specifier, context, nextResolve) {
    const isAlias = specifier.startsWith("@/");
    if (!isAlias && !specifier.startsWith(".")) return nextResolve(specifier, context);
    const target = isAlias ? new URL(specifier.slice(2), src) : new URL(specifier, context.parentURL);
    const file = [".ts", "/index.ts"]
      .map((suffix) => target.href + suffix)
      .find((href) => existsSync(fileURLToPath(href)));
    return nextResolve(file ?? target.href, context);
  },
});
