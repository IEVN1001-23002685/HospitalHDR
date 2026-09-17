import { watch } from 'vue'
import { useRoute } from 'vue-router'

const META = {
    inicio: {
        title: 'Hospital Dr. Raúl Hernández | Atención Médica 24h en León, Guanajuato',
        description: 'Hospital privado 24 horas en León, Guanajuato. Especialidades médicas, emergencia, hospitalización y paquetes de maternidad. Atención profesional y tecnología médica.',
    },
    nosotros: {
        title: 'Quiénes Somos | Hospital Dr. Raúl Hernández',
        description: 'Conoce la historia, misión y valores del Hospital Dr. Raúl Hernández, institución de salud comprometida con la comunidad de León, Guanajuato.',
    },
    servicios: {
        title: 'Servicios Médicos | Hospital Dr. Raúl Hernández',
        description: 'Explora nuestros servicios hospitalarios: paquetes de salud, cirugías, laboratorio, fisioterapia y más en León, Guanajuato.',
    },
    lista: {
        title: 'Directorio Médico | Hospital Dr. Raúl Hernández',
        description: 'Encuentra al especialista que necesitas. Directorio completo de médicos del Hospital Dr. Raúl Hernández en León, Guanajuato.',
    },
    farmacia: {
        title: 'Farmacia | Hospital Dr. Raúl Hernández',
        description: 'Conoce nuestros medicamentos y productos disponibles en la farmacia del Hospital Dr. Raúl Hernández.',
    },
    privacidad: {
        title: 'Política de Privacidad | Hospital Dr. Raúl Hernández',
        description: 'Conoce cómo el Hospital Dr. Raúl Hernández protege y trata tus datos personales.',
    },
    terminos: {
        title: 'Términos y Condiciones | Hospital Dr. Raúl Hernández',
        description: 'Términos y condiciones de uso del sitio web del Hospital Dr. Raúl Hernández.',
    },
    'not-found': {
        title: 'Página No Encontrada | Hospital Dr. Raúl Hernández',
        description: 'La página que buscas no existe o ha sido movida.',
    },
}

export function useSeo() {
    const route = useRoute()

    function applyMeta(routeName) {
        const meta = META[routeName] || META.inicio

        document.title = meta.title

        let desc = document.querySelector('meta[name="description"]')
        if (desc) {
            desc.setAttribute('content', meta.description)
        }

        let ogTitle = document.querySelector('meta[property="og:title"]')
        if (ogTitle) {
            ogTitle.setAttribute('content', meta.title)
        }

        let ogDesc = document.querySelector('meta[property="og:description"]')
        if (ogDesc) {
            ogDesc.setAttribute('content', meta.description)
        }

        let twTitle = document.querySelector('meta[name="twitter:title"]')
        if (twTitle) {
            twTitle.setAttribute('content', meta.title)
        }

        let twDesc = document.querySelector('meta[name="twitter:description"]')
        if (twDesc) {
            twDesc.setAttribute('content', meta.description)
        }
    }

    watch(
        () => route.name,
        (name) => applyMeta(name),
        { immediate: true }
    )
}
