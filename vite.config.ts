/// <reference types="vitest/config" />
import { readFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Tüm JS/CSS index.html içine gömülür (viteSingleFile): dist/index.html tek başına
// e-postayla gönderilebilir, masaüstünden çift tıklayıp internetsiz açılabilir.
// Bir sunucuda yayınlanırsa sw.js devreye girer ve uygulama ilk ziyaretten sonra
// çevrimdışı da açılır (PWA olarak yüklenebilir).
function serviceWorker(): Plugin {
  return {
    name: 'pusula-service-worker',
    apply: 'build',
    generateBundle() {
      const source = readFileSync('src/sw.js', 'utf8').replace('__BUILD_ID__', Date.now().toString(36));
      this.emitFile({ type: 'asset', fileName: 'sw.js', source });
    },
  };
}

// Sunucu adresi verilmezse uygulama sunucusuz derlenir (bkz. docs/MIMARI.md)
process.env.VITE_PUSULA_API ??= '';

export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile(), serviceWorker()],
  build: { outDir: 'dist', emptyOutDir: true },
  test: { include: ['tests/**/*.test.ts'] },
});
