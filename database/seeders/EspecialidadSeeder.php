<?php

namespace Database\Seeders;

use App\Models\CategoriaEspecialidad;
use App\Models\Especialidad;
use Illuminate\Database\Seeder;

class EspecialidadSeeder extends Seeder
{
    public function run(): void
    {
        $especialidades = [
            ['nombre' => 'Cardiología', 'categoria' => 'Clínicas'],
            ['nombre' => 'Medicina Interna', 'categoria' => 'Clínicas'],
            ['nombre' => 'Pediatría', 'categoria' => 'Clínicas'],
            ['nombre' => 'Ginecología', 'categoria' => 'Clínicas'],
            ['nombre' => 'Ginecología y Obstetricia', 'categoria' => 'Clínicas'],
            ['nombre' => 'Oftalmología', 'categoria' => 'Clínicas'],
            ['nombre' => 'Otorrinolaringología', 'categoria' => 'Clínicas'],
            ['nombre' => 'Neurología Pediátrica', 'categoria' => 'Clínicas'],
            ['nombre' => 'Geriatría', 'categoria' => 'Clínicas'],
            ['nombre' => 'Genética Médica', 'categoria' => 'Diagnóstico'],
            ['nombre' => 'Alergología', 'categoria' => 'Clínicas'],
            ['nombre' => 'Dermatología', 'categoria' => 'Clínicas'],
            ['nombre' => 'Psiquiatría', 'categoria' => 'Clínicas'],
            ['nombre' => 'Cirugía General', 'categoria' => 'Quirúrgicas'],
            ['nombre' => 'Cirugía Cardiovascular y Torácica / Angiología', 'categoria' => 'Quirúrgicas'],
            ['nombre' => 'Cirugía Gastroenterológica', 'categoria' => 'Quirúrgicas'],
            ['nombre' => 'Cirugía Oncológica', 'categoria' => 'Quirúrgicas'],
            ['nombre' => 'Otorrinolaringología / Cirugía de Cabeza y Cuello', 'categoria' => 'Quirúrgicas'],
            ['nombre' => 'Urología', 'categoria' => 'Quirúrgicas'],
            ['nombre' => 'Traumatología y Ortopedia', 'categoria' => 'Quirúrgicas'],
            ['nombre' => 'Neurocirugía', 'categoria' => 'Quirúrgicas'],
            ['nombre' => 'Nefrología', 'categoria' => 'Clínicas'],
            ['nombre' => 'Oncología Clínica', 'categoria' => 'Clínicas'],
            ['nombre' => 'Fisioterapia', 'categoria' => 'Rehabilitación'],
            ['nombre' => 'Nutrición', 'categoria' => 'Clínicas'],
            ['nombre' => 'Radiología', 'categoria' => 'Diagnóstico'],
        ];

        foreach ($especialidades as $item) {
            $categoria = CategoriaEspecialidad::where('nombre', $item['categoria'])->first();
            Especialidad::updateOrCreate(
                ['nombre' => $item['nombre']],
                ['categoria_id' => $categoria?->id]
            );
        }
    }
}
