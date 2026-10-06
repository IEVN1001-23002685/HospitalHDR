import { readFileSync } from 'node:fs'
import { join } from 'node:path'

/**
 * Grafo JSON-LD del sitio (espejo de app/Support/JsonLd/SchemaGraph.php).
 *
 * Ambos lados leen los mismos fragmentos de resources/structured-data/ y deben
 * producir nodos idénticos: el HTML prerenderizado (SSG) es lo que sirve
 * producción y el fallback Blade debe coincidir con él.
 */

export const BASE = 'https://hospitalhdr.com'

const root = process.cwd()

function readJson(relativePath) {
    return JSON.parse(readFileSync(join(root, relativePath), 'utf8'))
}

export function abs(path) {
    return path === '/' ? `${BASE}/` : `${BASE}${path}`
}

export function compose(nodes) {
    return JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': nodes.filter(Boolean),
    })
}

export function hospital(options = {}) {
    const node = readJson('resources/structured-data/hospital.json')

    if (options.withPharmacy) {
        node.department = [{ '@id': `${BASE}/farmacia#farmacia` }]
    }

    return node
}

export function website() {
    return readJson('resources/structured-data/site.json')
}

export function pharmacy() {
    return readJson('resources/structured-data/pharmacy.json')
}

export function webpage(url, name, type = 'WebPage', description = null) {
    const node = {
        '@type': type,
        '@id': `${url}#webpage`,
        url,
        name,
        isPartOf: { '@id': `${BASE}/#website` },
        about: { '@id': `${BASE}/#hospital` },
        inLanguage: 'es-MX',
    }

    if (description) {
        node.description = description
    }

    return node
}

export function medicalWebPage(url, name, description, mainEntityId) {
    const node = webpage(url, name, 'MedicalWebPage', description)
    node.mainEntity = { '@id': mainEntityId }
    return node
}

export function breadcrumb(trail) {
    const last = trail[trail.length - 1]

    return {
        '@type': 'BreadcrumbList',
        '@id': `${last.url}#breadcrumb`,
        itemListElement: trail.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: item.url,
        })),
    }
}

export function medicalSpecialty(especialidad) {
    const map = readJson('resources/structured-data/specialty-map.json')

    // null en el mapa => sin equivalencia en el enum: se conserva el texto.
    return map[especialidad] ?? especialidad
}

export function physician(doctor) {
    const phone = hospital().telephone
    const url = abs(`/directorio-medico/${doctor.slug}`)

    const node = {
        '@type': 'Physician',
        '@id': `${url}#physician`,
        name: `${doctor.nombre} ${doctor.apellido}`.trim(),
        url,
        image: abs(doctor.imagenPerfil || '/images/nosotros/portada.jpg'),
        telephone: phone,
        address: { '@id': `${BASE}/#address` },
        worksFor: { '@id': `${BASE}/#hospital` },
    }

    if (doctor.especialidad) {
        node.medicalSpecialty = medicalSpecialty(doctor.especialidad)
        node.jobTitle = doctor.especialidad
    }

    if (doctor.cedula) {
        node.identifier = {
            '@type': 'PropertyValue',
            name: 'Cédula profesional',
            value: doctor.cedula,
        }
    }

    return node
}

export function services() {
    const servicios = readJson('resources/js/data/servicios.json')
    const items = []
    const list = []

    servicios.forEach((servicio) => {
        const id = `${BASE}/servicios#servicio-${servicio.id}`

        items.push({
            '@type': 'ListItem',
            position: items.length + 1,
            item: { '@id': id },
        })

        list.push({
            '@type': 'MedicalProcedure',
            '@id': id,
            name: servicio.nombre,
            description: servicio.descripcion,
            url: abs('/servicios'),
        })
    })

    return [
        {
            '@type': 'ItemList',
            '@id': `${BASE}/servicios#list`,
            itemListElement: items,
        },
        ...list,
    ]
}

export function directoryItemList(doctores) {
    return {
        '@type': 'ItemList',
        '@id': `${BASE}/directorio-medico#list`,
        itemListElement: doctores.map((doctor, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: `${doctor.gradoPrefijo ? doctor.gradoPrefijo + ' ' : ''}${doctor.nombre} ${doctor.apellido}`.trim(),
            item: abs(`/directorio-medico/${doctor.slug}`),
        })),
    }
}

function trail(pageName, pageUrl) {
    return [
        { name: 'Inicio', url: abs('/') },
        { name: pageName, url: pageUrl },
    ]
}

/**
 * Grafo de una página estática. Debe mantenerse en paridad con
 * PageSchema::forRequest() (app/Support/JsonLd/PageSchema.php).
 */
export function pageNodes(path, { title, description, doctores = [] } = {}) {
    const url = abs(path)

    switch (path) {
        case '/':
            return [hospital(), website(), webpage(url, title, 'WebPage', description)]
        case '/quienes-somos':
            return [
                hospital(),
                webpage(url, title, 'AboutPage', description),
                breadcrumb(trail('Quiénes Somos', url)),
            ]
        case '/servicios':
            return [
                hospital(),
                webpage(url, title, 'CollectionPage', description),
                ...services(),
                breadcrumb(trail('Servicios', url)),
            ]
        case '/directorio-medico':
            return [
                hospital(),
                webpage(url, title, 'CollectionPage', description),
                directoryItemList(doctores),
                breadcrumb(trail('Directorio Médico', url)),
            ]
        case '/farmacia':
            return [
                hospital({ withPharmacy: true }),
                pharmacy(),
                webpage(url, title, 'WebPage', description),
                breadcrumb(trail('Farmacia', url)),
            ]
        case '/politica-privacidad':
            return [
                hospital(),
                webpage(url, title, 'WebPage', description),
                breadcrumb(trail('Política de Privacidad', url)),
            ]
        case '/terminos-condiciones':
            return [
                hospital(),
                webpage(url, title, 'WebPage', description),
                breadcrumb(trail('Términos y Condiciones', url)),
            ]
        default:
            return []
    }
}

/**
 * Grafo de la página de detalle de un médico. Debe mantenerse en paridad con
 * DoctorPageController (app/Http/Controllers/DoctorPageController.php).
 */
export function doctorNodes(doctor, { title, description } = {}) {
    const url = abs(`/directorio-medico/${doctor.slug}`)
    const physicianNode = physician(doctor)
    const fullName = `${doctor.gradoPrefijo ? doctor.gradoPrefijo + ' ' : ''}${doctor.nombre} ${doctor.apellido}`.trim()

    return [
        hospital(),
        medicalWebPage(url, title, description, physicianNode['@id']),
        physicianNode,
        breadcrumb([
            { name: 'Inicio', url: abs('/') },
            { name: 'Directorio Médico', url: abs('/directorio-medico') },
            { name: fullName, url },
        ]),
    ]
}
