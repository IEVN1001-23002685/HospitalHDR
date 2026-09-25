import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

/**
 * Build del prerender (SSG). Compila resources/js/ssr/prerender.mjs a
 * bootstrap/ssr/prerender.mjs, ejecutable con Node. Las dependencias de
 * terceros (vue, vue-router, @vue/server-renderer) quedan externalizadas y
 * se resuelven desde node_modules en tiempo de ejecución.
 */
export default defineConfig({
    plugins: [vue()],
    build: {
        ssr: 'resources/js/ssr/prerender.mjs',
        outDir: 'bootstrap/ssr',
        emptyOutDir: true,
        minify: false,
        ssrEmitAssets: false,
        rollupOptions: {
            output: {
                entryFileNames: '[name].mjs',
                format: 'es',
            },
        },
    },
})