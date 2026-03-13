import { defineConfig } from 'vite';
import { resolve } from 'path';

const FRONTEND_PORT = Number(process.env.CONDUCTOR_PORT) || 3000;
const BACKEND_PORT = process.env.CONDUCTOR_PORT ? FRONTEND_PORT + 1 : 4000;
const backendHttp = `http://localhost:${BACKEND_PORT}`;
const backendWs = `ws://localhost:${BACKEND_PORT}`;

export default defineConfig({
  root: 'src',
  publicDir: resolve(__dirname, 'public'),
  base: './',  // Use relative paths for self-hosted embedding
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    // IIFE keeps the bundle easy to embed in external hosts.
    modulePreload: false,
    rollupOptions: {
      input: {
        editor: resolve(__dirname, 'src/index.html'),
      },
      output: {
        // Keep filenames predictable for external embedding
        entryFileNames: 'assets/[name].js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/[name].[ext]',
        // Use IIFE format for broad runtime compatibility
        format: 'iife',
        // Ensure window.proof is accessible globally
        name: 'ProofEditor',
        inlineDynamicImports: true
      }
    },
  },
  server: {
    port: FRONTEND_PORT,
    strictPort: true,  // Fail if port in use instead of auto-incrementing
    open: false,
    host: 'localhost',
    proxy: {
      '/assets': {
        target: backendHttp,
        changeOrigin: true,
      },
      '/api': {
        target: backendHttp,
        changeOrigin: true,
      },
      '/d': {
        target: backendHttp,
        changeOrigin: true,
      },
      '/new': {
        target: backendHttp,
        changeOrigin: true,
      },
      '/get-started': {
        target: backendHttp,
        changeOrigin: true,
      },
      '/agent-docs': {
        target: backendHttp,
        changeOrigin: true,
      },
      '/open': {
        target: backendHttp,
        changeOrigin: true,
      },
      '/logout': {
        target: backendHttp,
        changeOrigin: true,
      },
      '/proof.SKILL.md': {
        target: backendHttp,
        changeOrigin: true,
      },
      '/snapshots': {
        target: backendHttp,
        changeOrigin: true,
      },
      '/ws': {
        target: backendWs,
        ws: true,
      },
    },
  },
});
