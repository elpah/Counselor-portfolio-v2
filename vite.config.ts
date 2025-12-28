import { defineConfig } from "vite";
import path from "path";

export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      onwarn(warning, warn) {
        if (
          warning.message &&
          warning.message.includes('Module level directives cause errors when bundled, "use client"')
        ) {
          return;
        }
        warn(warning);
      },
    },
  },
}));
