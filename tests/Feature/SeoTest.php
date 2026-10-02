<?php

use App\Models\Doctor;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;

beforeEach(function () {
    $especialidadId = DB::table('especialidades')->insertGetId([
        'nombre' => 'Medicina General',
    ]);

    Doctor::create([
        'nombre' => 'Raúl',
        'apellido' => 'Hernández Centeno',
        'slug' => 'raul-hernandez-centeno',
        'grado_prefijo' => 'Dr.',
        'cedula' => '1234567',
        'imagen' => 'images/doctores/raul-hernandez-centeno.jpg',
        'imagen_perfil' => 'images/doctores/raul-hernandez-centeno.jpg',
        'especialidad_id' => $especialidadId,
    ]);

    Doctor::create([
        'nombre' => 'Jaime Iván',
        'apellido' => 'Bustamante García',
        'slug' => 'jaime-ivan-bustamante-garcia',
        'imagen' => 'images/doctores/jaime-ivan-bustamante-garcia.jpg',
        'imagen_perfil' => 'images/doctores/jaime-ivan-bustamante-garcia.jpg',
        'especialidad_id' => $especialidadId,
    ]);
});

test('home page exposes meta title, description, canonical y og', function () {
    $response = $this->get('/');
    $response->assertStatus(200);
    $response->assertSee('<title>Hospital Dr. Raúl Hernández | Atención Médica 24h en León, Guanajuato</title>', false);
    $response->assertSee('<meta name="description" content="Hospital privado 24 horas', false);
    $response->assertSee('<link rel="canonical" href="https://hospitalhdr.com/">', false);
    $response->assertSee('<meta property="og:url" content="https://hospitalhdr.com/">', false);
    $response->assertSee('<meta property="og:image" content="https://hospitalhdr.com/images/nosotros/portada.jpg">', false);
    $response->assertSee('<meta property="og:site_name" content="Hospital Dr. Raúl Hernández">', false);
});

test('static pages expose their own title and canonical', function () {
    $casos = [
        '/quienes-somos' => 'Quiénes Somos | Hospital Dr. Raúl Hernández',
        '/servicios' => 'Servicios Médicos | Hospital Dr. Raúl Hernández',
        '/directorio-medico' => 'Directorio Médico | Hospital Dr. Raúl Hernández',
        '/farmacia' => 'Farmacia | Hospital Dr. Raúl Hernández',
        '/politica-privacidad' => 'Política de Privacidad | Hospital Dr. Raúl Hernández',
        '/terminos-condiciones' => 'Términos y Condiciones | Hospital Dr. Raúl Hernández',
    ];

    foreach ($casos as $ruta => $titulo) {
        $this->get($ruta)
            ->assertStatus(200)
            ->assertSee('<title>'.$titulo.'</title>', false)
            ->assertSee('<link rel="canonical" href="https://hospitalhdr.com'.$ruta.'">', false);
    }
});

test('unknown routes keep a branded 404 title', function () {
    $response = $this->get('/ruta-inexistente');
    $response->assertStatus(404);
    $response->assertSee('<title>Página no encontrada | Hospital Dr. Raúl Hernández</title>', false);
});

test('doctor page renders physician and breadcrumb json-ld', function () {
    $response = $this->get('/directorio-medico/raul-hernandez-centeno');
    $response->assertStatus(200);
    $response->assertSee('"@type":"Physician"', false);
    $response->assertSee('"name":"Raúl Hernández Centeno"', false);
    $response->assertSee('"@type":"BreadcrumbList"', false);
    $response->assertSee('<link rel="canonical" href="https://hospitalhdr.com/directorio-medico/raul-hernandez-centeno">', false);
});

test('organization json-ld has no aggregateRating', function () {
    $response = $this->get('/');
    $response->assertStatus(200);
    $response->assertDontSee('AggregateRating', false);
});

test('robots exposes sitemap and blocklists up', function () {
    $robots = file_get_contents(public_path('robots.txt'));

    expect($robots)->toContain('Disallow: /up')
        ->toContain('Sitemap: https://hospitalhdr.com/sitemap.xml');
});

test('sitemap includes farmacia and canonical slugs but not redirected ones', function () {
    $original = file_get_contents(public_path('sitemap.xml'));

    try {
        Artisan::call('sitemap:generate', ['--url' => 'https://hospitalhdr.com']);

        $body = file_get_contents(public_path('sitemap.xml'));

        expect($body)->toContain('<loc>https://hospitalhdr.com/farmacia</loc>')
            ->toContain('<loc>https://hospitalhdr.com/directorio-medico/raul-hernandez-centeno</loc>')
            ->toContain('<loc>https://hospitalhdr.com/directorio-medico/jaime-ivan-bustamante-garcia</loc>')
            ->not->toContain('jaime-ivan-bustamente-garcia')
            ->not->toContain('directorio-mdico-4');
    } finally {
        file_put_contents(public_path('sitemap.xml'), $original);
    }
});