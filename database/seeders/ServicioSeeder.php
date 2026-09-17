<?php

namespace Database\Seeders;

use App\Models\Estudio;
use App\Models\Servicio;
use Illuminate\Database\Seeder;

class ServicioSeeder extends Seeder
{
    public function run(): void
    {
        $servicios = [
            [
                'id' => 1,
                'nombre' => 'Paquete Salud',
                'precio' => 355,
                'imagen' => '/images/servicios/salud.webp',
                'descripcion' => 'Estudios básicos de sangre y orina para evaluación general preventiva y detección temprana de alteraciones.',
                'estudios' => ['Biometría Hemática', 'Química Sanguínea 6', 'Examen General de Orina'],
            ],
            [
                'id' => 2,
                'nombre' => 'Paquete Salud Integral',
                'precio' => 538,
                'imagen' => '/images/servicios/salud_integral.webp',
                'descripcion' => 'Incluye análisis sanguíneos, orina y coprológico para valoración digestiva y estado general del paciente.',
                'estudios' => ['Biometría Hemática', 'Química Sanguínea 6', 'Examen General de Orina', 'Coprológico'],
            ],
            [
                'id' => 3,
                'nombre' => 'Paquete Salud Integral Plus',
                'precio' => 733,
                'imagen' => '/images/servicios/salud_integral_plus.webp',
                'descripcion' => 'Perfil más completo con lípidos y electrolitos para evaluar metabolismo, función renal y cardiovascular.',
                'estudios' => ['Biometría', 'Química Sanguínea 4', 'Perfil de Lípidos', 'Electrolitos Séricos 6', 'Examen General de Orina'],
            ],
            [
                'id' => 4,
                'nombre' => 'Paquete Prequirúrgico',
                'precio' => 387,
                'imagen' => '/images/servicios/prequirurjico.webp',
                'descripcion' => 'Estudios esenciales de coagulación, sangre y orina para valoración previa segura a procedimientos quirúrgicos.',
                'estudios' => ['Biometría Hemática', 'Química Sanguínea 3', 'Grupo y RH', 'TP', 'TPT', 'Examen General de Orina'],
            ],
            [
                'id' => 5,
                'nombre' => 'Prenatal',
                'precio' => 593,
                'imagen' => '/images/servicios/prenatal.webp',
                'descripcion' => 'Análisis básicos y VDRL para control materno, detección de infecciones y seguimiento del embarazo.',
                'estudios' => ['Biometría Hemática', 'Química Sanguínea 3', 'Grupo y RH', 'VDRL', 'Examen General de Orina'],
            ],
            [
                'id' => 6,
                'nombre' => 'Perfil Vías Urinarias',
                'precio' => 511,
                'imagen' => '/images/servicios/perfil_vias_urinarias.webp',
                'descripcion' => 'Evaluación específica con examen general y urocultivo para detectar infecciones urinarias.',
                'estudios' => ['Examen General de Orina', 'Urocultivo'],
            ],
            [
                'id' => 7,
                'nombre' => 'Check Up General',
                'precio' => 799,
                'imagen' => '/images/servicios/check_up_general.webp',
                'descripcion' => 'Perfil amplio con química sanguínea extensa y estudios básicos para revisión médica integral.',
                'estudios' => ['Biometría Hemática', 'Química Sanguínea 30', 'Examen General de Orina', 'Coproparasitoscópico 1'],
            ],
            [
                'id' => 8,
                'nombre' => 'Control Diabetes',
                'precio' => 581,
                'imagen' => '/images/servicios/control_diabetes.webp',
                'descripcion' => 'Estudios enfocados en glucosa y hemoglobina glicosilada para monitoreo y control metabólico.',
                'estudios' => ['Biometría Hemática', 'Química Sanguínea 3', 'Examen General de Orina', 'Hemoglobina Glicosilada'],
            ],
        ];

        foreach ($servicios as $data) {
            $estudios = $data['estudios'];
            unset($data['estudios']);

            $servicio = Servicio::updateOrCreate(
                ['id' => $data['id']],
                $data
            );

            $estudioIds = [];
            foreach ($estudios as $estudioNombre) {
                $estudio = Estudio::firstOrCreate(['nombre' => $estudioNombre]);
                $estudioIds[] = $estudio->id;
            }

            $servicio->estudios()->sync($estudioIds);
        }
    }
}
