// Lets node run the app's TypeScript directly: "@/x" means src/x, and imports may leave out ".ts".
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath } from "node:url";

const src = new URL("../src/", import.meta.url);

registerHooks({
  resolve(specifier, context, next) {
    const url = specifier.startsWith("@/")
      ? new URL(specifier.slice(2), src)
      : specifier.startsWith(".") && context.parentURL ? new URL(specifier, context.parentURL) : null;
    if (url) {
      for (const ext of [".ts", ".tsx"]) if (existsSync(fileURLToPath(url) + ext)) return next(url.href + ext, context);
    }
    return next(specifier, context);
  },
});
