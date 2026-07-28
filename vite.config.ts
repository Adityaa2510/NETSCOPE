import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteStaticCopy } from 'vite-plugin-static-copy';
import { fileURLToPath } from 'node:url';

const r = (path: string) => fileURLToPath(new URL(path, import.meta.url));

// NetScope is built as three independent bundles that Manifest V3 wires
// together:
//   1. background   -> a module-type service worker (no DOM, chrome.* only)
//   2. devtools      -> the tiny script that registers the DevTools panel
//   3. panel + popup -> the actual React applications (DOM, Tailwind, etc.)
//
// Each is a separate Rollup entry so the service worker never accidentally
// pulls in React, and the DevTools bootstrap script stays a few lines long.
export default defineConfig({
  plugins: [
    react(),
    viteStaticCopy({
      targets: [
        { src: 'public/manifest.json', dest: '.' },
        { src: 'public/icons', dest: '.' },
      ],
    }),
  ],
  resolve: {
    alias: {
      '@': r('./src'),
    },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'esnext',
    rollupOptions: {
      input: {
        background: r('./src/background/service-worker.ts'),
        devtools: r('./devtools.html'),
        panel: r('./panel.html'),
        popup: r('./popup.html'),
      },
      output: {
        // Fixed, predictable file names (no hashes) so manifest.json can
        // reference them directly instead of us post-processing paths.
        entryFileNames: (chunk) => `assets/${chunk.name}.js`,
        chunkFileNames: 'assets/chunk-[hash].js',
        assetFileNames: 'assets/[name][extname]',
      },
    },
  },
});
