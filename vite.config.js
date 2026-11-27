import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

const RAIZ = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig(({ mode }) => {
  // DEV_API_PROXY (opcional, em .env.development.local) repassa /api e /media do
  // servidor de desenvolvimento para uma API já no ar, sem precisar subir o backend.
  const { DEV_API_PROXY } = loadEnv(mode, RAIZ, "");
  const proxy = DEV_API_PROXY
    ? {
        "/api": { target: DEV_API_PROXY, changeOrigin: true },
        "/media": { target: DEV_API_PROXY, changeOrigin: true },
      }
    : undefined;

  return {
    plugins: [react()],
    server: {
      port: 5173,
      open: true,
      proxy,
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            react: ["react", "react-dom", "react-router-dom"],
            data: ["@tanstack/react-query", "axios"],
            forms: ["react-hook-form", "@hookform/resolvers", "zod"],
          },
        },
      },
    },
  };
});
