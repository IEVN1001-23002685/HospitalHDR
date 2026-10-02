import { createApp, createSSRApp } from 'vue'
import App from './App.vue'
import router from './router/index.js'
import { cookiePlugin } from './composables/useCookies.js'

const isPrerendered =
    typeof document !== 'undefined' &&
    document.documentElement.dataset.prerendered !== undefined

const app = isPrerendered ? createSSRApp(App) : createApp(App)

app
    .use(router)
    .use(cookiePlugin)

if (isPrerendered) {
    app.hydrate('#app')
} else {
    app.mount('#app')
}