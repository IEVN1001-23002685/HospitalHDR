<script setup>
import SectionHeader from "../components/SectionHeader.vue"
</script>
<template>
    <section class="max-w-4xl px-5 py-12 mx-auto md:py-20">
        <SectionHeader class="mb-10" eyebrow="Aviso Legal" title="Política de Privacidad" level="h1" size="md"
            align="left" eyebrow-color="text-plata-600" title-color="text-azul-700" />
        <p class="mt-4 text-sm text-gray-500">Última actualización: Septiembre 2026</p>
        <article class="space-y-8 leading-relaxed text-gray-700">
            <div>
                <h2 class="mb-3 text-2xl font-semibold text-azul-700">1. Identificación del responsable</h2>
                <p>
                    <strong>Hospital Dr. Raúl Hernández S.A. de C.V.</strong>, con domicilio en 5 de Febrero 724, Col.
                    Zona Centro, León, Guanajuato, C.P. 37000, es responsable del tratamiento de los datos personales
                    que nos proporciones.
                </p>
            </div>
            <div>
                <h2 class="mb-3 text-2xl font-semibold text-azul-700">2. Datos personales que recabamos</h2>
                <p>Podemos recabar los siguientes datos personales:</p>
                <ul class="pl-6 mt-2 space-y-1 list-disc">
                    <li>Nombre completo</li>
                    <li>Número telefónico</li>
                    <li>Correo electrónico</li>
                    <li>Datos de salud (cuando aplique para atención médica)</li>
                    <li>Información de navegación (cookies y tecnologías similares)</li>
                </ul>
            </div>
            <div>
                <h2 class="mb-3 text-2xl font-semibold text-azul-700">3. Finalidad del tratamiento</h2>
                <p>Tus datos personales serán utilizados para:</p>
                <ul class="pl-6 mt-2 space-y-1 list-disc">
                    <li>Proveer servicios de salud y atención médica</li>
                    <li>Contactarte para citas médicas y seguimiento</li>
                    <li>Mejorar la experiencia de navegación en nuestro sitio web</li>
                    <li>Cumplir obligaciones legales y regulatorias</li>
                </ul>
            </div>
            <div>
                <h2 class="mb-3 text-2xl font-semibold text-azul-700">4. Cookies</h2>
                <p>
                    Utilizamos cookies para mejorar tu experiencia en nuestro sitio web.
                    Puedes gestionar tus preferencias de cookies a través del banner de cookies
                    que se muestra al visitar nuestro sitio. Las cookies esenciales son necesarias
                    para el funcionamiento del sitio y no pueden ser desactivadas.
                </p>
            </div>
            <div>
                <h2 class="mb-3 text-2xl font-semibold text-azul-700">5. Derechos ARCO</h2>
                <p>
                    Tienes derecho a acceder, rectificar, cancelar u oponerte al tratamiento
                    de tus datos personales. Para ejercer estos derechos, puedes contactarnos
                    a través de nuestros canales de comunicación oficiales.
                </p>
            </div>
            <div>
                <h2 class="mb-3 text-2xl font-semibold text-azul-700">6. Seguridad de los datos</h2>
                <p>
                    Implementamos medidas de seguridad administrativas, técnicas y físicas
                    para proteger tus datos personales contra daño, pérdida, alteración,
                    destrucción o uso no autorizado.
                </p>
            </div>
            <div>
                <h2 class="mb-3 text-2xl font-semibold text-azul-700">7. Contacto</h2>
                <p>
                    Para cualquier duda sobre esta política de privacidad, puedes contactarnos:
                </p>
                <ul class="pl-6 mt-2 space-y-1 list-disc">
                    <li>Teléfono:
                        <a href="tel:+524777141973" class="text-azul-600 hover:underline">477 714 19 73</a>
                    </li>
                    <li>Correo:
                        <a href="mailto:contabilidad@hospitalhdr.com" class="text-azul-600 hover:underline">
                            contabilidad@hospitalhdr.com
                        </a>
                    </li>
                    <li>Dirección: 5 de Febrero 724, Col. Zona Centro, León, Gto. C.P. 37000</li>
                </ul>
            </div>
        </article>
        <div class="mt-12">
            <RouterLink to="/" class="font-medium text-azul-600 hover:underline">
                &larr; Volver al inicio
            </RouterLink>
        </div>
    </section>
</template>