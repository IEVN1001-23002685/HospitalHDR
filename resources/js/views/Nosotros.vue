<script setup>
import { reactive, ref } from 'vue'
import SectionHeader from '../components/SectionHeader.vue'

const form = reactive({
    nombre: '',
    correo: '',
    telefono: '',
    mensaje: '',
})

const enviando = ref(false)
const estado = ref(null)
const mensajeEstado = ref('')

async function enviarContacto() {
    if (enviando.value) {
        return
    }

    enviando.value = true
    estado.value = null
    mensajeEstado.value = ''

    try {
        const csrfToken = document
            .querySelector('meta[name="csrf-token"]')
            ?.getAttribute('content')

        const response = await fetch('/contacto', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'X-CSRF-TOKEN': csrfToken ?? '',
            },
            body: JSON.stringify(form),
        })

        const data = await response.json().catch(() => ({}))

        if (!response.ok) {
            throw new Error(data.message ?? 'No pudimos enviar tu mensaje.')
        }

        estado.value = 'exito'
        mensajeEstado.value = data.message ?? '¡Gracias! Tu mensaje fue enviado correctamente.'
        form.nombre = ''
        form.correo = ''
        form.telefono = ''
        form.mensaje = ''
    } catch (error) {
        estado.value = 'error'
        mensajeEstado.value = error.message || 'No pudimos enviar tu mensaje. Intenta de nuevo.'
    } finally {
        enviando.value = false
    }
}
</script>

