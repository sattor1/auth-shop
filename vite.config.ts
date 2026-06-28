import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import svgr from 'vite-plugin-svgr';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), svgr(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './'),
      '@ui': path.resolve(__dirname, './src/components/ui/index.ts'),
      '@shared': path.resolve(__dirname, './src/shared/index.ts'),
      '@pages': path.resolve(__dirname, './src/pages'),
    },
  },
});
