import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const extensionDir = fileURLToPath(new URL('extension', import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [
    tailwindcss(),
    react(),
    {
      name: 'chrome-extension-unpacked-hint',
      closeBundle() {
        console.log(`\nChrome → Extensions → Load unpacked →\n  ${extensionDir}\n`)
      },
    },
  ],
  build: {
    outDir: 'extension',
    rollupOptions: {
      input: {
        popup: fileURLToPath(new URL('./index.html', import.meta.url)),
        background: fileURLToPath(
          new URL('./src/background/index.ts', import.meta.url),
        ),
      },
      output: {
        entryFileNames: (chunkInfo) =>
          chunkInfo.name === 'background'
            ? 'background.js'
            : 'assets/[name]-[hash].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',
      },
    },
  },
})
