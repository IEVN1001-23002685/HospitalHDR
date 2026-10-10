<script setup>
import SectionHeader from '../components/SectionHeader.vue'
</script>
<template>
    <section class="max-w-4xl mx-auto px-5 py-12 md:py-20">
        <SectionHeader
            class="mb-10"
            eyebrow="Aviso Legal"
            title="Términos y Condiciones"
            level="h1"
            size="md"
            align="left"
            eyebrow-color="text-plata-600"
            title-color="text-azul-700"
        >
            <template #eyebrow>
                <span class="text-xs font-medium tracking-wide text-plata-600 md:text-sm">Aviso Legal</span>
            </template>
            <template #default>
                <span class="block">Términos y Condiciones</span>
                <span class="block mt-4 text-sm font-normal text-gray-500">Última actualización: Septiembre 2026</span>
            </template>
        </SectionHeader>

        <article class="space-y-8 text-gray-700 leading-relaxed">
            <div>
                <h2 class="text-2xl font-semibold text-azul-700 mb-3">1. Acceptance of terms</h2>
                <p>
                    Al acceder y utilizar el sitio web de <strong>Hospital Dr. Raúl Hernández</strong>
                    (hospitalhdr.com), aceptas los presentes términos y condiciones de uso.
                </p>
            </div>

            <div>
                <h2 class="text-2xl font-semibold text-azul-700 mb-3">2. Información del sitio</h2>
                <p>
                    Este sitio web tiene como finalidad proporcionar información sobre los servicios
                    médicos, especialidades y equipo profesional del Hospital Dr. Raúl Hernández.
                    La información publicada es de carácter general y no sustituye la consulta
                    médica presencial.
                </p>
            </div>

            <div>
                <h2 class="text-2xl font-semibold text-azul-700 mb-3">3. Uso de la información</h2>
                <p>El contenido de este sitio está protegido por las leyes de propiedad intelectual.
                    Queda prohibido:</p>
                <ul class="list-disc pl-6 mt-2 space-y-1">
                    <li>Reproducir, distribuir o modificar el contenido sin autorización</li>
                    <li>Usar el contenido para fines comerciales no autorizados</li>
                    <li>Suplantar la identidad del hospital o sus profesionales</li>
                </ul>
            </div>

            <div>
                <h2 class="text-2xl font-semibold text-azul-700 mb-3">4. Limitación de responsabilidad</h2>
                <p>
                    La información proporcionada en este sitio web se ofrece con fines informativos.
                    El hospital no se hace responsable por decisiones médicas tomadas con base
                    en la información publicada en este sitio. Siempre consulta a un profesional
                    de la salud.
                </p>
            </div>

            <div>
                <h2 class="text-2xl font-semibold text-azul-700 mb-3">5. Enlaces externos</h2>
                <p>
                    Este sitio puede contener enlaces a sitios web de terceros. No nos hacemos
                    responsables del contenido o prácticas de privacidad de dichos sitios.
                </p>
            </div>

            <div>
                <h2 class="text-2xl font-semibold text-azul-700 mb-3">6. Cambios en los términos</h2>
                <p>
                    Nos reservamos el derecho de modificar estos términos y condiciones en
                    cualquier momento. Los cambios serán efectivos desde su publicación en
                    este sitio.
                </p>
            </div>

            <div>
                <h2 class="text-2xl font-semibold text-azul-700 mb-3">7. Contacto</h2>
                <p>Para dudas sobre estos términos, contáctanos:</p>
                <ul class="list-disc pl-6 mt-2 space-y-1">
                    <li>Teléfono: <a href="tel:+524777141973" class="text-azul-600 hover:underline">477 714 19 73</a></li>
                    <li>Correo: <a href="mailto:contabilidad@hospitalhdr.com" class="text-azul-600 hover:underline">contabilidad@hospitalhdr.com</a></li>
                    <li>Dirección: 5 de Febrero 724, Col. Zona Centro, León, Gto. C.P. 37000</li>
                </ul>
            </div>
        </article>

        <div class="mt-12">
            <RouterLink to="/" class="text-azul-600 hover:underline font-medium">
                &larr; Volver al inicio
            </RouterLink>
        </div>
    </section>
</template>