<?php

use App\Models\Doctor;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;

/**
 * Seed mínimo compartido: dos médicos, uno con slug canónico y otro con el
 * slug corregido vía 301 (para el sitemap y las redirecciones).
 */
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

test('home page returns 200', function () {
    $response = $this->get('/');
    $response->assertStatus(200);
});

test('quienes-somos returns 200', function () {
    $response = $this->get('/quienes-somos');
    $response->assertStatus(200);
});

test('servicios returns 200', function () {
    $response = $this->get('/servicios');
    $response->assertStatus(200);
});

test('directorio-medico returns 200', function () {
    $response = $this->get('/directorio-medico');
    $response->assertStatus(200);
});

test('directorio-medico with slug returns 200', function () {
    $response = $this->get('/directorio-medico/raul-hernandez-centeno');
    $response->assertStatus(200);
});

test('directorio-medico with unknown slug returns 404', function () {
    $response = $this->get('/directorio-medico/no-existe');
    $response->assertStatus(404);
});

test('farmacia returns 200', function () {
    $response = $this->get('/farmacia');
    $response->assertStatus(200);
});

test('politica-privacidad returns 200', function () {
    $response = $this->get('/politica-privacidad');
    $response->assertStatus(200);
});

test('terminos-condiciones returns 200', function () {
    $response = $this->get('/terminos-condiciones');
    $response->assertStatus(200);
});

test('legacy doctor slug redirects 301 to canonical', function () {
    $response = $this->get('/directorio-medico/jaime-ivan-bustamente-garcia');
    $response->assertStatus(301);
    $response->assertRedirect('/directorio-medico/jaime-ivan-bustamante-garcia');
});

test('gone url returns 410', function () {
    $response = $this->get('/directorio-mdico-4');
    $response->assertStatus(410);
});

test('unknown route returns 404', function () {
    $response = $this->get('/esta-ruta-no-existe');
    $response->assertStatus(404);
});

test('serves prerendered html when file exists', function () {
    $dir = base_path('public/prerendered/prueba-servidor');
    $file = $dir.'/index.html';

    File::deleteDirectory($dir);
    mkdir($dir, 0777, true);
    file_put_contents($file, '<html><body>PRERENDER_OK</body></html>');

    try {
        $response = $this->get('/prueba-servidor');
        $response->assertStatus(200);
        $response->assertSee('PRERENDER_OK', false);

        $cacheControl = collect(explode(',', $response->headers->get('Cache-Control', '')))
            ->map(fn ($v) => trim($v));

        expect($cacheControl)->toContain('public');
        expect($cacheControl)->toContain('max-age=3600');
    } finally {
        File::deleteDirectory($dir);
    }
});