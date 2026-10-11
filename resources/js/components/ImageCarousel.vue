<script setup>
import { ref } from 'vue'

const props = defineProps({
    slides: {
        type: Array,
        required: true,
    },
    eyebrow: {
        type: String,
        default: '',
    },
    heading: {
        type: String,
        default: '',
    },
    regionLabel: {
        type: String,
        default: '',
    },
    previousLabel: {
        type: String,
        default: 'Anterior',
    },
    nextLabel: {
        type: String,
        default: 'Siguiente',
    },
    sidebarClass: {
        type: String,
        default: '',
    },
    itemWidthClass: {
        type: String,
        default: 'md:w-100',
    },
    imageClass: {
        type: String,
        default: '',
    },
})

const emit = defineEmits(['change', 'slide-click'])

const currentSlide = ref(0)
const slideElements = ref([])

const setSlideElement = (element, index) => {
    if (element) {
        slideElements.value[index] = element
    }
}

const goToSlide = (index) => {
    currentSlide.value = index

    const element = slideElements.value[index]

    if (!element) return

    element.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'start',
    })

    emit('change', index)
}

const nextSlide = () => {
    const nextIndex = (currentSlide.value + 1) % props.slides.length
    goToSlide(nextIndex)
}

const prevSlide = () => {
    const previousIndex = (currentSlide.value - 1 + props.slides.length) % props.slides.length
    goToSlide(previousIndex)
}
</script>

<template>
    <section
        class="flex flex-col items-center justify-center w-full gap-4 py-6 md:flex-row md:gap-12 md:h-screen"
        role="region"
        aria-roledescription="carousel"
        :aria-label="regionLabel"
    >
        <div
            class="flex flex-col items-start w-full md:w-1/5"
            :class="sidebarClass"
        >
            <slot name="header">
                <header class="w-full">
                    <span class="py-2 text-sm font-medium tracking-wide text-plata-700">
                        {{ eyebrow }}
                    </span>
                    <h2 class="py-2 text-4xl font-semibold text-azul-700 md:text-5xl">
                        {{ heading }}
                    </h2>
                </header>
            </slot>
            <aside class="flex flex-col gap-6 mt-8 md:mt-0">
                <p role="status" aria-live="polite" class="flex items-center justify-center gap-4">
                    <span class="pl-6 text-sm">
                        {{ String(currentSlide + 1).padStart(2, '0') }}
                    </span>
                    <hr class="w-10 border-2 border-gray-400" />
                    <span class="pr-6 text-sm">
                        {{ String(slides.length).padStart(2, '0') }}
                    </span>
                </p>
                <div class="flex items-center justify-center gap-4">
                    <button
                        type="button"
                        @click="prevSlide"
                        :aria-label="previousLabel"
                        class="flex items-center justify-center transition-colors duration-200 border-0 rounded-full h-14 w-14 bg-azul-800 text-azul-400 hover:bg-azul-950"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            fill="currentColor"
                            viewBox="0 0 16 16"
                            aria-hidden="true"
                            focusable="false"
                        >
                            <path
                                fill-rule="evenodd"
                                d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8"
                            />
                        </svg>
                    </button>
                    <button
                        type="button"
                        @click="nextSlide"
                        :aria-label="nextLabel"
                        class="flex items-center justify-center transition-colors duration-200 border-0 rounded-full h-14 w-14 bg-azul-800 text-azul-400 hover:bg-azul-950"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            fill="currentColor"
                            viewBox="0 0 16 16"
                            aria-hidden="true"
                            focusable="false"
                        >
                            <path
                                fill-rule="evenodd"
                                d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"
                            />
                        </svg>
                    </button>
                </div>
                <slot name="aside-extra" />
            </aside>
        </div>
        <figure
            class="flex items-start w-full overflow-x-auto scrollbar-none md:w-4/5"
            tabindex="0"
            @keydown.left.prevent="prevSlide"
            @keydown.right.prevent="nextSlide"
            aria-live="polite"
        >
            <ul class="flex items-center gap-6 md:gap-8">
                <li
                    v-for="(slide, index) in slides"
                    :key="slide.image"
                    role="group"
                    aria-roledescription="slide"
                    :aria-label="`${index + 1} de ${slides.length}`"
                    :ref="(el) => setSlideElement(el, index)"
                    class="w-4/5 shrink-0"
                    :class="itemWidthClass"
                >
                    <slot name="slide" :slide="slide" :index="index">
                        <img
                            :src="slide.image"
                            :alt="slide.alt"
                            class="w-full rounded-lg"
                            :class="imageClass"
                            width="268"
                            height="268"
                            loading="lazy"
                        />
                    </slot>
                </li>
            </ul>
        </figure>
    </section>
</template>
