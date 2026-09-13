<?php

namespace Database\Seeders;

use App\Models\CategoriaEspecialidad;
use Illuminate\Database\Seeder;

class CategoriaEspecialidadSeeder extends Seeder
{
    public function run(): void
    {
        $categorias = [
            'Clínicas',
            'Quirúrgicas',
            'Diagnóstico',
            'Rehabilitación',
            'Odontológicas',
        ];

        foreach ($categorias as $nombre) {
            CategoriaEspecialidad::updateOrCreate(['nombre' => $nombre]);
        }
    }
}
