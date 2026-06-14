// vite.config.ts
// Vite configuration incorporating dev server /api proxy to target the Express secure server, and rollup-plugin-visualizer for bundle mapping audits.

import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig({
  plugins: [
    react(), 
    tailwindcss(),
    visualizer({
      open: false, // Disabled to prevent build failures or hangs in headless CI/CD environments (like Vercel)
      filename: 'dist/bundle-analysis.html',
      gzipSize: true,
      brotliSize: true
    })
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
        secure: false
      }
    }
  }
});
