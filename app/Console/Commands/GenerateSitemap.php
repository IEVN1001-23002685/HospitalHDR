<?php

namespace App\Console\Commands;

use App\Models\Doctor;
use Illuminate\Console\Command;

class GenerateSitemap extends Command
{
    protected $signature = 'sitemap:generate
                            {--url= : URL base del sitio (ej: https://hospitalhdr.com). Si no se pasa, usa APP_URL del .env}';

    protected $description = 'Genera el sitemap.xml completo incluyendo rutas de Vue y slugs del directorio médico';

    public function handle(): void
    {
        $baseUrl = rtrim(
            $this->option('url') ?? config('app.url') ?? 'https://hospitalhdr.com',
            '/'
        );

        if (str_contains($baseUrl, '127.0.0.1') || str_contains($baseUrl, 'localhost')) {
            $this->warn("⚠️  La URL base es local ({$baseUrl}).");
            $this->warn("   Para producción usa: php artisan sitemap:generate --url=https://hospitalhdr.com");

            if (!$this->confirm('¿Continuar de todas formas?', false)) {
                $this->info('Operación cancelada.');
                return;
            }
        }

        $hoy = now()->toAtomString();

        $rutasEstaticas = [
            ['loc' => $baseUrl . '/',                  'priority' => '1.0', 'changefreq' => 'weekly'],
            ['loc' => $baseUrl . '/quienes-somos',     'priority' => '0.7', 'changefreq' => 'monthly'],
            ['loc' => $baseUrl . '/servicios',         'priority' => '0.8', 'changefreq' => 'monthly'],
            ['loc' => $baseUrl . '/directorio-medico', 'priority' => '0.9', 'changefreq' => 'weekly'],
            ['loc' => $baseUrl . '/politica-privacidad', 'priority' => '0.3', 'changefreq' => 'yearly'],
            ['loc' => $baseUrl . '/terminos-condiciones', 'priority' => '0.3', 'changefreq' => 'yearly'],
        ];

        $slugsDoctores = Doctor::whereNotNull('slug')->pluck('slug')->toArray();

        $rutasDoctores = array_map(fn(string $slug) => [
            'loc'        => $baseUrl . '/directorio-medico/' . $slug,
            'priority'   => '0.6',
            'changefreq' => 'monthly',
        ], $slugsDoctores);

        $todasLasRutas = array_merge($rutasEstaticas, $rutasDoctores);

        $xml  = '<?xml version="1.0" encoding="UTF-8"?>' . PHP_EOL;
        $xml .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . PHP_EOL;

        foreach ($todasLasRutas as $ruta) {
            $xml .= '  <url>' . PHP_EOL;
            $xml .= '    <loc>' . htmlspecialchars($ruta['loc']) . '</loc>' . PHP_EOL;
            $xml .= '    <lastmod>' . $hoy . '</lastmod>' . PHP_EOL;
            $xml .= '    <changefreq>' . $ruta['changefreq'] . '</changefreq>' . PHP_EOL;
            $xml .= '    <priority>' . $ruta['priority'] . '</priority>' . PHP_EOL;
            $xml .= '  </url>' . PHP_EOL;
        }

        $xml .= '</urlset>' . PHP_EOL;

        $destino = public_path('sitemap.xml');

        if (file_put_contents($destino, $xml) === false) {
            $this->error("Error al escribir en: {$destino}");
            $this->command->setStatusCode(1);
            return;
        }

        $total = count($todasLasRutas);
        $this->info("   Sitemap.xml generado en: {$destino}");
        $this->info("   Base URL : {$baseUrl}");
        $this->info("   Total URLs: {$total} (" . count($rutasEstaticas) . " estáticas + " . count($rutasDoctores) . " doctores)");
    }
}
