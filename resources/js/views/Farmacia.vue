<script setup>
import { ref } from 'vue'

const currentSlide = ref(0)

const slides = [
    {
        image: '/images/Home/acontecimientos/11-abril-dia-mundial-del-parkinson.webp',
        alt: 'Campaña del Día Mundial del Parkinson'
    },
    {
        image: '/images/Home/acontecimientos/13-julio-dia-internacional-del-tdah.webp',
        alt: 'Campaña del Día Internacional del TDAH'
    },
    {
        image: '/images/Home/acontecimientos/13-julio-dia-internacional-del-sarcoma.webp',
        alt: 'Campaña del Día Internacional del Sarcoma'
    },
    {
        image: '/images/Home/acontecimientos/4-septiembre-dia-mundial-de-la-salud-sexual.webp',
        alt: 'Campaña del Día Mundial de la Salud Sexual'
    },
    {
        image: '/images/Home/acontecimientos/8-septiembre-dia-mundial-de-la-fibrosis-quistica.webp',
        alt: 'Campaña del Día Mundial de la Fibrosis Quística'
    },
    {
        image: '/images/Home/acontecimientos/10-septiembre-dia-mundial-prevencion-del-suicidio.webp',
        alt: 'Campaña del Día Mundial para la Prevención del Suicidio'
    },
    {
        image: '/images/Home/acontecimientos/17-septiembre-dia-mundial-de-la-seguridad-del-paciente.webp',
        alt: 'Campaña del Día Mundial de la Seguridad del Paciente'
    },
    {
        image: '/images/Home/acontecimientos/21-septiembre-dia-mundial-del-alzheimer.webp',
        alt: 'Campaña del Día Mundial del Alzheimer'
    },
    {
        image: '/images/Home/acontecimientos/29-septiembre-dia-mundial-del-corazon.webp',
        alt: 'Campaña del Día Mundial del Corazón'
    }
]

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
        inline: 'start'
    })
}

const nextSlide = () => {
    const nextIndex =
        (currentSlide.value + 1) % slides.length

    goToSlide(nextIndex)
}

const prevSlide = () => {
    const previousIndex =
        (currentSlide.value - 1 + slides.length) % slides.length

    goToSlide(previousIndex)
}
</script>
<template>
    <section class="grid grid-cols-1 py-3 md:grid-cols-2 md:py-6 place-content-center place-items-center">
        <header class="text-center md:col-span-2">
            <span class="text-xs font-medium tracking-wide md:text-sm text-plata-600">
                Lucía del Hospital Dr. Raúl Hernández
            </span>
            <h1 class="py-2 text-3xl font-medium text-center md:text-6xl text-azul-600">
                Farmacia Lucía
            </h1>
        </header>
        <article class="my-2 space-y-4 md:py-24 md:row-start-2 place-content-center place-items-center md:my-0">
            <p class="text-base md:text-lg text-plata-900">
                La <strong>Farmacia Lucía del Hospital Dr. Raúl Hernández</strong> forma parte de los servicios que
                integran la atención médica del hospital, con el propósito de facilitar a pacientes y familiares el
                acceso oportuno a los medicamentos e insumos requeridos durante su tratamiento. Su operación se
                encuentra respaldada por la normativa sanitaria vigente, ofreciendo un servicio alineado con los
                estándares establecidos para establecimientos farmacéuticos en el estado de Guanajuato.
            </p>
            <p class="text-base md:text-lg text-plata-900">
                De acuerdo con el <strong>Padrón Oficial de Farmacias de la Secretaría de Salud de Guanajuato,
                </strong> la Farmacia Lucía cuenta con licencia sanitaria vigente y está autorizada
                para la dispensación y manejo de medicamentos sujetos a regulación especial, incluyendo
                estupefacientes de la Fracción I, psicotrópicos de las Fracciones II y III, así como vacunas,
                toxoides, sueros de origen animal, antitoxinas y hemoderivados. Estas autorizaciones reflejan el
                cumplimiento de los requisitos sanitarios aplicables para la operación de una farmacia hospitalaria.
            </p>
            <p class="text-base md:text-lg text-plata-900">
                Como parte del Hospital Dr. Raúl Hernández, la farmacia contribuye a brindar continuidad en la
                atención médica, permitiendo que los pacientes puedan obtener los medicamentos prescritos dentro del
                mismo entorno hospitalario. Su integración con los servicios del hospital favorece una atención más
                eficiente y segura, respaldada por las disposiciones de las autoridades sanitarias competentes.
            </p>
        </article>
        <figure class="md:py-24 md:row-start-2 place-content-center place-items-center">
            <img src="/images/farmacia/farmacia-lucia-del-hospital-raul-hernadez.webp"
                alt="Farmacia Lucía del Hospital Dr. Raúl Hernández" class="w-full rounded-2xl" width="335" height="222"
                fetchpriority="high" decoding="async" loading="eager">
        </figure>
    </section>
    <section class="flex flex-col items-center justify-center w-full gap-4 py-6 md:flex-row md:gap-12 md:h-screen">
        <div class="flex flex-col items-start justify-between w-full md:w-1/5 md:h-[85%]">
            <header class="w-full ">
                <span class="py-2 text-sm font-medium tracking-wide text-plata-700">
                    Medicamentos y promociones de la Farmacia Lucía
                </span>
                <h2 class="py-2 text-4xl font-semibold text-azul-700 md:text-5xl">
                    Medicamentos disponibles en Farmacia Lucía del Hospital Dr. Raúl Hernández
                </h2>
            </header>
            <aside class="flex flex-col gap-6 mt-8 md:mt-0">
                <div class="flex items-center justify-center gap-4">
                    <span class="pl-6 text-sm">
                        {{ String(currentSlide + 1).padStart(2, '0') }}
                    </span>
                    <hr class="w-10 border-2 border-gray-400">
                    <span class="pr-6 text-sm">
                        {{ String(slides.length).padStart(2, '0') }}
                    </span>
                </div>
                <div class="flex items-center justify-center gap-4">
                    <button @click="prevSlide"
                        class="flex items-center justify-center transition-colors duration-200 border-0 rounded-full h-14 w-14 bg-azul-800 text-azul-400 hover:bg-azul-950"
                        aria-label="Campaña anterior">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor"
                            viewBox="0 0 16 16">
                            <path fill-rule="evenodd"
                                d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8" />
                        </svg>
                    </button>
                    <button @click="nextSlide"
                        class="flex items-center justify-center transition-colors duration-200 border-0 rounded-full h-14 w-14 bg-azul-800 text-azul-400 hover:bg-azul-950"
                        aria-label="Siguiente campaña">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor"
                            viewBox="0 0 16 16">
                            <path fill-rule="evenodd"
                                d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8" />
                        </svg>
                    </button>
                </div>
            </aside>
        </div>
        <figure class="flex items-start w-full overflow-x-auto scrollbar-none md:w-4/5" aria-live="polite">
            <div class="flex items-center gap-6 md:gap-8">
                <picture v-for="(slide, index) in slides" :key="index"
                    :ref="(element) => setSlideElement(element, index)" class="w-4/5 shrink-0 md:w-150">
                    <img :src="slide.image" :alt="slide.alt" class="w-full rounded-lg md:md:max-h-160 md:max-h-120"
                        width="268" height="268" loading="lazy">
                </picture>
            </div>
        </figure>
    </section>
</template>