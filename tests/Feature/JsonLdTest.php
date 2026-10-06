<?php

/**
 * Extrae el grafo JSON-LD (@graph) del HTML servido por la petición.
 * En producción y en tests se sirve el HTML prerenderizado (SSG), que es la
 * vía crítica: el fallback Blade debe producir el mismo grafo (ver
 * tests/Feature/SchemaGraphTest.php).
 */
function extraerGrafoJsonLd(string $html): array
{
    preg_match_all('#<script type="application/ld\+json">(.*?)</script>#s', $html, $coincidencias);

    foreach ($coincidencias[1] as $bloque) {
        $documento = json_decode($bloque, true, 512, JSON_THROW_ON_ERROR);

        if (is_array($documento) && isset($documento['@graph'])) {
            return $documento;
        }
    }

    throw new RuntimeException('La página no tiene ningún bloque JSON-LD con @graph.');
}

function nodosPorTipo(array $grafo): array
{
    $porTipo = [];

    foreach ($grafo['@graph'] as $nodo) {
        $porTipo[$nodo['@type']][] = $nodo;
    }

    return $porTipo;
}

const PAGINAS_ESTATICAS = [
    '/' => 'WebPage',
    '/quienes-somos' => 'AboutPage',
    '/servicios' => 'CollectionPage',
    '/directorio-medico' => 'CollectionPage',
    '/farmacia' => 'WebPage',
    '/politica-privacidad' => 'WebPage',
    '/terminos-condiciones' => 'WebPage',
];

/**
 * Normaliza un grafo para comparar el prerender (SSG, lo que sirve producción)
 * con el fallback Blade: ordena los nodos por @id y omite la descripción de
 * MedicalWebPage, que cada camino redacta con su propia variante de meta.
 */
function grafoCanonicoParaComparar(array $grafo): array
{
    $nodos = $grafo['@graph'];

    usort($nodos, fn (array $a, array $b) => strcmp($a['@id'] ?? '', $b['@id'] ?? ''));

    foreach ($nodos as &$nodo) {
        if (($nodo['@type'] ?? null) === 'MedicalWebPage') {
            unset($nodo['description']);
        }
    }

    return array_values($nodos);
}

function grafoDeRuta(string $ruta, bool $fallbackBlade = false): array
{
    $headers = $fallbackBlade ? ['Accept' => 'application/json'] : [];

    return extraerGrafoJsonLd(
        test()->get($ruta, $headers)->assertStatus(200)->getContent()
    );
}

test('el fallback Blade produce el mismo grafo que el prerender', function () {
    foreach (array_keys(PAGINAS_ESTATICAS) as $ruta) {
        $prerender = grafoDeRuta($ruta);
        $blade = grafoDeRuta($ruta, fallbackBlade: true);

        expect(grafoCanonicoParaComparar($blade))->toEqual(grafoCanonicoParaComparar($prerender));
    }
});

test('el fallback Blade de un médico enlaza igual que el prerender', function () {
    $this->artisan('content:sync')->assertSuccessful();

    $ruta = '/directorio-medico/raul-hernandez-centeno';

    $prerender = grafoDeRuta($ruta);
    $blade = grafoDeRuta($ruta, fallbackBlade: true);

    expect(grafoCanonicoParaComparar($blade))->toEqual(grafoCanonicoParaComparar($prerender));

    $physicianBlade = nodosPorTipo($blade)['Physician'][0];

    expect($physicianBlade['medicalSpecialty'])->toBe('Gastroenterologic')
        ->and($physicianBlade['worksFor'])->toBe(['@id' => 'https://hospitalhdr.com/#hospital']);
});

