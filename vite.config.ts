import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { tanstackRouter } from '@tanstack/router-plugin/vite';
import tailwindcss from '@tailwindcss/vite';
import { visualizer } from 'rollup-plugin-visualizer';
import viteCompression from 'vite-plugin-compression';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tanstackRouter({
      autoCodeSplitting: true,
    }),
    react({
      babel: {
        plugins: ['babel-plugin-react-compiler'],
      },
    }),
    tailwindcss(),
    // Gzip compression
    viteCompression({
      verbose: true,
      disable: false,
      threshold: 10240, // Only compress files larger than 10kb
      algorithm: 'gzip',
      ext: '.gz',
    }),
    // Brotli compression (even better than gzip)
    viteCompression({
      verbose: true,
      disable: false,
      threshold: 10240,
      algorithm: 'brotliCompress',
      ext: '.br',
    }),
    // Bundle analyzer - run with ANALYZE=true yarn build
    process.env.ANALYZE
      ? visualizer({
          open: true,
          gzipSize: true,
          brotliSize: true,
          filename: './dist/stats.html',
        })
      : undefined,
  ].filter(Boolean),

  resolve: {
    alias: {
      '@': '/src',
    },
  },

  build: {
    // Target modern browsers for smaller bundles
    target: 'es2022',

    // Increase chunk size warning limit (500kb)
    chunkSizeWarningLimit: 500,

    // Enable minification
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true, // Remove console.log in production
        drop_debugger: true,
        pure_funcs: ['console.log', 'console.info', 'console.debug'],
      },
      format: {
        comments: false, // Remove comments
      },
    },

    // Optimize CSS
    cssMinify: 'lightningcss',

    rollupOptions: {
      output: {
        // Manual chunk splitting strategy - optimized to prevent circular dependencies
        manualChunks: (id) => {
          if (id.includes('node_modules')) {
            // 1. Charts library (largest, most isolated)
            // Split first to avoid being bundled with other vendors
            if (id.includes('echarts')) {
              return 'charts-vendor';
            }

            // 2. Form libraries (zod + react-hook-form)
            // These are feature-specific and won't create circular deps
            if (
              id.includes('react-hook-form') ||
              id.includes('zod') ||
              id.includes('@hookform/resolvers')
            ) {
              return 'form-vendor';
            }

            // 3. TanStack ecosystem (router + query + devtools)
            // Keep these together as they're tightly coupled
            if (id.includes('@tanstack')) {
              return 'tanstack-vendor';
            }

            // 4. Core React and ALL React-related packages
            // This must catch React core, React plugins, and anything that depends on React
            // to prevent circular dependencies
            if (
              // Core React packages
              id.match(/\/node_modules\/react\//) ||
              id.match(/\/node_modules\/react-dom\//) ||
              id.match(/\/node_modules\/react$/) ||
              id.match(/\/node_modules\/react-dom$/) ||
              // React plugins and extensions (react-*, @react-*, etc.)
              id.match(/\/node_modules\/react-[^/]+\//) ||
              id.match(/\/node_modules\/@react-[^/]+\//) ||
              // Scheduler (React dependency)
              id.includes('/scheduler/')
            ) {
              return 'react-vendor';
            }

            // 5. Everything else goes to vendor
            // This includes: lucide-react, @base-ui, lodash-es, date-fns, axios, zustand, etc.
            // These don't directly import React (or if they do, they're peer dependencies)
            return 'vendor';
          }
        },

        // Optimize chunk naming
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          if (!assetInfo.name) {
            return 'assets/[name]-[hash][extname]';
          }

          const info = assetInfo.name.split('.');
          const ext = info[info.length - 1];

          if (/\.(png|jpe?g|svg|gif|webp|avif)$/i.test(assetInfo.name)) {
            return 'assets/images/[name]-[hash][extname]';
          }

          if (/\.(woff2?|eot|ttf|otf)$/i.test(assetInfo.name)) {
            return 'assets/fonts/[name]-[hash][extname]';
          }

          if (ext === 'css') {
            return 'assets/css/[name]-[hash][extname]';
          }

          return 'assets/[name]-[hash][extname]';
        },
      },

      // Tree-shaking optimization
      treeshake: {
        moduleSideEffects: 'no-external',
        propertyReadSideEffects: false,
        unknownGlobalSideEffects: false,
      },
    },

    // Enable source maps for production debugging (optional, remove if not needed)
    sourcemap: process.env.SOURCE_MAP === 'true',

    // Optimize dependencies pre-bundling
    reportCompressedSize: true,
  },

  // Optimize dependency pre-bundling
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      '@tanstack/react-router',
      '@tanstack/react-query',
      'zustand',
      'axios',
    ],
    exclude: [
      // Exclude large libraries that benefit from code splitting
      'echarts',
      'lodash-es',
    ],
  },

  // Performance optimization for dev server
  server: {
    fs: {
      // Allow serving files from hoisted node_modules
      allow: ['..'],
    },
  },
});
