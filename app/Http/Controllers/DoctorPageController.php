<?php

namespace App\Http\Controllers;

use App\Models\Doctor;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\View\View;

class DoctorPageController extends Controller
{
    /**
     * Página de detalle de un médico del directorio.
     * Devuelve HTTP 404 si el slug no existe para evitar soft-404.
     */
    public function __invoke(Request $request, string $slug): View
    {
        $doctor = Doctor::with('especialidad')->where('slug', $slug)->first();

        if (! $doctor) {
            abort(404);
        }

        $nombreCompleto = $this->nombreCompleto($doctor);
        $especialidad = $doctor->especialidad?->nombre;
        $imagen = $doctor->imagen_perfil
            ? url($doctor->imagen_perfil)
            : url('images/nosotros/portada.jpg');

        $title = $nombreCompleto
            . ($especialidad ? ' | ' . $especialidad : '')
            . ' | Hospital Dr. Raúl Hernández';

        $description = $nombreCompleto
            . ($especialidad ? ', especialista en ' . $especialidad : '')
            . ' en el Hospital Dr. Raúl Hernández, León, Guanajuato.';

        return view('home.index', [
            'title' => $title,
            'description' => Str::limit($description, 160, ''),
            'image' => $imagen,
            'url' => url('/directorio-medico/' . $doctor->slug),
            'jsonld' => [
                $this->physicianJsonLd($doctor),
                $this->breadcrumbJsonLd($doctor),
            ],
        ]);
    }

    protected function nombreCompleto(Doctor $doctor): string
    {
        return trim(
            ($doctor->grado_prefijo ? $doctor->grado_prefijo . ' ' : '')
            . trim($doctor->nombre . ' ' . $doctor->apellido)
        );
    }

    protected function physicianJsonLd(Doctor $doctor): array
    {
        $data = [
            '@context' => 'https://schema.org',
            '@type' => 'Physician',
            'name' => trim($doctor->nombre . ' ' . $doctor->apellido),
            'url' => url('/directorio-medico/' . $doctor->slug),
            'image' => $doctor->imagen_perfil
                ? url($doctor->imagen_perfil)
                : url('images/nosotros/portada.jpg'),
            'telephone' => '+52-477-714-1973',
            'address' => [
                '@type' => 'PostalAddress',
                'streetAddress' => '5 de Febrero 724',
                'addressLocality' => 'León',
                'addressRegion' => 'Guanajuato',
                'postalCode' => '37000',
                'addressCountry' => 'MX',
            ],
            'worksFor' => [
                '@type' => 'Hospital',
                'name' => 'Hospital Dr. Raúl Hernández',
                'url' => url('/'),
            ],
        ];

        if ($especialidad = $doctor->especialidad?->nombre) {
            $data['medicalSpecialty'] = $especialidad;
            $data['jobTitle'] = $especialidad;
        }

        if ($doctor->cedula) {
            $data['identifier'] = [
                '@type' => 'PropertyValue',
                'name' => 'Cédula profesional',
                'value' => $doctor->cedula,
            ];
        }

        return $data;
    }

    protected function breadcrumbJsonLd(Doctor $doctor): array
    {
        return [
            '@context' => 'https://schema.org',
            '@type' => 'BreadcrumbList',
            'itemListElement' => [
                [
                    '@type' => 'ListItem',
                    'position' => 1,
                    'name' => 'Inicio',
                    'item' => url('/'),
                ],
                [
                    '@type' => 'ListItem',
                    'position' => 2,
                    'name' => 'Directorio Médico',
                    'item' => url('/directorio-medico'),
                ],
                [
                    '@type' => 'ListItem',
                    'position' => 3,
                    'name' => trim($doctor->nombre . ' ' . $doctor->apellido),
                    'item' => url('/directorio-medico/' . $doctor->slug),
                ],
            ],
        ];
    }
}