test('todas las páginas estáticas sirven un grafo con Hospital y su WebPage', function () {
    foreach (PAGINAS_ESTATICAS as $ruta => $tipoPagina) {
        $response = $this->get($ruta);
        $response->assertStatus(200);

        $grafo = extraerGrafoJsonLd($response->getContent());

        expect($grafo['@context'])->toBe('https://schema.org')
            ->and($grafo['@graph'])->toBeArray();

        $url = $ruta === '/' ? 'https://hospitalhdr.com/' : 'https://hospitalhdr.com'.$ruta;
        $ids = array_column($grafo['@graph'], '@id');

        expect($ids)->toContain('https://hospitalhdr.com/#hospital')
            ->and($ids)->toContain($url.'#webpage');

        $encontrada = null;

        foreach ($grafo['@graph'] as $nodo) {
            if (($nodo['@type'] ?? null) === $tipoPagina && ($nodo['@id'] ?? null) === $url.'#webpage') {
                $encontrada = $nodo;
            }
        }

        expect($encontrada)->not->toBeNull()
            ->and($encontrada['isPartOf']['@id'])->toBe('https://hospitalhdr.com/#website')
            ->and($encontrada['about']['@id'])->toBe('https://hospitalhdr.com/#hospital');
    }
});

test('el home incluye el WebSite y no declara breadcrumb', function () {
    $grafo = extraerGrafoJsonLd($this->get('/')->assertStatus(200)->getContent());
    $porTipo = nodosPorTipo($grafo);

    expect($porTipo['WebSite'] ?? null)->not->toBeNull()
        ->and($porTipo['WebSite'][0]['@id'])->toBe('https://hospitalhdr.com/#website')
        ->and($porTipo['WebSite'][0]['publisher'])->toBe(['@id' => 'https://hospitalhdr.com/#hospital'])
        ->and($porTipo['BreadcrumbList'] ?? null)->toBeNull();
});

test('las páginas estáticas (salvo el home) declaran un breadcrumb de dos niveles', function () {
    foreach (PAGINAS_ESTATICAS as $ruta => $tipoPagina) {
        if ($ruta === '/') {
            continue;
        }

        $grafo = extraerGrafoJsonLd($this->get($ruta)->assertStatus(200)->getContent());
        $breadcrumb = nodosPorTipo($grafo)['BreadcrumbList'][0] ?? null;

        expect($breadcrumb)->not->toBeNull();

        expect($breadcrumb['itemListElement'])->toHaveCount(2)
            ->and($breadcrumb['itemListElement'][0]['name'])->toBe('Inicio')
            ->and($breadcrumb['itemListElement'][0]['position'])->toBe(1)
            ->and($breadcrumb['itemListElement'][1]['position'])->toBe(2)
            ->and($breadcrumb['itemListElement'][1]['item'])->toBe('https://hospitalhdr.com'.$ruta);
    }
});

test('el directorio publica un ItemList con todos los médicos del JSON', function () {
    $doctores = json_decode(file_get_contents(resource_path('js/data/doctores.json')), true);
    $conSlug = array_filter($doctores, fn ($doctor) => ! empty($doctor['slug']));

    $grafo = extraerGrafoJsonLd($this->get('/directorio-medico')->assertStatus(200)->getContent());
    $porTipo = nodosPorTipo($grafo);

    $itemList = $porTipo['ItemList'][0] ?? null;

    expect($itemList)->not->toBeNull()
        ->and($itemList['@id'])->toBe('https://hospitalhdr.com/directorio-medico#list')
        ->and($itemList['itemListElement'])->toHaveCount(count($conSlug));

    foreach ($itemList['itemListElement'] as $elemento) {
        expect($elemento['item'])->toStartWith('https://hospitalhdr.com/directorio-medico/');
    }
});

