<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);

        $this->call([
            CategoriaEspecialidadSeeder::class,
            EspecialidadSeeder::class,
            DoctorSeeder::class,
            ServicioSeeder::class,
        ]);
    }
}
