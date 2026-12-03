import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: resolve(import.meta.dirname, 'src/index.ts'),
      name: 'SmoothVuebar',
      formats: ['es', 'cjs'],
      fileName: (format) => `smooth-vuebar.${format === 'es' ? 'js' : 'cjs'}`,
    },
    rollupOptions: {
      external: ['vue', 'smooth-scrollbar'],
      output: {
        exports: 'named',
      },
    },
  },
})
