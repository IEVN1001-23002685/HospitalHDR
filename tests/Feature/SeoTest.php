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
    $response->assertSee('<link rel="canonical" href="http://localhost/">', false);
    $response->assertSee('<meta property="og:url" content="http://localhost/">', false);
    $response->assertSee('<meta property="og:image" content="http://localhost/images/nosotros/portada.jpg">', false);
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
            ->assertSee('<link rel="canonical" href="http://localhost'.$ruta.'">', false);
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
    $response->assertSee('<link rel="canonical" href="http://localhost/directorio-medico/raul-hernandez-centeno">', false);
});

test('organization json-ld has no aggregateRating', function () {
    $response = $this->get('/');
    $response->assertStatus(200);
    $response->assertDontSee('AggregateRating', false);
});

test('robots exposes sitemap and blocklists up', function () {
    $this->get('/robots.txt')
        ->assertStatus(200)
        ->assertSee('Disallow: /up', false)
        ->assertSee('Sitemap: https://hospitalhdr.com/sitemap.xml', false);
});

test('sitemap includes farmacia and canonical slugs but not redirected ones', function () {
    Artisan::call('sitemap:generate', ['--url' => 'https://hospitalhdr.com']);

    $response = $this->get('/sitemap.xml');
    $response->assertStatus(200);
    $response->assertSee('<loc>https://hospitalhdr.com/farmacia</loc>', false);
    $response->assertSee('<loc>https://hospitalhdr.com/directorio-medico/raul-hernandez-centeno</loc>', false);
    $response->assertSee('<loc>https://hospitalhdr.com/directorio-medico/jaime-ivan-bustamante-garcia</loc>', false);
    $response->assertDontSee('jaime-ivan-bustamente-garcia', false);
    $response->assertDontSee('/directorio-mdico-4', false);
});