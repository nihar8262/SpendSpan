import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig(({mode}) => ({
  plugins: [react()],
  define: {'process.env.NODE_ENV': JSON.stringify('production')},
  resolve: {alias: {'@': path.resolve(import.meta.dirname, 'src')}},
  build: {
    outDir: mode === 'phone' ? '../web' : '../desktop/animation',
    emptyOutDir: false,
    lib: {entry: 'src/bubble.tsx', formats: ['es'], fileName: 'bubble', cssFileName: 'bubble'},
    rollupOptions: {output: {inlineDynamicImports: true}},
  },
}));
