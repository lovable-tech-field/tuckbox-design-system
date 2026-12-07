// Library build: dist/index.js (ESM), dist/index.d.ts, dist/styles.css (tokens + base + every component's CSS Module,
// with stable tb-* class names). No Tailwind anywhere: the consumer needs no CSS tooling at all.
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { scopedName } from "./build/scoped-name";
import dts from "vite-plugin-dts";
import pkg from "./package.json" with { type: "json" };

const deps = [...Object.keys(pkg.dependencies ?? {}), ...Object.keys(pkg.peerDependencies ?? {})];

export default defineConfig({
  plugins: [
    react(),
    dts({ tsconfigPath: "./tsconfig.json", include: ["src"], exclude: ["src/pages", "src/main.tsx", "src/App.tsx"], entryRoot: "src" }),
  ],
  css: { modules: { generateScopedName: scopedName } },
  publicDir: false,
  build: {
    outDir: "dist",
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: { entry: { index: "build/entry.ts" }, formats: ["es"], cssFileName: "styles" },
    rollupOptions: {
      external: (id) => deps.some((d) => id === d || id.startsWith(d + "/")) && !id.startsWith("@fontsource"),
    },
  },
});
