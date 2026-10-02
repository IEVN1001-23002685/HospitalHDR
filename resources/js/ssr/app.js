import { createSSRApp } from 'vue'
import { createMemoryHistory } from 'vue-router'
import { renderToString } from '@vue/server-renderer'
import App from '../App.vue'
import { createAppRouter } from '../router/index.js'

/**
 * Renderiza la aplicación para una URL concreta (uso en SSG/prerender).
 * El HTML de salida se coloca dentro de <div id="app"> para poder hidratarse
 * en el cliente con createSSRApp(...).hydrate('#app').
 */
export async function renderPage(url) {
    const router = createAppRouter(createMemoryHistory())
    router.push(url)
    await router.isReady()

    const app = createSSRApp(App)
    app.use(router)

    return await renderToString(app)
}