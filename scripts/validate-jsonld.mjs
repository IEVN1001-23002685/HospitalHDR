import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

/**
 * Valida el JSON-LD de todas las páginas en public/prerendered/.
 *
 * Comprueba que cada página tiene un bloque <script type="application/ld+json">
 * parseable con un @graph, que los @id no se repiten, que el nodo Hospital
 * aparece en todas partes y que las páginas especiales (home, médicos,
 * farmacia) llevan sus nodos. Se ejecuta en CI tras el prerender.
 */

const root = process.cwd()
const prerenderDir = join(root, 'public', 'prerendered')
const BASE = 'https://hospitalhdr.com'
const HOSPITAL_ID = `${BASE}/#hospital`

const SCRIPT_RE = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g

const errors = []

function fail(file, message) {
    errors.push(`${file}: ${message}`)
}

function walk(dir) {
    const files = []

    for (const entry of readdirSync(dir)) {
        const full = join(dir, entry)

        if (statSync(full).isDirectory()) {
            files.push(...walk(full))
        } else if (entry.endsWith('.html')) {
            files.push(full)
        }
    }

    return files
}

function nodesById(graph) {
    const map = new Map()

    for (const node of graph) {
        if (node && typeof node === 'object' && typeof node['@id'] === 'string') {
            map.set(node['@id'], node)
        }
    }

    return map
}

if (!statSync(prerenderDir, { throwIfNoEntry: false })) {
    console.error(`No existe ${prerenderDir}; ejecuta "npm run build" primero.`)
    process.exit(1)
}

const files = walk(prerenderDir).sort()
let graphs = 0

for (const file of files) {
    const rel = relative(prerenderDir, file).replaceAll('\\', '/')
    const html = readFileSync(file, 'utf8')

    const blocks = [...html.matchAll(SCRIPT_RE)].map((match) => match[1])

    if (blocks.length === 0) {
        fail(rel, 'no tiene ningún bloque <script type="application/ld+json">')
        continue
    }

    let doc = null

    for (const [index, block] of blocks.entries()) {
        try {
            const parsed = JSON.parse(block)

            if (doc === null && parsed && parsed['@graph']) {
                doc = parsed
            }
        } catch (error) {
            fail(rel, `bloque JSON-LD #${index + 1} no es JSON válido (${error.message})`)
        }
    }

    if (doc === null) {
        fail(rel, 'no tiene ningún bloque con @graph')
        continue
    }

    graphs++

    if (doc['@context'] !== 'https://schema.org') {
        fail(rel, `@context inesperado: ${JSON.stringify(doc['@context'])}`)
    }

    if (!Array.isArray(doc['@graph']) || doc['@graph'].length === 0) {
        fail(rel, '@graph ausente o vacío')
        continue
    }

    const seen = new Set()

    for (const node of doc['@graph']) {
        const id = node && typeof node === 'object' ? node['@id'] : undefined

        if (typeof id === 'string') {
            if (seen.has(id)) {
                fail(rel, `@id duplicado en el grafo: ${id}`)
            }
            seen.add(id)
        }
    }

    if (!seen.has(HOSPITAL_ID)) {
        fail(rel, 'falta el nodo Hospital (#hospital)')
    }

    const byId = nodesById(doc['@graph'])
    const types = doc['@graph'].map((node) => node && node['@type'])
    const isHome = rel === 'index.html'
    const isDoctor = rel.startsWith('directorio-medico/') && rel !== 'directorio-medico/index.html'

    if (isHome && !types.includes('WebSite')) {
        fail(rel, 'falta el nodo WebSite en el home')
    }

    if (!isHome && !types.includes('BreadcrumbList')) {
        fail(rel, 'falta el BreadcrumbList')
    }

    if (isDoctor) {
        const physician = doc['@graph'].find((node) => node && node['@type'] === 'Physician')

        if (!physician) {
            fail(rel, 'falta el nodo Physician')
        } else {
            if (typeof physician['@id'] !== 'string' || !physician['@id'].endsWith('#physician')) {
                fail(rel, 'Physician sin @id canónico (#physician)')
            }
            if (physician.worksFor?.['@id'] !== HOSPITAL_ID) {
                fail(rel, 'Physician.worksFor no referencia #hospital')
            }
        }

        const page = doc['@graph'].find(
            (node) => node && node['@type'] === 'MedicalWebPage'
        )

        if (!page) {
            fail(rel, 'falta el MedicalWebPage')
        } else if (page.mainEntity && !byId.has(page.mainEntity['@id'])) {
            fail(rel, `MedicalWebPage.mainEntity apunta a un @id inexistente: ${page.mainEntity['@id']}`)
        }
    }

    if (rel === 'farmacia/index.html') {
        const pharmacy = doc['@graph'].find((node) => node && node['@type'] === 'Pharmacy')

        if (!pharmacy) {
            fail(rel, 'falta el nodo Pharmacy')
        }
        if (!byId.get(HOSPITAL_ID)?.department) {
            fail(rel, 'el Hospital no declara department hacia la farmacia')
        }
    }

    if (rel === 'servicios/index.html' && !types.includes('ItemList')) {
        fail(rel, 'falta el ItemList de servicios')
    }

    if (rel === 'directorio-medico/index.html' && !types.includes('ItemList')) {
        fail(rel, 'falta el ItemList del directorio')
    }
}

if (errors.length > 0) {
    console.error(`JSON-LD inválido en ${errors.length} caso(s):`)

    for (const error of errors) {
        console.error(`  - ${error}`)
    }

    process.exit(1)
}

console.log(`JSON-LD: ${graphs} grafo(s) válido(s) en ${files.length} página(s).`)
