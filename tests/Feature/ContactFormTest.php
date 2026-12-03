<?php

use App\Mail\ContactMessage;
use Illuminate\Support\Facades\Mail;

test('contact form sends an email with the submitted data', function () {
    Mail::fake();

    $response = $this->postJson('/contacto', [
        'nombre' => 'María López',
        'correo' => 'maria@example.com',
        'telefono' => '477 123 4567',
        'mensaje' => 'Quisiera información sobre paquetes.',
    ]);

    $response->assertOk()->assertJson([
        'message' => '¡Gracias! Tu mensaje fue enviado correctamente.',
    ]);

    Mail::assertSent(ContactMessage::class, function (ContactMessage $mail) {
        return $mail->nombre === 'María López'
            && $mail->correo === 'maria@example.com'
            && $mail->telefono === '477 123 4567'
            && $mail->mensaje === 'Quisiera información sobre paquetes.'
            && $mail->hasTo(config('mail.contact_address'));
    });
});

test('contact form validates required fields', function () {
    Mail::fake();

    $response = $this->postJson('/contacto', []);

    $response->assertUnprocessable()
        ->assertJsonValidationErrors(['nombre', 'correo', 'mensaje']);

    Mail::assertNothingSent();
});