test('servicios publica los servicios como MedicalProcedure enlazados desde un ItemList', function () {
    $servicios = json_decode(file_get_contents(resource_path('js/data/servicios.json')), true);

    $grafo = extraerGrafoJsonLd($this->get('/servicios')->assertStatus(200)->getContent());
    $porTipo = nodosPorTipo($grafo);

    expect($porTipo['ItemList'][0]['itemListElement'])->toHaveCount(count($servicios))
        ->and($porTipo['MedicalProcedure'] ?? null)->toHaveCount(count($servicios));

    foreach ($porTipo['MedicalProcedure'] as $procedimiento) {
        expect($procedimiento['@id'])->toStartWith('https://hospitalhdr.com/servicios#servicio-')
            ->and($procedimiento['url'])->toBe('https://hospitalhdr.com/servicios');
    }
});

test('la farmacia figura como department del Hospital y tiene nodo propio', function () {
    $grafo = extraerGrafoJsonLd($this->get('/farmacia')->assertStatus(200)->getContent());
    $porTipo = nodosPorTipo($grafo);

    $pharmacy = $porTipo['Pharmacy'][0] ?? null;
    $hospital = $porTipo['Hospital'][0] ?? null;

    expect($pharmacy)->not->toBeNull()
        ->and($pharmacy['@id'])->toBe('https://hospitalhdr.com/farmacia#farmacia')
        ->and($pharmacy['address'])->toBe(['@id' => 'https://hospitalhdr.com/#address'])
        ->and($hospital['department'])->toBe([['@id' => 'https://hospitalhdr.com/farmacia#farmacia']]);
});

test('la página de un médico enlaza Physician con el Hospital por @id', function () {
    $grafo = extraerGrafoJsonLd(
        $this->get('/directorio-medico/raul-hernandez-centeno')->assertStatus(200)->getContent()
    );
    $porTipo = nodosPorTipo($grafo);

    $physician = $porTipo['Physician'][0] ?? null;
    $pagina = $porTipo['MedicalWebPage'][0] ?? null;
    $breadcrumb = $porTipo['BreadcrumbList'][0] ?? null;

    expect($physician)->not->toBeNull()
        ->and($physician['@id'])->toBe('https://hospitalhdr.com/directorio-medico/raul-hernandez-centeno#physician')
        ->and($physician['name'])->toBe('Raúl Hernández Centeno')
        ->and($physician['worksFor'])->toBe(['@id' => 'https://hospitalhdr.com/#hospital'])
        ->and($physician['address'])->toBe(['@id' => 'https://hospitalhdr.com/#address'])
        ->and($physician['medicalSpecialty'])->toBe('Gastroenterologic')
        ->and($physician['jobTitle'])->toBe('Gastroenterología y Cirugía de Mínima Invasión');

    expect($pagina)->not->toBeNull()
        ->and($pagina['@type'])->toBe('MedicalWebPage')
        ->and($pagina['mainEntity'])->toBe(['@id' => $physician['@id']])
        ->and($pagina['about'])->toBe(['@id' => 'https://hospitalhdr.com/#hospital']);

    expect($breadcrumb['itemListElement'])->toHaveCount(3)
        ->and($breadcrumb['itemListElement'][2]['name'])->toBe('Dr. Raúl Hernández Centeno');

    expect($physician['worksFor']['@id'])->toBeIn(array_column($grafo['@graph'], '@id'));
});

test('los @id del grafo son únicos en todas las páginas', function () {
    $rutas = [...array_keys(PAGINAS_ESTATICAS), '/directorio-medico/raul-hernandez-centeno'];

    foreach ($rutas as $ruta) {
        $grafo = extraerGrafoJsonLd($this->get($ruta)->assertStatus(200)->getContent());

        $ids = array_values(array_filter(array_column($grafo['@graph'], '@id')));

        expect($ids)->toBe(array_unique($ids));
    }
});

test('ninguna página declara AggregateRating ni ratings inventados', function () {
    $rutas = [...array_keys(PAGINAS_ESTATICAS), '/directorio-medico/raul-hernandez-centeno'];

    foreach ($rutas as $ruta) {
        $this->get($ruta)
            ->assertStatus(200)
            ->assertDontSee('AggregateRating', false)
            ->assertDontSee('"review"', false);
    }
});
