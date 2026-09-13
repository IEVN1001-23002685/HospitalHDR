<template>
    <div class="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div class="text-center">
            <h1 class="text-7xl font-bold text-gray-800">404</h1>
            <p class="text-xl text-gray-600 mt-4">Página no encontrada</p>
            <p class="text-gray-500 mt-2">La página que buscas no existe o ha sido movida.</p>
            <RouterLink
                to="/"
                class="mt-8 inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
                Volver al inicio
            </RouterLink>
        </div>
    </div>
</template>
