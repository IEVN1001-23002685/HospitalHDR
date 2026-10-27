<template>
    <div class="flex items-center justify-center min-h-screen px-4 bg-gray-50">
        <div class="text-center">
            <h1 class="font-bold text-gray-800 text-7xl">404</h1>
            <p class="mt-4 text-xl text-gray-600">Página no encontrada</p>
            <p class="mt-2 text-gray-500">La página que buscas no existe o ha sido movida.</p>
            <RouterLink to="/"
                class="inline-block px-8 py-3 mt-8 font-medium text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700">
                Volver al inicio
            </RouterLink>
        </div>
    </div>
</template>
