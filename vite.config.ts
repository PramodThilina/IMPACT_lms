import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    react({
      jsxRuntime: 'automatic',
      jsxImportSource: 'react',
    }),
  ],
  optimizeDeps: {
    include: ['lucide-react'],
  },
  server: {
    watch: {
      usePolling: true,
    },
  },
});
