import { defineConfig } from 'vite';

export default defineConfig({
  root: 'src',
  publicDir: '../public',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    sourcemap: false,
    minify: 'esbuild',
    rollupOptions: {
      output: {
        manualChunks: {
          d3: ['d3'],
          topojson: ['topojson-client'],
        },
      },
    },
  },
  server: {
    port: 3000,
    open: true,
  },
});
