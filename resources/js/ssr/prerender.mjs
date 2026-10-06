import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { renderPage } from './app.js'
import { doctores } from '../data/doctores.js'
import { META, SITE, doctorMeta } from '../data/seoMeta.js'
import { compose, doctorNodes, pageNodes } from './jsonld.mjs'

const root = process.cwd()

const urlArg = process.argv.find((arg) => arg.startsWith('--url='))
const baseUrl = (urlArg ? urlArg.split('=')[1] : SITE.baseUrl).replace(/\/$/, '')

const STATIC_ROUTES = [
    { path: '/', name: 'inicio' },
    { path: '/quienes-somos', name: 'nosotros' },
    { path: '/servicios', name: 'servicios' },
    { path: '/directorio-medico', name: 'lista' },
    { path: '/farmacia', name: 'farmacia' },
    { path: '/politica-privacidad', name: 'privacidad' },
    { path: '/terminos-condiciones', name: 'terminos' },
]

function abs(u) {
    return new URL(u, baseUrl).href
}

function assetTags() {
    const manifestPath = join(root, 'public', 'build', 'manifest.json')
    if (!existsSync(manifestPath)) {
        throw new Error(`${manifestPath} no existe. Ejecuta primero "vite build".`)
    }
    const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
    const appEntry = manifest['resources/js/app.js']
    const cssEntry = manifest['resources/css/app.css']

    const stylesheets = new Set()
    if (appEntry?.css?.length) {
        appEntry.css.forEach((file) => stylesheets.add(`/build/${file}`))
    }
    if (cssEntry?.file) {
        stylesheets.add(`/build/${cssEntry.file}`)
    }

    const links = [...stylesheets].map((href) => `    <link rel="stylesheet" href="${href}">`).join('\n')
    const script = appEntry?.file
        ? `    <script type="module" crossorigin src="/build/${appEntry.file}"></script>`
        : ''

    return { links, script }
}

function buildHtml({ path, title, description, image, schemaGraph, appHtml }) {
    const canonical = abs(path)
    const metaImage = abs(image)
    const jsonLd = schemaGraph
        ? `        <script type="application/ld+json">${schemaGraph}</script>`
        : ''
    const { links, script } = assetTags()

    return `<!DOCTYPE html>
<html lang="es" class="scrollbar-thumb-azul-600 scrollbar-track-white" data-prerendered>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="author" content="${SITE.name}">
    <meta name="robots" content="index, follow">
    <meta name="description" content="${description}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="${SITE.name}">
    <meta property="og:locale" content="es_MX">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:image" content="${metaImage}">
    <meta property="og:url" content="${canonical}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${title}">
    <meta name="twitter:description" content="${description}">
    <meta name="twitter:image" content="${metaImage}">
    <meta name="apple-mobile-web-app-title" content="${SITE.name}">
    <link rel="canonical" href="${canonical}">
    <link rel="icon" type="image/png" href="/icons/favicon-96x96.png" sizes="96x96">
    <link rel="icon" type="image/svg+xml" href="/icons/favicon.svg">
    <link rel="shortcut icon" href="/icons/favicon.ico">
    <link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon.png">
    <link rel="manifest" href="/icons/site.webmanifest">
${jsonLd}
${links}
${script}
    <title>${title}</title>
</head>
<body class="font-aeonik" id="app">
${appHtml}
</body>
</html>
`
}

async function generate() {
    const routes = STATIC_ROUTES.map((route) => {
        const title = META[route.name]?.title ?? SITE.name
        const description = META[route.name]?.description ?? SITE.defaultDescription

        return {
            path: route.path,
            title,
            description,
            image: SITE.defaultImage,
            schemaGraph: compose(pageNodes(route.path, { title, description, doctores })),
        }
    })

    doctores.forEach((doctor) => {
        const meta = doctorMeta(doctor)

        routes.push({
            path: `/directorio-medico/${doctor.slug}`,
            title: meta.title,
            description: meta.description,
            image: meta.image,
            schemaGraph: compose(
                doctorNodes(doctor, { title: meta.title, description: meta.description })
            ),
        })
    })

    const outDir = join(root, 'public', 'prerendered')

    let generated = 0
    for (const route of routes) {
        const appHtml = await renderPage(route.path)
        const fullHtml = buildHtml({ ...route, appHtml })

        const relative = route.path === '/' ? 'index.html' : `${route.path.replace(/^\/+/, '')}/index.html`
        const dest = join(outDir, relative)
        mkdirSync(dirname(dest), { recursive: true })
        writeFileSync(dest, fullHtml, 'utf8')
        generated++
    }

    console.log(`  [prerender] ${generated} páginas generadas en ${outDir.replace(root, '.')}`)
}

generate().catch((error) => {
    console.error('  [prerender] Error:', error)
    process.exit(1)
})