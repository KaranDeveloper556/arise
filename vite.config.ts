import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { viteSingleFile } from "vite-plugin-singlefile";
import path from "node:path";

// `npm run build:single` produces one self-contained index.html (hash routing) for static hosting.
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), ...(mode === "single" ? [viteSingleFile()] : [])],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "src") } },
  define: { __HASH_ROUTER__: JSON.stringify(mode === "single") },
  build: { outDir: mode === "single" ? "dist-single" : "dist", chunkSizeWarningLimit: 2000 },
}));
