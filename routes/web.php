<?php

use App\Http\Controllers\ContactController;
use App\Http\Controllers\DoctorPageController;
use App\Http\Controllers\LegacyUrlController;
use Illuminate\Support\Facades\Route;

$slugRedirects = config('redirects.slug_redirects', []);

/*
|--------------------------------------------------------------------------
| Redirecciones 301 (slugs antiguos corregidos)
|--------------------------------------------------------------------------
| Deben declararse antes de la ruta {slug} para tener precedencia.
*/
foreach ($slugRedirects as $from => $to) {
    Route::get($from, [LegacyUrlController::class, 'redirect'])
        ->defaults('to', $to);
}

Route::view('/', 'home.index', [
    'title' => 'Hospital Dr. Raúl Hernández | Atención Médica 24h en León, Guanajuato',
    'description' => 'Hospital privado 24 horas en León, Guanajuato. Especialidades médicas, emergencia, hospitalización y paquetes de maternidad. Atención profesional y tecnología médica.',
])->name('inicio');

Route::view('/quienes-somos', 'home.index', [
    'title' => 'Quiénes Somos | Hospital Dr. Raúl Hernández',
    'description' => 'Conoce la historia, misión y valores del Hospital Dr. Raúl Hernández, institución de salud comprometida con la comunidad de León, Guanajuato.',
])->name('nosotros');

Route::view('/servicios', 'home.index', [
    'title' => 'Servicios Médicos | Hospital Dr. Raúl Hernández',
    'description' => 'Explora nuestros servicios hospitalarios: paquetes de salud, cirugías, laboratorio, fisioterapia y más en León, Guanajuato.',
])->name('servicios');

Route::view('/directorio-medico', 'home.index', [
    'title' => 'Directorio Médico | Hospital Dr. Raúl Hernández',
    'description' => 'Encuentra al especialista que necesitas. Directorio completo de médicos del Hospital Dr. Raúl Hernández en León, Guanajuato.',
])->name('directorio');

Route::get('/directorio-medico/{slug}', DoctorPageController::class)->name('medico');

Route::view('/farmacia', 'home.index', [
    'title' => 'Farmacia | Hospital Dr. Raúl Hernández',
    'description' => 'Conoce nuestros medicamentos y productos disponibles en la farmacia del Hospital Dr. Raúl Hernández.',
])->name('farmacia');

Route::view('/politica-privacidad', 'home.index', [
    'title' => 'Política de Privacidad | Hospital Dr. Raúl Hernández',
    'description' => 'Conoce cómo el Hospital Dr. Raúl Hernández protege y trata tus datos personales.',
])->name('privacidad');

Route::view('/terminos-condiciones', 'home.index', [
    'title' => 'Términos y Condiciones | Hospital Dr. Raúl Hernández',
    'description' => 'Términos y condiciones de uso del sitio web del Hospital Dr. Raúl Hernández.',
])->name('terminos');

Route::post('/contacto', ContactController::class)
    ->middleware('throttle:5,1')
    ->name('contacto.store');

/*
|--------------------------------------------------------------------------
| Catch-all: URLs desaparecidas (410) y rutas desconocidas (404)
|--------------------------------------------------------------------------
| Usa un controlador (no closures) para poder ejecutar `route:cache`.
*/
Route::get('/{any?}', [LegacyUrlController::class, 'resolve'])
    ->where('any', '.*');