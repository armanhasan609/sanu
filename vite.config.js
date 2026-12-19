import { defineConfig } from 'vite';

export default defineConfig({
  publicDir: 'static',
  esbuild: { jsx: 'automatic' },
  build: {
    rollupOptions: {
      onwarn(warning, warn) {
        if (warning.code === 'MODULE_LEVEL_DIRECTIVE' && warning.message.includes('"use client"') && warning.id?.includes('framer-motion')) return;
        warn(warning);
      },
    },
  },
});
