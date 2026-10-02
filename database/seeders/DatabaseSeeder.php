<?php

namespace Database\Seeders;

use App\Models\User;
use App\Services\ContentSync;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);

        $counts = app(ContentSync::class)->sync();

        $this->command->info('Contenido canónico sincronizado: ' . json_encode($counts, JSON_UNESCAPED_UNICODE));
    }
}