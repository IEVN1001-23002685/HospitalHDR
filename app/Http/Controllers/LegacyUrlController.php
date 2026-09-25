<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

/**
 * Resuelve URLs heredadas (slugs corregidos) y no existentes.
 * Implementado como controlador para ser compatible con `php artisan route:cache`.
 */
class LegacyUrlController extends Controller
{
    public function redirect(string $to): RedirectResponse
    {
        return redirect($to, 301);
    }

    public function resolve(Request $request, ?string $slug = null): never
    {
        $path = '/' . ltrim($slug ?? '', '/');

        if (in_array($path, config('redirects.gone_urls', []), true)) {
            abort(410);
        }

        abort(404);
    }
}