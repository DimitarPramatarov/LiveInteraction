import { defineConfig } from 'vite';

const hostUrl = 'http://localhost:5080';

export default defineConfig({
  appType: 'mpa',
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      '/hubs': { target: hostUrl, ws: true },
    },
  },
  build: {
    outDir: '../LiveInteraction.Host/wwwroot',
    emptyOutDir: true,
    rollupOptions: {
      input: ['index.html', 'genesis/index.html'],
    },
  },
});
