import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "path";

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    // Single CSS-only bundle. The CSS input is a JS entry that imports it
    // so Vite emits the bundled stylesheet under dist/ without triggering
    // the "CSS file as rollup input with cssCodeSplit:false" error.
    cssCodeSplit: false,
    rollupOptions: {
      input: resolve("./assets/css/tailwind-entry.js"),
      output: {
        entryFileNames: "style.css",
        assetFileNames: "style.css",
      },
    },
  },
});
