<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Sirve el HTML prerenderizado (SSG) cuando existe para la ruta solicitada.
 * Si no hay archivo prerenderizado, deja pasar la petición al flujo normal
 * (plantilla SPA o 404).
 */
class ServePrerendered
{
    public function handle(Request $request, Closure $next): Response
    {
        if (! $request->isMethod('GET') || ! $this->wantsHtml($request)) {
            return $next($request);
        }

        $file = $this->prerenderedFile($request->getPathInfo());

        if ($file === null || ! is_file($file)) {
            return $next($request);
        }

        return response(file_get_contents($file), 200, [
            'Content-Type' => 'text/html; charset=UTF-8',
        ])->header('Cache-Control', 'public, max-age=3600');
    }

    protected function wantsHtml(Request $request): bool
    {
        $accept = $request->header('Accept', '');

        return str_contains($accept, 'text/html')
            || str_contains($accept, '*/*');
    }

    protected function prerenderedFile(string $pathInfo): ?string
    {
        $path = trim($pathInfo, '/');

        if ($path === '') {
            $relative = 'index.html';
        } elseif ($path === 'up') {
            return null;
        } else {
            // La ruta no se normalizaba: '/..' llegaba a
            // public_path('prerendered/../index.html') y cualquier '..' salia del
            // directorio prerenderizado. Se descarta antes de tocar el disco.
            if (str_contains($path, '..')) {
                return null;
            }

            $relative = $path . '/index.html';
        }

        $base = realpath(public_path('prerendered'));

        if ($base === false) {
            return null;
        }

        // realpath resuelve '..' y enlaces simbolicos; se exige que el resultado
        // siga dentro de $base para cerrar la traversal con caracteres codificados.
        $file = realpath($base . DIRECTORY_SEPARATOR . $relative);

        if ($file === false || ! str_starts_with($file, $base . DIRECTORY_SEPARATOR)) {
            return null;
        }

        return $file;
    }
}