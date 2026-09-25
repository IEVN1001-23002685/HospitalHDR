/**
 * Metadatos SEO centralizados.
 * Se reutilizan en el prerender (SSG) y en useSeo (navegación SPA).
 */

export const SITE = {
    name: 'Hospital Dr. Raúl Hernández',
    baseUrl: 'https://hospitalhdr.com',
    defaultImage: '/images/nosotros/portada.jpg',
    defaultDescription:
        'Hospital privado 24 horas en León, Guanajuato. Especialidades médicas, emergencia, hospitalización y paquetes de maternidad. Atención profesional y tecnología médica.',
};

export const META = {
    inicio: {
        title: 'Hospital Dr. Raúl Hernández | Atención Médica 24h en León, Guanajuato',
        description:
            'Hospital privado 24 horas en León, Guanajuato. Especialidades médicas, emergencia, hospitalización y paquetes de maternidad. Atención profesional y tecnología médica.',
    },
    nosotros: {
        title: 'Quiénes Somos | Hospital Dr. Raúl Hernández',
        description:
            'Conoce la historia, misión y valores del Hospital Dr. Raúl Hernández, institución de salud comprometida con la comunidad de León, Guanajuato.',
    },
    servicios: {
        title: 'Servicios Médicos | Hospital Dr. Raúl Hernández',
        description:
            'Explora nuestros servicios hospitalarios: paquetes de salud, cirugías, laboratorio, fisioterapia y más en León, Guanajuato.',
    },
    lista: {
        title: 'Directorio Médico | Hospital Dr. Raúl Hernández',
        description:
            'Encuentra al especialista que necesitas. Directorio completo de médicos del Hospital Dr. Raúl Hernández en León, Guanajuato.',
    },
    // La página de detalle obtiene su título/descripción del médico cargado (override).
    detalle: {
        title: null,
        description: null,
    },
    farmacia: {
        title: 'Farmacia | Hospital Dr. Raúl Hernández',
        description:
            'Conoce nuestros medicamentos y productos disponibles en la farmacia del Hospital Dr. Raúl Hernández.',
    },
    privacidad: {
        title: 'Política de Privacidad | Hospital Dr. Raúl Hernández',
        description:
            'Conoce cómo el Hospital Dr. Raúl Hernández protege y trata tus datos personales.',
    },
    terminos: {
        title: 'Términos y Condiciones | Hospital Dr. Raúl Hernández',
        description:
            'Términos y condiciones de uso del sitio web del Hospital Dr. Raúl Hernández.',
    },
    'not-found': {
        title: 'Página No Encontrada | Hospital Dr. Raúl Hernández',
        description: 'La página que buscas no existe o ha sido movida.',
    },
};

export function doctorMeta(doctor) {
    const nombre = `${doctor.gradoPrefijo ? doctor.gradoPrefijo + ' ' : ''}${doctor.nombre} ${doctor.apellido}`.trim();
    const especialidad = doctor.especialidad || '';

    return {
        title: `${nombre}${especialidad ? ' | ' + especialidad : ''} | ${SITE.name}`,
        description:
            `${nombre}, especialista en ${especialidad}, atiende en el Hospital Dr. Raúl Hernández, León, Guanajuato.`
                .slice(0, 160),
        image: doctor.imagenPerfil || SITE.defaultImage,
    };
}