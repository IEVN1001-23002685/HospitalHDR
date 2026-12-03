<?php

namespace App\Http\Controllers;

use App\Mail\ContactMessage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Throwable;

class ContactController extends Controller
{
    /**
     * Validate the contact form and send the message by email.
     */
    public function __invoke(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'nombre' => ['required', 'string', 'max:100'],
            'correo' => ['required', 'email', 'max:150'],
            'telefono' => ['nullable', 'string', 'max:30'],
            'mensaje' => ['required', 'string', 'max:2000'],
        ], [
            'nombre.required' => 'Escribe tu nombre completo.',
            'nombre.max' => 'El nombre no puede exceder los 100 caracteres.',
            'correo.required' => 'Escribe tu correo electrónico.',
            'correo.email' => 'Escribe un correo electrónico válido.',
            'correo.max' => 'El correo no puede exceder los 150 caracteres.',
            'telefono.max' => 'El teléfono no puede exceder los 30 caracteres.',
            'mensaje.required' => 'Escribe tu mensaje.',
            'mensaje.max' => 'El mensaje no puede exceder los 2000 caracteres.',
        ]);

        try {
            Mail::to(config('mail.contact_address'))
                ->send(new ContactMessage(
                    nombre: $validated['nombre'],
                    correo: $validated['correo'],
                    telefono: $validated['telefono'] ?? null,
                    mensaje: $validated['mensaje'],
                ));
        } catch (Throwable $e) {
            Log::error('Error al enviar el formulario de contacto: '.$e->getMessage());

            return response()->json([
                'message' => 'No pudimos enviar tu mensaje. Intenta de nuevo más tarde.',
            ], 500);
        }

        return response()->json([
            'message' => '¡Gracias! Tu mensaje fue enviado correctamente.',
        ]);
    }
}
