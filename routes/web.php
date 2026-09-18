<?php

use Illuminate\Support\Facades\Route;

$slugRedirects = [
    '/directorio-medico/jaime-ivan-bustamente-garcia' => '/directorio-medico/jaime-ivan-bustamante-garcia',
];

$goneUrls = [
    '/directorio-mdico-4',
    '/especialidades-2/otorrinaolaringologa-20',
    '/paquetes-quirurgicos-1',
    '/especialidades-2/cardiociruga-y-cardiologa-5',
    '/nuestros-servicios-3/radiologa-56',
    '/especialidades-2/pediatra-21',
    '/nuestros-servicios-3',
    '/especialidades-2/oftalmologa-18',
    '/especialidades-2/ginecologa-14',
    '/especialidades-2/ciruga-plstica--esttica-y-recostructiva-6',
    '/nuestros-servicios-3/fisioterapia-y-rehabilitacin-52',
    '/especialidades-2/fisioterapia-2',
    '/especialidades-2/neurociruga-15',
    '/nuestros-servicios-3/paquete-salud-62',
    '/especialidades-2/medicina-interna-10',
    '/assets/documentos/Diplomado_en_Manejo_de_Heridas_Estomas_Pie_diabetico_y_quemados_24.pdf',
    '/especialidades-2/nutricin-17',
    '/especialidades-2/angiologa-4',
    '/especialidades-2/ciruga-oncolgica-8',
    '/especialidades-2/patologa-22',
    '/especialidades-2/geriatra-11',
    '/farmacia-luca-5',
    '/nuestros-servicios-3/ptica-51',
    '/especialidades-2/neuropediatra-16',
    '/nuestros-servicios-3/chapata-cocina-59',
    '/nuestros-servicios-3/urocem-61',
    '/nuestros-servicios-3/anatomopatologa-60',
    '/nuestros-servicios-3/clnica-vascular-del-bajo-54',
    '/nuestros-servicios-3/paquete-salud-plenitud-para-l-68',
    '/nuestros-servicios-3/hospitalizacin-57',
    '/nuestros-servicios-3/laboratorio-and-anÁlisis-clnicos-hr-55',
    '/especialidades-2/radiologa-23',
    '/nuestros-servicios-3/paquete-salud-integral-plus-64',
    '/nuestros-servicios-3/clnica-de-prevencin-de-fracturas-hr-53',
    '/especialidades-2/urologa-24',
    '/nuestros-servicios-3/paquete-salud-integral-63',
    '/nuestros-servicios-3/paquete-pre-quirrgico-65',
    '/nuestros-servicios-3/paquete-salud-plenitud-67',
    '/especialidades-2/gastroenterologa-y-ciruga-de-mnima-invasin-7',
    '/nuestros-servicios-3/clnica-dental-58',
    '/especialidades-2/oncologa-clnica-19',
    '/especialidades-2'
];

Route::view('/', 'home.index')->name('inicio');
Route::view('/quienes-somos', 'home.index')->name('nosotros');
Route::view('/servicios', 'home.index')->name('servicios');
Route::view('/directorio-medico', 'home.index')->name('directorio');
Route::view('/directorio-medico/{slug}', 'home.index')->name('medico');
Route::view('/farmacia', 'home.index')->name('farmacia');
Route::view('/politica-privacidad', 'home.index')->name('privacidad');
Route::view('/terminos-condiciones', 'home.index')->name('terminos');

<<<<<<< Updated upstream
Route::get('/{any?}', function ($any = null) use ($goneUrls, $slugRedirects) {
=======
Route::redirect('/directorio-medico/asael-palafoz-cazarez', '/directorio-medico/asael-palafox-cazarez', 301);

Route::get('/{any?}', function ($any = null) use ($goneUrls) {
>>>>>>> Stashed changes

    $path = '/' . ltrim($any ?? '', '/');

    if (isset($slugRedirects[$path])) {
        return redirect($slugRedirects[$path], 301);
    }

    if (in_array($path, $goneUrls, true)) {
        abort(410);
    }

    abort(404);

})->where('any', '.*');
