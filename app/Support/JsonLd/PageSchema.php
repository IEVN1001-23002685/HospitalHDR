<?php

namespace App\Support\JsonLd;

/**
 * Grafo JSON-LD de cada página estática, calculado desde la ruta actual.
 *
 * El view composer de components.main lo inyecta cuando el controlador no ha
 * pasado nodos propios (las páginas de médico sí los pasan). Debe mantenerse en
 * paridad con pageNodes()/doctorNodes() de resources/js/ssr/jsonld.mjs.
 */
class PageSchema
{
    /**
     * Nodos del grafo para la ruta de la petición actual.
     * Devuelve [] cuando la página no lleva JSON-LD (404, rutas sin nombre).
     *
     * @return array<int, array>
     */
    public static function forRequest(): array
    {
        $route = request()->route();

        if ($route === null) {
            return [];
        }

        $name = $route->getName();

        if ($name === null || $name === 'medico') {
            return [];
        }

        $title = $route->defaults['data']['title'] ?? '';
        $description = $route->defaults['data']['description'] ?? null;
        $path = request()->getPathInfo();
        $url = SchemaGraph::BASE.($path === '/' ? '/' : rtrim($path, '/'));

        return match ($name) {
            'inicio' => [
                SchemaGraph::hospital(),
                SchemaGraph::website(),
                SchemaGraph::webpage($url, $title, 'WebPage', $description),
            ],
            'nosotros' => [
                SchemaGraph::hospital(),
                SchemaGraph::webpage($url, $title, 'AboutPage', $description),
                SchemaGraph::breadcrumb(self::trail('Quiénes Somos', $url)),
            ],
            'servicios' => [
                SchemaGraph::hospital(),
                SchemaGraph::webpage($url, $title, 'CollectionPage', $description),
                ...SchemaGraph::services(),
                SchemaGraph::breadcrumb(self::trail('Servicios', $url)),
            ],
            'directorio' => [
                SchemaGraph::hospital(),
                SchemaGraph::webpage($url, $title, 'CollectionPage', $description),
                SchemaGraph::directoryItemList(SchemaGraph::doctores()),
                SchemaGraph::breadcrumb(self::trail('Directorio Médico', $url)),
            ],
            'farmacia' => [
                SchemaGraph::hospital(['withPharmacy' => true]),
                SchemaGraph::pharmacy(),
                SchemaGraph::webpage($url, $title, 'WebPage', $description),
                SchemaGraph::breadcrumb(self::trail('Farmacia', $url)),
            ],
            'privacidad' => [
                SchemaGraph::hospital(),
                SchemaGraph::webpage($url, $title, 'WebPage', $description),
                SchemaGraph::breadcrumb(self::trail('Política de Privacidad', $url)),
            ],
            'terminos' => [
                SchemaGraph::hospital(),
                SchemaGraph::webpage($url, $title, 'WebPage', $description),
                SchemaGraph::breadcrumb(self::trail('Términos y Condiciones', $url)),
            ],
            default => [],
        };
    }

    /**
     * Rastro de dos niveles: Inicio + página actual.
     *
     * @return array<int, array{name: string, url: string}>
     */
    protected static function trail(string $pageName, string $pageUrl): array
    {
        return [
            ['name' => 'Inicio', 'url' => SchemaGraph::BASE.'/'],
            ['name' => $pageName, 'url' => $pageUrl],
        ];
    }
}
