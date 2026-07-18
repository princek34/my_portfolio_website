import { defineConfig, splitVendorChunkPlugin } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    splitVendorChunkPlugin(),
  ],

  build: {
    target: 'esnext',

    cssCodeSplit: true,

    sourcemap: false,

    minify: 'esbuild',

    chunkSizeWarningLimit: 800,

    reportCompressedSize: true,

    modulePreload: {
      polyfill: false,
    },

    rollupOptions: {
      output: {

        manualChunks(id) {

          if (id.includes('three')) {
            return 'three'
          }

          if (id.includes('react')) {
            return 'react-vendor'
          }

          if (id.includes('node_modules')) {
            return 'vendor'
          }

        },

        entryFileNames: 'assets/js/[name]-[hash].js',

        chunkFileNames: 'assets/js/[name]-[hash].js',

        assetFileNames: ({ name }) => {

          if (/\.(png|jpg|jpeg|gif|svg|webp)$/i.test(name ?? '')) {
            return 'assets/images/[name]-[hash][extname]'
          }

          if (/\.css$/i.test(name ?? '')) {
            return 'assets/css/[name]-[hash][extname]'
          }

          return 'assets/[name]-[hash][extname]'
        },
      },
    },
  },

  server: {
    open: true,
  },
})