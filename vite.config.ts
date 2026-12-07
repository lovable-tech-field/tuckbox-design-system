// Showcase app (dev server + static build used for screenshots). Not part of the published package.
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { scopedName } from "./build/scoped-name";

export default defineConfig({
  plugins: [react()],
  css: { modules: { generateScopedName: scopedName } },
  build: { outDir: "showcase-dist", emptyOutDir: true },
  preview: { port: 4174, strictPort: true },
});
