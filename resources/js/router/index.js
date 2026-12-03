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
    if (to.hash) {
        return new Promise((resolve) => {
            let attempts = 0
            const maxAttempts = 120

            const scrollToHash = () => {
                const element = document.querySelector(to.hash)

                if (element) {
                    resolve({ el: element, top: 96, behavior: 'smooth' })
                    return
                }

                if (attempts < maxAttempts) {
                    attempts += 1
                    requestAnimationFrame(scrollToHash)
                    return
                }

                resolve({ top: 0 })
            }

            requestAnimationFrame(scrollToHash)
        })
    }

    if (to.name === 'lista' && from.name === 'detalle') {
        return false
    }

    return { top: 0 }
}

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior
})

export default router
