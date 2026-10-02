import { ref, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderList, ssrRenderClass, ssrInterpolate, ssrRenderAttr } from "vue/server-renderer";
const serviciosJson = [
  {
    id: 1,
    nombre: "Paquete Salud",
    precio: 355,
    imagen: "/images/servicios/salud.webp",
    estudios: [
      "Biometría Hemática",
      "Química Sanguínea 6",
      "Examen General de Orina"
    ],
    descripcion: "Estudios básicos de sangre y orina para evaluación general preventiva y detección temprana de alteraciones."
  },
  {
    id: 2,
    nombre: "Paquete Salud Integral",
    precio: 538,
    imagen: "/images/servicios/salud_integral.webp",
    estudios: [
      "Biometría Hemática",
      "Química Sanguínea 6",
      "Examen General de Orina",
      "Coprológico"
    ],
    descripcion: "Incluye análisis sanguíneos, orina y coprológico para valoración digestiva y estado general del paciente."
  },
  {
    id: 3,
    nombre: "Paquete Salud Integral Plus",
    precio: 733,
    imagen: "/images/servicios/salud_integral_plus.webp",
    estudios: [
      "Biometría",
      "Química Sanguínea 4",
      "Perfil de Lípidos",
      "Electrolitos Séricos 6",
      "Examen General de Orina"
    ],
    descripcion: "Perfil más completo con lípidos y electrolitos para evaluar metabolismo, función renal y cardiovascular."
  },
  {
    id: 4,
    nombre: "Paquete Prequirúrgico",
    precio: 387,
    imagen: "/images/servicios/prequirurgico.webp",
    estudios: [
      "Biometría Hemática",
      "Química Sanguínea 3",
      "Grupo y RH",
      "TP",
      "TPT",
      "Examen General de Orina"
    ],
    descripcion: "Estudios esenciales de coagulación, sangre y orina para valoración previa segura a procedimientos quirúrgicos."
  },
  {
    id: 5,
    nombre: "Prenatal",
    precio: 593,
    imagen: "/images/servicios/prenatal.webp",
    estudios: [
      "Biometría Hemática",
      "Química Sanguínea 3",
      "Grupo y RH",
      "VDRL",
      "Examen General de Orina"
    ],
    descripcion: "Análisis básicos y VDRL para control materno, detección de infecciones y seguimiento del embarazo."
  },
  {
    id: 6,
    nombre: "Perfil Vías Urinarias",
    precio: 511,
    imagen: "/images/servicios/perfil_vias_urinarias.webp",
    estudios: [
      "Examen General de Orina",
      "Urocultivo"
    ],
    descripcion: "Evaluación específica con examen general y urocultivo para detectar infecciones urinarias."
  },
  {
    id: 7,
    nombre: "Check Up General",
    precio: 799,
    imagen: "/images/servicios/check_up_general.webp",
    estudios: [
      "Biometría Hemática",
      "Química Sanguínea 30",
      "Examen General de Orina",
      "Coproparasitoscópico 1"
    ],
    descripcion: "Perfil amplio con química sanguínea extensa y estudios básicos para revisión médica integral."
  },
  {
    id: 8,
    nombre: "Control Diabetes",
    precio: 581,
    imagen: "/images/servicios/control_diabetes.webp",
    estudios: [
      "Biometría Hemática",
      "Química Sanguínea 3",
      "Examen General de Orina",
      "Hemoglobina Glicosilada"
    ],
    descripcion: "Estudios enfocados en glucosa y hemoglobina glicosilada para monitoreo y control metabólico."
  }
];
const servicios = serviciosJson;
const _sfc_main = {
  __name: "ServiciosLaboratorio",
  __ssrInlineRender: true,
  setup(__props) {
    const listaServicios = ref(servicios);
    const servicioInicial = servicios[0];
    const servicioActivo = ref(servicioInicial);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "flex flex-col items-center justify-center md:h-11/12 md:py-12" }, _attrs))}><header class="flex flex-col items-center justify-center md:w-5xl w-80"><span class="text-xs font-medium tracking-wide md:text-sm text-plata-600"> Nuestros servicios </span><h1 class="py-4 text-2xl font-medium text-center md:text-6xl text-azul-600"> Servicios médicos y promociones </h1></header><article class="flex flex-col w-full gap-4 md:flex-row md:items-center md:justify-center md:gap-0"><nav class="md:w-1/3"><ul class="space-y-4"><!--[-->`);
      ssrRenderList(listaServicios.value, (servicio) => {
        _push(`<li class="${ssrRenderClass([servicioActivo.value.id === servicio.id ? "md:text-3xl font-semibold text-xl" : "text-gray-500 text-base", "cursor-pointer"])}">${ssrInterpolate(servicio.nombre)}</li>`);
      });
      _push(`<!--]--></ul></nav><figure class="relative overflow-hidden md:w-2/3 rounded-2xl aspect-335/335 md:aspect-1163/654"><img${ssrRenderAttr("src", servicioActivo.value.imagen)}${ssrRenderAttr("alt", servicioActivo.value.nombre)} class="object-cover w-full h-full" width="335" height="335" fetchpriority="high" decoding="async" loading="eager"><header class="absolute w-full p-2 m-2 space-y-2 md:shadow-md md:p-8 md:max-w-sm bg-white/70 md:backdrop-blur-md rounded-2xl md:top-8 md:left-8 top-2 max-w-68"><h2 class="font-semibold text-black md:text-3xl">${ssrInterpolate(servicioActivo.value.nombre)}</h2><p class="text-xs text-gray-600 md:block md:text-base">${ssrInterpolate(servicioActivo.value.descripcion)}</p><span class="text-lg font-bold text-black md:text-xl"> $${ssrInterpolate(servicioActivo.value.precio)}</span></header><footer class="absolute bottom-0 left-0 z-10 w-full p-2 md:p-12 bg-linear-to-t from-black to-transparent"><h3 class="sr-only md:text-gray-200 md:not-sr-only md:text-2xl md:mb-4"> Estudios incluidos </h3><ul class="space-y-2"><!--[-->`);
      ssrRenderList(servicioActivo.value.estudios, (estudio, index) => {
        _push(`<li class="text-sm text-gray-200 list-disc md:text-lg">${ssrInterpolate(estudio)}</li>`);
      });
      _push(`<!--]--></ul></footer></figure></article></section>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/ServiciosLaboratorio.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
