<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="utf-8">
    <title>Nuevo mensaje de contacto</title>
</head>

<body style="font-family: Arial, Helvetica, sans-serif; color: #1a1a1a; line-height: 1.6; padding: 24px;">
    <h1 style="color: #0074a7; font-size: 22px;">Nuevo mensaje de contacto</h1>

    <p><strong>Nombre:</strong> {{ $nombre }}</p>
    <p><strong>Correo:</strong> {{ $correo }}</p>
    <p><strong>Teléfono:</strong> {{ $telefono ?: 'No proporcionado' }}</p>

    <p><strong>Mensaje:</strong></p>
    <p style="white-space: pre-line; margin-top: 0;">{{ $mensaje }}</p>
</body>

</html>