<template>
    <section class="py-3">
        <SectionHeader eyebrow="Comprometidos con tu bienestar" title="Dr. Raúl Hernández" level="h1" size="lg"
            align="center" eyebrow-color="text-plata-600" title-color="text-azul-600" class="py-2" />
        <article class="grid items-center gap-8 mx-auto md:gap-20 md:w-5/6 lg:grid-cols-2">
            <figure>
                <img src="/images/nosotros/portada.jpg" alt="Equipo médico del hospital" width="1320" height="1980"
                    class="object-cover rounded-3xl">
            </figure>
            <div class="space-y-12">
                <div class="p-8 border shadow-md backdrop-blur-sm rounded-3xl bg-azul-200 border-azul-300">
                    <h2 class="mb-4 text-3xl font-semibold text-azul-900">
                        Trayectoria del Hospital Dr. Raúl Hernández
                    </h2>
                    <p class="leading-relaxed text-azul-900">
                        El Hospital <strong>HR Raúl Hernández</strong> es una institución privada de salud ubicada en
                        León, Guanajuato, con más de 30 años de trayectoria. Inició sus actividades como C.M.Q. Raúl
                        Hernández y, con el paso del tiempo, evolucionó hasta consolidarse como un hospital con
                        infraestructura, especialidades y tecnología orientadas a brindar atención integral a la
                        comunidad.
                    </p>
                </div>
                <div class="p-8 border shadow-md backdrop-blur-sm rounded-3xl bg-azul-200 border-azul-300">
                    <h2 class="mb-4 text-3xl font-semibold text-azul-900">
                        Nuestra misión en el Hospital Dr. Raúl Hernández
                    </h2>
                    <p class="leading-relaxed text-azul-900">
                        Contribuir a mejorar la calidad de vida mediante una atención médica completa, confiable y al
                        alcance de todos.
                    </p>
                </div>
                <div class="p-8 border shadow-md backdrop-blur-sm rounded-3xl bg-azul-200 border-azul-300">
                    <h2 class="mb-4 text-3xl font-semibold text-azul-900">
                        Nuestra visión en el Hospital Dr. Raúl Hernández
                    </h2>
                    <p class="leading-relaxed text-azul-900">
                        Ser un hospital que cuente con la más alta preparación y capacidad profesional en sinergía con
                        tecnología de vanguardia, brindando un servicio de excelencia.
                    </p>
                </div>
            </div>
        </article>
    </section>
    <section class="px-4 py-4 my-16 bg-azul-100 md:p-12 rounded-3xl">
        <SectionHeader eyebrow="Valores" title="Nuestros valores en el Hospital Dr. Raúl Hernández" level="h2" size="md"
            align="center" eyebrow-color="text-plata-700" title-color="text-azul-700" />
        <article class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div class="p-8 transition border shadow-md rounded-3xl hover:shadow-xl bg-azul-200 border-azul-300">
                <h3 class="mb-2 text-xl font-semibold text-azul-950">Honestidad</h3>
                <p class="text-azul-900">Actuamos con transparencia y ética profesional.</p>
            </div>
            <div class="p-8 transition border shadow-md rounded-3xl hover:shadow-xl bg-azul-200 border-azul-300">
                <h3 class="mb-2 text-xl font-semibold text-azul-950">Disciplina</h3>
                <p class="text-azul-900">Trabajamos con orden, constancia y compromiso.</p>
            </div>
            <div class="p-8 transition border shadow-md rounded-3xl hover:shadow-xl bg-azul-200 border-azul-300">
                <h3 class="mb-2 text-xl font-semibold text-azul-950">Proactividad</h3>
                <p class="text-azul-900">Nos anticipamos a las necesidades del paciente.</p>
            </div>
            <div class="p-8 transition border shadow-md rounded-3xl hover:shadow-xl bg-azul-200 border-azul-300">
                <h3 class="mb-2 text-xl font-semibold text-azul-950">Perseverancia</h3>
                <p class="text-azul-900">Buscamos soluciones hasta lograr resultados.</p>
            </div>
            <div class="p-8 transition border shadow-md rounded-3xl hover:shadow-xl bg-azul-200 border-azul-300">
                <h3 class="mb-2 text-xl font-semibold text-azul-950">Adaptabilidad</h3>
                <p class="text-azul-900">Evolucionamos junto a la tecnología médica.</p>
            </div>
            <div class="p-8 transition border shadow-md rounded-3xl hover:shadow-xl bg-azul-200 border-azul-300">
                <h3 class="mb-2 text-xl font-semibold text-azul-950">Responsabilidad</h3>
                <p class="text-azul-900">Asumimos cada caso con compromiso total.</p>
            </div>
        </article>
    </section>
    <section>
        <SectionHeader eyebrow="Video institucional" title="Institucionalidad del Hospital Dr. Raúl Hernández"
            level="h2" size="md" align="center" eyebrow-color="text-plata-700" title-color="text-azul-700" />
        <figure>
            <video controls playsinline preload="metadata" poster="/images/nosotros/portadavideo.jpeg"
                class="w-full rounded-3xl" aria-label="Video institucional del Hospital Dr. Raúl Hernández">
                <source src="/video/institucional_HR2.mp4" type="video/mp4">
                <track kind="captions" src="" srclang="es" label="Español">
            </video>
        </figure>
    </section>
    <section id="contacto" class="px-4 py-4 mt-16 bg-azul-100 md:p-12 rounded-3xl scroll-mt-28">
        <SectionHeader eyebrow="Contacto" title="Atencion en Dr. Raúl Hernández" level="h2" size="md" align="center"
            eyebrow-color="text-plata-700" title-color="text-azul-700" />
        <div class="grid gap-8 px-2 lg:grid-cols-2">
            <div class="p-8 border shadow-md rounded-3xl bg-white/80 border-azul-300">
                <h2 id="titulo-atencion" class="mb-4 text-2xl font-semibold text-azul-900">
                    ¿Necesitas información?
                </h2>
                <p class="leading-relaxed text-azul-900/80">
                    Estamos para atenderte. En Hospital HDR, te brindamos
                    orientación y atención personalizada para resolver tus
                    dudas sobre nuestros servicios hospitalarios,
                    especialidades médicas y atención al paciente.
                </p>
                <h3 class="mt-6 mb-3 text-lg font-semibold text-azul-900">Contáctanos</h3>
                <address class="space-y-3 not-italic text-azul-900/80">
                    <p>
                        Hospital HDR - León, Guanajuato
                    </p>
                    <p>
                        <strong class="font-semibold text-azul-900">Dirección:</strong>
                        5 de Febrero 724, Col. Zona Centro, León, Gto. C.P. 37000
                    </p>
                    <p>
                        <strong class="font-semibold text-azul-900">Teléfono:</strong>
                        <a href="tel:+524777141973"
                            class="font-medium underline-offset-4 text-azul-700 hover:underline">
                            477 714 19 73
                        </a>
                    </p>
                    <p>
                        <strong class="font-semibold text-azul-900">Email:</strong>
                        <a href="mailto:contabilidad@hospitalhdr.com"
                            class="font-medium underline-offset-4 text-azul-700 hover:underline">
                            contabilidad@hospitalhdr.com
                        </a>
                    </p>
                </address>
                <div class="flex flex-col gap-8 mt-6 sm:flex-row">
                    <a href="https://wa.me/5247771418266" target="_blank" rel="noopener noreferrer"
                        aria-label="Contactar a Hospital HDR por WhatsApp"
                        class="inline-flex items-center justify-center flex-1 gap-2 px-6 py-3 font-semibold text-lg text-[#171717] transition bg-[#25D366] rounded-full hover:bg-[#1EBE57] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
                            class="w-6 h-6" aria-hidden="true">
                            <path
                                d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
                        </svg>
                        WhatsApp
                    </a>
                    <a href="tel:+524777141973" aria-label="Llamar al Hospital Dr. Raúl Hernández"
                        class="inline-flex items-center justify-center flex-1 gap-2 px-6 py-3 font-semibold text-white transition rounded-full bg-azul-600 hover:bg-azul-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azul-600">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
                            class="w-5 h-5" aria-hidden="true">
                            <path
                                d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.32.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                        </svg>
                        Llamar ahora
                    </a>
                </div>
            </div>
            <div class="p-8 border shadow-md rounded-3xl bg-white/80 border-azul-300">
                <h2 class="mb-4 text-2xl font-semibold text-azul-900">
                    ¿Cómo podemos ayudarte?
                </h2>
                <p class="leading-relaxed text-azul-900/80">
                    Envíanos tus dudas o comentarios a través del
                    siguiente formulario. Nuestro equipo de atención
                    al paciente se pondrá en contacto contigo
                    a la brevedad.
                </p>
                <form @submit.prevent="enviarContacto" class="mt-6 space-y-5">
                    <div class="flex flex-col gap-2">
                        <label for="nombre" class="text-sm font-medium text-azul-900">
                            Nombre completo
                        </label>
                        <input v-model.trim="form.nombre" type="text" id="nombre" name="nombre"
                            placeholder="¿Cuál es tu nombre completo?" autocomplete="name" required
                            class="w-full px-4 py-3 transition bg-white border text-azul-900 rounded-2xl border-azul-300 placeholder:text-azul-900/40 focus:border-azul-500 focus:outline-none focus:ring-2 focus:ring-azul-300">
                    </div>
                    <div class="flex flex-col gap-2">
                        <label for="correo" class="text-sm font-medium text-azul-900">
                            Correo electrónico
                        </label>
                        <input v-model.trim="form.correo" type="email" id="correo" name="correo"
                            placeholder="¿Cuál es tu correo electrónico?" autocomplete="email" required
                            class="w-full px-4 py-3 transition bg-white border text-azul-900 rounded-2xl border-azul-300 placeholder:text-azul-900/40 focus:border-azul-500 focus:outline-none focus:ring-2 focus:ring-azul-300">
                    </div>
                    <div class="flex flex-col gap-2">
                        <label for="telefono" class="text-sm font-medium text-azul-900">
                            Número de teléfono
                        </label>
                        <input v-model.trim="form.telefono" type="tel" id="telefono" name="telefono"
                            placeholder="¿Cuál es tu número de teléfono?" autocomplete="tel"
                            class="w-full px-4 py-3 transition bg-white border text-azul-900 rounded-2xl border-azul-300 placeholder:text-azul-900/40 focus:border-azul-500 focus:outline-none focus:ring-2 focus:ring-azul-300">
                    </div>
                    <div class="flex flex-col gap-2">
                        <label for="mensaje" class="text-sm font-medium text-azul-900">
                            ¿En qué podemos apoyarte?
                        </label>
                        <textarea v-model.trim="form.mensaje" id="mensaje" name="mensaje"
                            placeholder="Escribe tus dudas o comentarios" rows="5" required
                            class="w-full px-4 py-3 transition bg-white border resize-y text-azul-900 rounded-2xl border-azul-300 placeholder:text-azul-900/40 focus:border-azul-500 focus:outline-none focus:ring-2 focus:ring-azul-300"></textarea>
                    </div>
                    <button type="submit" :disabled="enviando"
                        class="w-full px-6 py-3 font-semibold text-white transition rounded-full bg-azul-600 hover:bg-azul-700 md:w-auto disabled:cursor-not-allowed disabled:opacity-60">
                        {{ enviando ? 'Enviando…' : 'Enviar mensaje' }}
                    </button>
                    <p v-if="mensajeEstado" role="status" aria-live="polite"
                        :class="estado === 'exito' ? 'text-sm font-medium text-green-700' : 'text-sm font-medium text-red-700'">
                        {{ mensajeEstado }}
                    </p>
                </form>
            </div>
        </div>
    </section>
</template>