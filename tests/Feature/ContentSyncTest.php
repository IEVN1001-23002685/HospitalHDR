<?php

use App\Models\Doctor;
use App\Models\Servicio;
use Illuminate\Support\Facades\Artisan;

function leerJsonCanonico(string $relative): array
{
    return json_decode(file_get_contents(base_path($relative)), true);
}

test('content:sync replica los doctores canónicos en la BD', function () {
    Artisan::call('content:sync');

    $canon = leerJsonCanonico('resources/js/data/doctores.json');

    expect(Doctor::count())->toBe(count($canon));

    $primero = $canon[0];
    $doctor = Doctor::where('slug', $primero['slug'])->first();

    expect($doctor)->not->toBeNull();
    expect($doctor->grado_prefijo)->toBe($primero['gradoPrefijo']);
    expect($doctor->imagen_perfil)->toBe($primero['imagenPerfil']);
    expect($doctor->especialidad?->nombre)->toBe($primero['especialidad']);
    expect($doctor->especialidad?->categoria?->nombre)->toBe($primero['especialidadCategoria']);
});

test('content:sync replica los servicios y sus estudios', function () {
    Artisan::call('content:sync');

    $canon = leerJsonCanonico('resources/js/data/servicios.json');

    expect(Servicio::count())->toBe(count($canon));

    $paquete = Servicio::where('id', $canon[0]['id'])->first();

    expect($paquete->nombre)->toBe($canon[0]['nombre']);
    expect((float) $paquete->precio)->toBe((float) $canon[0]['precio']);
    expect($paquete->estudios->pluck('nombre')->sort()->values()->all())
        ->toBe(collect($canon[0]['estudios'])->sort()->values()->all());
});

test('doctores canónicos tienen slugs únicos', function () {
    $slugs = array_column(leerJsonCanonico('resources/js/data/doctores.json'), 'slug');

    expect(count($slugs))->toBe(count(array_unique($slugs)));
});

test('doctor page title es consistente tras sincronizar (UI y BD de la misma fuente)', function () {
    Artisan::call('content:sync');

    $doctor = Doctor::where('slug', 'raul-hernandez-centeno')->first();
    expect($doctor)->not->toBeNull();

    $response = $this->get('/directorio-medico/raul-hernandez-centeno');
    $response->assertStatus(200);
    $response->assertSee('"name":"Raúl Hernández Centeno"', false);
});