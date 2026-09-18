    <template>
        <footer class="px-5 md:px-20">
            <div class="flex flex-col md:flex-row md:items-center">
                <picture class="md:w-1/4">
                    <img src="/icons/HospitalDrRaulHernadez_vertical.svg" width="366" height="366" class="w-full h-full"
                        decoding="async" loading="lazy" alt="Logo pie pagina">
                </picture>
                <nav aria-label="Footer Navigation"
                    class="flex flex-col gap-8 py-4 md:items-center md:w-3/4 md:flex-row md:py-0 md:justify-around">
                    <div class="space-y-3">
                        <h3 class="text-xl font-semibold text-azul-700">Servicios</h3>
                        <ul class="space-y-2">
                            <li><RouterLink to="/servicios" class="hover:underline text-plata-700">Paquetes</RouterLink></li>
                            <li><RouterLink to="/directorio-medico" class="hover:underline text-plata-700">Especialidades</RouterLink></li>
                            <li><RouterLink to="/servicios" class="hover:underline text-plata-700">Paquetes quirurgicos</RouterLink></li>
                        </ul>
                    </div>
                    <div class="space-y-3">
                        <h3 class="text-xl font-semibold text-azul-700">Nosotros</h3>
                        <ul class="space-y-2">
                            <li><RouterLink to="/quienes-somos" class="hover:underline text-plata-700">Misión</RouterLink></li>
                            <li><RouterLink to="/quienes-somos" class="hover:underline text-plata-700">Visión</RouterLink></li>
                            <li><RouterLink to="/quienes-somos" class="hover:underline text-plata-700">Valores</RouterLink></li>
                        </ul>
                    </div>
                    <div class="space-y-3">
                        <h3 class="text-xl font-semibold text-azul-700">Contáctanos</h3>
                        <ul class="space-y-2">
                            <li>
                                <span class="hover:underline text-plata-700">
                                    5 de Febrero 724, Col. Zona Centro, León, Gto. C.P. 37000
                                </span>
                            </li>
                            <li>
                                <a href="tel:+524777141973" class="hover:underline text-plata-700">
                                    477 714 19 73
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div class="space-y-3">
                        <h3 class="text-xl font-semibold text-azul-700">Siguenos</h3>
                        <ul class="flex gap-4 space-y-2">
                            <li>
                                <a href="https://www.facebook.com/hospital.hdr.leon/" target="_blank" rel="noopener noreferrer">
                                    <img src="/icons/facebook.svg" alt="Facebook del Hospital Dr. Raul Hernandez"
                                        width="32" height="32">
                                </a>
                            </li>
                            <li>
                                <a href="https://www.instagram.com/hospitalhrraulhernandez/" target="_blank" rel="noopener noreferrer">
                                    <img src="/icons/instagram.svg" alt="Instagram del Hospital Dr. Raul Hernandez"
                                        width="32" height="32">
                                </a>
                            </li>
                        </ul>
                    </div>
                </nav>
            </div>
            <hr class="border-t-2 border-plata-400">
            <div class="w-full md:flex bg-secondary-text min-h-20">
                <ul
                    class="grid w-full grid-cols-2 grid-rows-2 gap-5 text-center md:justify-between md:items-center md:flex place-items-center">
                    <li class="row-start-2">
                        <RouterLink to="/politica-privacidad" class="hover:underline text-sm">Privacidad</RouterLink>
                    </li>
                    <li class="col-span-2">
                        <span>© 2023 - 2026 HOSPITAL DR RAUL HERNANDEZ S.A. de C.V.</span>
                    </li>
                    <li class="row-start-2">
                        <RouterLink to="/terminos-condiciones" class="hover:underline text-sm">Términos y condiciones</RouterLink>
                    </li>
                </ul>
            </div>
        </footer>
    </template>
