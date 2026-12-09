import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
// `npm run build:single` makes one self-contained HTML file that opens from disk
export default defineConfig(({ mode }) => mode === 'single'
  ? { plugins: [react(), viteSingleFile()], publicDir: false, build: { outDir: 'dist-single' } }
  : {
      plugins: [react()],
      build: {
        rollupOptions: {
          output: {
            manualChunks: id => /node_modules\/(react|react-dom|react-router|scheduler)/.test(id) ? 'vendor' : undefined,
          },
        },
      },
    })
