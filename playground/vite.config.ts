import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { resolve } from "path";

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      // 当在 playground 中 import "@htper/ui" 时，
      // 实际指向的是本地源码，而不是 npm 包 entry
      "@htper/ui": resolve(__dirname, "../packages/ui/src")
    }
  }
});



