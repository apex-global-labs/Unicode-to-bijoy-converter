import { defineConfig } from 'vite';
import { copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

export default defineConfig({
  base: '/Unicode-to-bijoy-converter/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: 'index.html',
        about: 'about/index.html',
        privacy: 'privacy-policy/index.html',
        contact: 'contact/index.html'
      }
    }
  },
  plugins: [{
    name: 'copy-sutonnymj-font',
    closeBundle() {
      const source = resolve(process.cwd(), 'assets/SUTONNYMJ.woff2');
      const targetDir = resolve(process.cwd(), 'dist/assets');
      mkdirSync(targetDir, { recursive: true });
      copyFileSync(source, resolve(targetDir, 'SUTONNYMJ.woff2'));
    }
  }]
});
