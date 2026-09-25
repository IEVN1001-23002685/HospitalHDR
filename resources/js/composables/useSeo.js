import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { META, SITE } from '../data/seoMeta.js'

/**
 * Overrides dinámicos (título/descripción/imagen de la página de detalle).
 * Públicos para que las vistas puedan fijar el meta de su ruta.
 */
const overrides = ref({})

export function setMetaOverrides(value) {
    overrides.value = { ...value }
}

export function clearMetaOverrides() {
    overrides.value = {}
}

function getOrigin() {
    return typeof window !== 'undefined' ? window.location.origin : SITE.baseUrl
}

function setMetaContent(selector, attr, value) {
    const el = document.querySelector(selector)
    if (el) {
        el.setAttribute(attr, value)
    }
}

function toAbsolute(value) {
    return new URL(value, getOrigin()).href
}

export function useSeo() {
    const route = useRoute()

    function applyMeta() {
        if (typeof document === 'undefined') {
            return
        }

        const routeName = route.name
        const meta = META[routeName] || META.inicio
        const extra = overrides.value || {}

        const title = extra.title ?? meta.title
        const description = extra.description ?? meta.description
        const image = extra.image ?? meta.image ?? SITE.defaultImage
        const url = toAbsolute(route.path)
        const imageUrl = toAbsolute(image)

        if (title) {
            document.title = title
            setMetaContent('meta[property="og:title"]', 'content', title)
            setMetaContent('meta[name="twitter:title"]', 'content', title)
        }

        if (description) {
            setMetaContent('meta[name="description"]', 'content', description)
            setMetaContent('meta[property="og:description"]', 'content', description)
            setMetaContent('meta[name="twitter:description"]', 'content', description)
        }

        setMetaContent('meta[property="og:url"]', 'content', url)
        setMetaContent('link[rel="canonical"]', 'href', url)
        setMetaContent('meta[property="og:image"]', 'content', imageUrl)
        setMetaContent('meta[name="twitter:image"]', 'content', imageUrl)
    }

    watch([() => route.fullPath, overrides], applyMeta, { immediate: true })
}