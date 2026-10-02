<?php

namespace App\Console\Commands;

use App\Services\ContentSync;
use Illuminate\Console\Command;

class SyncContent extends Command
{
    protected $signature = 'content:sync';

    protected $description = 'Sincroniza la BD con los datos canónicos del frontend (resources/js/data/*.json)';

    public function handle(ContentSync $sync): int
    {
        $counts = $sync->sync();

        $this->info('Contenido sincronizado desde los JSON canónicos:');
        foreach ($counts as $entidad => $total) {
            $this->line("   - {$entidad}: {$total}");
        }

        return self::SUCCESS;
    }
}