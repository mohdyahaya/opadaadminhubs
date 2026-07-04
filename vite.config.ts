import { defineConfig, loadEnv } from 'vite';
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const port = Number(env.PORT) || 3000;
  const basePath = env.BASE_PATH || '/';

  return {
    base: basePath,
    plugins: [
      react(),
      tailwindcss()
    ],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
        // 🌟 ADD THIS LINE BELOW TO FIX THE IMAGE RESOLUTION ERROR:
        "@assets": path.resolve(__dirname, "./src/assets"),
      },
    },
    server: {
      port: port,
      host: '0.0.0.0'
    }
  };
});
