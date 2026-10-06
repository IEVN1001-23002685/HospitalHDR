<?php

namespace App\Http\Controllers;

use App\Models\Doctor;
use App\Support\JsonLd\SchemaGraph;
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
        $pageUrl = SchemaGraph::BASE.'/directorio-medico/'.$doctor->slug;
        $imagen = $doctor->imagen_perfil
            ? SchemaGraph::BASE.'/'.ltrim($doctor->imagen_perfil, '/')
            : SchemaGraph::BASE.'/images/nosotros/portada.jpg';

        $title = $nombreCompleto
            .($especialidad ? ' | '.$especialidad : '')
            .' | Hospital Dr. Raúl Hernández';

        $description = $nombreCompleto
            .($especialidad ? ', especialista en '.$especialidad : '')
            .' en el Hospital Dr. Raúl Hernández, León, Guanajuato.';

        $physician = SchemaGraph::physician($doctor);

        return view('home.index', [
            'title' => $title,
            'description' => Str::limit($description, 160, ''),
            'image' => $imagen,
            'url' => $pageUrl,
            'jsonld' => [
                SchemaGraph::hospital(),
                SchemaGraph::medicalWebPage($pageUrl, $title, $description, $physician['@id']),
                $physician,
                SchemaGraph::breadcrumb([
                    ['name' => 'Inicio', 'url' => SchemaGraph::BASE.'/'],
                    ['name' => 'Directorio Médico', 'url' => SchemaGraph::BASE.'/directorio-medico'],
                    ['name' => $nombreCompleto, 'url' => $pageUrl],
                ]),
            ],
        ]);
    }

    protected function nombreCompleto(Doctor $doctor): string
    {
        return trim(
            ($doctor->grado_prefijo ? $doctor->grado_prefijo.' ' : '')
            .trim($doctor->nombre.' '.$doctor->apellido)
        );
    }
}
