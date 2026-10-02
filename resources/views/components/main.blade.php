@props([
    'title' => null,
    'description' => null,
    'image' => null,
    'url' => null,
    'jsonld' => null,
])

@php
    $siteName = 'Hospital Dr. Raúl Hernández';
    $baseUrl = rtrim(config('app.url'), '/');
    $metaTitle = $title ?? $siteName;
    $metaImage = $image ?? asset('images/nosotros/portada.jpg');
    $metaUrl = $url ?? $baseUrl . request()->getPathInfo();
    $metaDescription = Str::limit(
        $description ?? 'Hospital privado 24 horas en León, Guanajuato. Atención médica especializada, emergencia, hospitalización y paquetes de maternidad.',
        160,
        ''
    );
    $organizationPath = resource_path('structured-data/hospital/organization.json');
    $organizationJson = file_exists($organizationPath) ? file_get_contents($organizationPath) : null;
    $jsonLdScripts = $jsonld ? (is_array($jsonld) ? $jsonld : [$jsonld]) : [];
@endphp

<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" class="scrollbar-thumb-azul-600 scrollbar-track-white">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="author" content="{{ $siteName }}">
    <meta name="robots" content="index, follow">
    <meta name="description" content="{{ $metaDescription }}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="{{ $siteName }}">
    <meta property="og:locale" content="es_MX">
    <meta property="og:title" content="{{ $metaTitle }}">
    <meta property="og:description" content="{{ $metaDescription }}">
    <meta property="og:image" content="{{ $metaImage }}">
    <meta property="og:url" content="{{ $metaUrl }}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="{{ $metaTitle }}">
    <meta name="twitter:description" content="{{ $metaDescription }}">
    <meta name="twitter:image" content="{{ $metaImage }}">
    <meta name="apple-mobile-web-app-title" content="{{ $siteName }}">
    <link rel="canonical" href="{{ $metaUrl }}">
    <link rel="icon" type="image/png" href="{{ asset('icons/favicon-96x96.png') }}" sizes="96x96">
    <link rel="icon" type="image/svg+xml" href="{{ asset('icons/favicon.svg') }}">
    <link rel="shortcut icon" href="{{ asset('icons/favicon.ico') }}">
    <link rel="apple-touch-icon" sizes="180x180" href="{{ asset('icons/apple-touch-icon.png') }}">
    <link rel="manifest" href="{{ asset('icons/site.webmanifest') }}">
    @if ($organizationJson)
        <script type="application/ld+json">{!! $organizationJson !!}</script>
    @endif
    @foreach ($jsonLdScripts as $jsonLdScript)
        <script type="application/ld+json">{!! json_encode($jsonLdScript, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) !!}</script>
    @endforeach
    @if (file_exists(public_path('build/manifest.json')) || file_exists(public_path('hot')))
        @vite(['resources/css/app.css', 'resources/js/app.js'])
    @endif
    <title>{{ $metaTitle }}</title>
</head>

<body class="font-aeonik" id="app"></body>

</html>