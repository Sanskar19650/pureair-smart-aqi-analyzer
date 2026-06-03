import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');

  return {
    plugins: [react(), tailwindcss()],

    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },

    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },

    server: {
      hmr: process.env.DISABLE_HMR !== 'true',

      host: '0.0.0.0',
      port: process.env.PORT || 5173,

      allowedHosts: [
        'pureair-smart-aqi-analyzer.onrender.com'
      ]
    },

    build: {
      chunkSizeWarningLimit: 1500,

      rollupOptions: {
        output: {
          manualChunks: {
            reactvendor: ['react', 'react-dom'],
            router: ['react-router-dom'],
          },
        },
      },
    }
  };
});