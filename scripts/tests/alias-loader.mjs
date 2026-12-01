/**
 * Minimal module hooks so `node --test` (native TypeScript type stripping,
 * Node 22.18+/23.6+) can import project modules that use the `@/` path alias
 * and the `server-only` marker package, plus a `.tsx` transform (TypeScript's
 * transpileModule, JSX -> react-jsx) so components can be server-rendered in
 * tests. Test-only; not used by the app.
 *
 *   npm run test:unit
 */
import { registerHooks } from "node:module";
import { existsSync, readFileSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const ts = createRequire(import.meta.url)("typescript");

function resolveFile(base) {
  for (const candidate of [base, `${base}.ts`, `${base}.tsx`, path.join(base, "index.ts"), path.join(base, "index.tsx")]) {
    if (existsSync(candidate) && statSync(candidate).isFile()) return pathToFileURL(candidate).href;
  }
  return null;
}

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "server-only") {
      return { url: "data:text/javascript,export{}", shortCircuit: true };
    }
    // `next` has no "exports" map, so ESM needs the explicit file.
    if (specifier === "next/navigation" || specifier === "next/link") {
      return nextResolve(`${specifier}.js`, context);
    }
    if (specifier.startsWith("@/")) {
      const url = resolveFile(path.join(ROOT, specifier.slice(2)));
      if (url) return { url, shortCircuit: true };
    }
    // Extensionless relative imports between project TS/TSX files.
    if (
      specifier.startsWith(".") &&
      !path.extname(specifier) &&
      context.parentURL?.startsWith("file:") &&
      /\.tsx?$/.test(context.parentURL)
    ) {
      const url = resolveFile(path.resolve(path.dirname(fileURLToPath(context.parentURL)), specifier));
      if (url) return { url, shortCircuit: true };
    }
    return nextResolve(specifier, context);
  },
  load(url, context, nextLoad) {
    if (url.startsWith("file:") && url.endsWith(".tsx")) {
      const { outputText } = ts.transpileModule(readFileSync(fileURLToPath(url), "utf8"), {
        fileName: fileURLToPath(url),
        compilerOptions: {
          jsx: ts.JsxEmit.ReactJSX,
          module: ts.ModuleKind.ESNext,
          target: ts.ScriptTarget.ES2022,
        },
      });
      return { format: "module", source: outputText, shortCircuit: true };
    }
    return nextLoad(url, context);
  },
});
