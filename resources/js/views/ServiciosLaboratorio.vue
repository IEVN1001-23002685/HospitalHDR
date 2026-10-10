<script setup>
import { ref } from 'vue'
import { servicios } from '../data/servicios.js'
import SectionHeader from '../components/SectionHeader.vue'

const listaServicios = ref(servicios)
const servicioInicial = servicios[0]
const servicioActivo = ref(servicioInicial)

const seleccionarServicio = (servicio) => {
    servicioActivo.value = servicio
}
</script>

<template>
    <section class="flex flex-col items-center justify-center md:h-11/12 md:py-12">
        <SectionHeader
            class="w-full place-items-center md:w-5xl"
            eyebrow="Nuestros servicios"
            title="Servicios médicos y promociones"
            level="h1"
            size="lg"
            align="center"
            eyebrow-color="text-plata-600"
            title-color="text-azul-600"
        />
        <article class="flex flex-col w-full gap-4 md:flex-row md:items-center md:justify-center md:gap-0">
            <nav class="md:w-1/3">
                <ul class="space-y-4">
                    <li v-for="servicio in listaServicios" :key="servicio.id" class="cursor-pointer"
                        @click="seleccionarServicio(servicio)"
                        :class="servicioActivo.id === servicio.id ? 'md:text-3xl font-semibold text-xl' : 'text-gray-500 text-base'">
                        {{ servicio.nombre }}
                    </li>
                </ul>
            </nav>
            <figure class="relative overflow-hidden md:w-2/3 rounded-2xl aspect-335/335 md:aspect-1163/654">
                <img :src="servicioActivo.imagen" :alt="servicioActivo.nombre" class="object-cover w-full h-full"
                    width="335" height="335" fetchpriority="high" decoding="async" loading="eager">
                <header
                    class="absolute w-full p-2 m-2 space-y-2 md:shadow-md md:p-8 md:max-w-sm bg-white/70 md:backdrop-blur-md rounded-2xl md:top-8 md:left-8 top-2 max-w-68">
                    <h2 class="font-semibold text-black md:text-3xl">
                        {{ servicioActivo.nombre }}
                    </h2>
                    <p class="text-xs text-gray-600 md:block md:text-base">
                        {{ servicioActivo.descripcion }}
                    </p>
                    <span class="text-lg font-bold text-black md:text-xl">
                        ${{ servicioActivo.precio }}
                    </span>
                </header>
                <footer
                    class="absolute bottom-0 left-0 z-10 w-full p-2 md:p-12 bg-linear-to-t from-black to-transparent">
                    <h3 class="sr-only md:text-gray-200 md:not-sr-only md:text-2xl md:mb-4">
                        Estudios incluidos
                    </h3>
                    <ul class="space-y-2">
                        <li v-for="(estudio, index) in servicioActivo.estudios" :key="index"
                            class="text-sm text-gray-200 list-disc md:text-lg">
                            {{ estudio }}
                        </li>
                    </ul>
                </footer>
            </figure>
        </article>
    </section>
</template>