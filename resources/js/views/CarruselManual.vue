<template>
    <section class="flex w-full gap-96">
        <div class="flex flex-col items-start justify-between w-1/4 h-135">
            <header class="md:w-105">
                <span class="py-2 text-lg">Actualidad médica</span>
                <h2 class="py-2 text-5xl">Campañas de salud del hospital</h2>
            </header>
            <aside class="flex flex-col gap-6">
                <div class="flex items-center justify-center gap-4">
                    <span class="pl-6 text-sm">01</span>
                    <hr class="w-10 border-2 border-gray-400">
                    <span class="pr-6 text-sm">02</span>
                </div>
                <div class="flex items-center justify-center gap-4">
                    <button
                        class="flex items-center justify-center transition-colors duration-200 border-0 rounded-full h-14 w-14 bg-azul-950 text-azul-300 hover:bg-azul-900">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor"
                            viewBox="0 0 16 16">
                            <path fill-rule="evenodd"
                                d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8" />
                        </svg>
                    </button>
                    <button
                        class="flex items-center justify-center transition-colors duration-200 border-0 rounded-full h-14 w-14 bg-azul-950 text-azul-300 hover:bg-azul-900">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor"
                            viewBox="0 0 16 16">
                            <path fill-rule="evenodd"
                                d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8" />
                        </svg>
                    </button>
                </div>
            </aside>
        </div>
        <article class="w-3/4 overflow-hidden">
            <figure class="flex">
                <div class="w-115 shrink-0">
                    Diapositiva 1
                </div>                
                <div class="w-115 shrink-0">
                    Diapositiva 2
                </div>                
                <div class="w-115 shrink-0">
                    Diapositiva 3
                </div>                
            </figure>
        </article>
    </section>
</template>

<script setup>
import { ref } from 'vue'

const diapisitivaActual = ref(0)


</script>
