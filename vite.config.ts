import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" keeps the build portable (GitHub Pages project or user site).
// public/assets holds content images, so built JS/CSS go to dist/static to avoid mixing.
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: {
    assetsDir: "static",
    chunkSizeWarningLimit: 600, // three.js alone is ~510 kB; it loads lazily with the diorama
    rollupOptions: {
      output: { manualChunks: { three: ["three"] } },
    },
  },
});
