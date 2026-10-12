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
        app.mount('#app')
    }
} else {
    app.mount('#app')
}
