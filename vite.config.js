import { defineConfig } from 'vite';
export default defineConfig({
  base:'/Unicode-to-bijoy-converter/',
  build:{outDir:'dist',emptyOutDir:true,rollupOptions:{input:{main:'index.html',about:'about/index.html',privacy:'privacy-policy/index.html',contact:'contact/index.html'}}}
});
