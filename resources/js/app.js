import { createApp, createSSRApp } from 'vue'
import App from './App.vue'
import router from './router/index.js'
import { cookiePlugin } from './composables/useCookies.js'

const isPrerendered =
    typeof document !== 'undefined' &&
    document.documentElement.hasAttribute('data-prerendered')

const app = isPrerendered ? createSSRApp(App) : createApp(App)

app
    .use(router)
    .use(cookiePlugin)

if (isPrerendered) {
    try {
        app.hydrate('#app')
    } catch (e) {
        console.error('[hydrate] hidratación falló, montando de cero:', e)
        // Vue 3 mount() no limpia el contenedor: si #app aún tiene el HTML
        // prerenderado, mount añade una segunda copia de Main (Header/Footer
        // duplicados). Se vacía el contenedor antes del fallback.
        const container = document.querySelector('#app')
        if (container) container.innerHTML = ''
        app.mount('#app')
    }
} else {
    app.mount('#app')
}
