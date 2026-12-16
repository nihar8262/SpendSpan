import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
export default defineConfig({plugins:[react()],define:{'process.env.NODE_ENV':JSON.stringify('production')},resolve:{alias:{'@':path.resolve(import.meta.dirname,'src')}},build:{outDir:'../desktop/animation',emptyOutDir:false,lib:{entry:'src/main.tsx',formats:['es'],fileName:'intro',cssFileName:'intro'}}});
