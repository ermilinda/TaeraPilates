import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      // links.html is its own small page, served at /links (the QR code target).
      input: ['index.html', 'links.html'],
    },
  },
});
