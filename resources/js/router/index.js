import { createRouter, createWebHistory } from 'vue-router'

const routes = [
    {
        path: '/',
        name: 'inicio',
        component: () => import('../views/Home.vue')
    },
    {
        path: '/quienes-somos',
        name: 'nosotros',
        component: () => import('../views/Nosotros.vue')
    },
    {
        path: '/servicios',
        name: 'servicios',
        component: () => import('../views/ServiciosLaboratorio.vue')
    },
    {
        path: '/directorio-medico',
        name: 'lista',
        component: () => import('../views/DirectorioMedico.vue')
    },
    {
        path: '/directorio-medico/:slug',
        name: 'detalle',
        component: () => import('../views/Medicos.vue')
    },
    {
        path: '/farmacia',
        name: 'farmacia',
        component: () => import('../views/Farmacia.vue')
    },
    {
        path: '/politica-privacidad',
        name: 'privacidad',
        component: () => import('../views/PoliticaPrivacidad.vue')
    },
    {
        path: '/terminos-condiciones',
        name: 'terminos',
        component: () => import('../views/TerminosCondiciones.vue')
    },
    {
        path: '/:pathMatch(.*)*',
        name: 'not-found',
        component: () => import('../views/NotFound.vue')
    }
]

function scrollBehavior(to, from) {
    if (to.name === 'lista' && from.name === 'detalle') {
        return false
    }

    return { top: 0 }
}

/**
 * Factory del router: permite crear una instancia con distinta historia
 * (web para el cliente, memory para SSR/SSG).
 */
export function createAppRouter(history = createWebHistory()) {
    return createRouter({
        history,
        routes,
        scrollBehavior
    })
}

/**
 * Instancia por defecto para el cliente. No se crea en SSR (Node) porque
 * createWebHistory() requiere window; el prerender usa createAppRouter()
 * con createMemoryHistory().
 */
export default typeof window !== 'undefined' ? createAppRouter() : null