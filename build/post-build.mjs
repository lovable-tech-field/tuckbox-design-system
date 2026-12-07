// After the library build: ship the raw token stylesheet, the Tailwind bridge, fonts and the Tailwind v3 preset.
import { copyFileSync, existsSync } from "node:fs";
copyFileSync("src/styles/tokens.css", "dist/theme.css");
copyFileSync("src/styles/tailwind-theme.css", "dist/tailwind-theme.css");
copyFileSync("src/styles/fonts.css", "dist/fonts.css");
copyFileSync("tailwind.preset.js", "dist/tailwind.preset.js");
for (const f of ["dist/index.js", "dist/index.d.ts", "dist/styles.css", "dist/theme.css", "dist/fonts.css", "dist/tailwind-theme.css"]) {
  if (!existsSync(f)) { console.error(`post-build: missing ${f}`); process.exit(1); }
}
console.log("post-build: theme.css, tailwind-theme.css, fonts.css, tailwind.preset.js copied");
