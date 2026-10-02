import { computed, watch, resolveComponent, mergeProps, withCtx, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrIncludeBooleanAttr, ssrRenderAttr, ssrInterpolate, ssrRenderComponent } from "vue/server-renderer";
import { useRoute, useRouter } from "vue-router";
import { d as doctores, s as setMetaOverrides, a as doctorMeta, c as clearMetaOverrides } from "../prerender.mjs";
import { d as directorioState } from "./directorioState-uAzwz00v.js";
import "node:fs";
import "node:path";
import "@vue/server-renderer";
const _sfc_main = {
  __name: "Medicos",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    useRouter();
    const doctorActual = computed(
      () => doctores.find((d) => d.slug === route.params.slug)
    );
    watch(
      doctorActual,
      (doctor) => {
        if (doctor) {
          setMetaOverrides(doctorMeta(doctor));
        } else {
          clearMetaOverrides();
        }
      },
      { immediate: true }
    );
    const listaActiva = computed(
      () => directorioState.slugsFiltrados.map((slug) => doctores.find((d) => d.slug === slug)).filter(Boolean)
    );
    const indiceActual = computed(
      () => listaActiva.value.findIndex((d) => d.slug === route.params.slug)
    );
    const anterior = computed(() => listaActiva.value[indiceActual.value - 1]);
    const siguiente = computed(() => listaActiva.value[indiceActual.value + 1]);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_RouterLink = resolveComponent("RouterLink");
      if (doctorActual.value) {
        _push(`<section${ssrRenderAttrs(mergeProps({ class: "grid grid-cols-1 gap-4 md:grid-cols-2 md:grid-rows-1 md:place-content-center md:place-items-center md:my-8" }, _attrs))}><aside class="absolute z-20 p-2 -translate-y-1/2 bg-white rounded-full shadow-xl md:p-4 top-1/2 md:left-49"><div class="flex flex-col gap-3 md:gap-6"><button${ssrIncludeBooleanAttr(!anterior.value) ? " disabled" : ""} class="flex items-center justify-center text-white transition bg-black rounded-full md:h-16 md:w-16 hover:scale-105 disabled:opacity-30" aria-label="Médico anterior"><svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 p-1 md:p-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"></path></svg></button><button class="flex items-center justify-center text-black transition rounded-full md:h-16 md:w-16 bg-cyan-300 hover:scale-105" aria-label="Volver al listado"><svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 p-1 md:p-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></button><button${ssrIncludeBooleanAttr(!siguiente.value) ? " disabled" : ""} class="flex items-center justify-center text-white transition bg-black rounded-full md:h-16 md:w-16 hover:scale-105 disabled:opacity-30" aria-label="Médico siguiente"><svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 p-1 md:p-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg></button></div></aside><figure class="relative w-full overflow-hidden min-w-83.75 aspect-335/502 rounded-4xl md:max-w-134 md:aspect-536/804"><img${ssrRenderAttr("src", doctorActual.value.imagenPerfil)}${ssrRenderAttr("alt", `Fotografia de ${doctorActual.value.gradoPrefijo} ${doctorActual.value.nombre} ${doctorActual.value.apellido}`)} class="object-cover object-center w-full h-full" width="335" height="502" fetchpriority="high"></figure><article class="flex flex-col items-start justify-center py-4 space-y-4"><ul class="flex gap-8"><li class="flex items-center justify-center h-22 w-22 shrink-0 rounded-3xl bg-cyan-100"><svg xmlns="http://www.w3.org/2000/svg" class="w-11 h-11 text-cyan-500" fill="currentColor" viewBox="0 0 16 16"><path d="M6 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m-5 6s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zM11 3.5a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 0 1h-4a.5.5 0 0 1-.5-.5m.5 2.5a.5.5 0 0 0 0 1h4a.5.5 0 0 0 0-1zm2 3a.5.5 0 0 0 0 1h2a.5.5 0 0 0 0-1zm0 3a.5.5 0 0 0 0 1h2a.5.5 0 0 0 0-1z"></path></svg></li><li class="flex flex-col items-start justify-center"><span class="text-lg font-bold text-black">${ssrInterpolate(doctorActual.value.grado)}</span><h1 class="text-xl font-medium md:text-3xl text-zinc-500">${ssrInterpolate(doctorActual.value.nombre)} ${ssrInterpolate(doctorActual.value.apellido)}</h1></li></ul><ul class="flex gap-8"><li class="flex items-center justify-center h-22 w-22 shrink-0 rounded-3xl bg-cyan-100"><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" class="w-11 h-11 text-cyan-500" viewBox="0 0 16 16"><path d="M9 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0m-9 8c0 1 1 1 1 1h10s1 0 1-1-1-4-6-4-6 3-6 4m13.5-8.09c1.387-1.425 4.855 1.07 0 4.277-4.854-3.207-1.387-5.702 0-4.276Z"></path></svg></li><li class="flex flex-col items-start justify-center"><span class="text-lg font-bold text-black">Especialidad</span><h2 class="text-xl font-medium md:text-3xl text-zinc-500">${ssrInterpolate(doctorActual.value.especialidad)}</h2></li></ul><div class="w-full border-t border-zinc-200"></div><ul class="grid w-full grid-cols-1 grid-rows-4 gap-4 mt-2 md:grid-cols-4 md:grid-rows-1"><li class="flex flex-col justify-center p-4 rounded-3xl min-h-32 bg-linear-to-r from-cyan-300 via-cyan-400 to-cyan-300 md:bg-linear-to-b md:from-white md:via-cyan-300 md:to-cyan-400"><span class="text-base font-bold text-black md:text-lg">Horario</span><p class="text-lg font-medium text-zinc-500 md:text-xl">${ssrInterpolate(doctorActual.value.horario ?? "Por definir")}</p></li><li class="flex flex-col justify-center p-4 rounded-3xl min-h-32 bg-linear-to-r from-cyan-300 via-cyan-400 to-cyan-300 md:bg-linear-to-b md:from-white md:via-cyan-300 md:to-cyan-400"><span class="text-base font-bold text-black md:text-lg">Cédula</span><p class="text-lg font-medium text-zinc-500 md:text-xl">${ssrInterpolate(doctorActual.value.cedula ?? "No disponible")}</p></li><li class="flex flex-col justify-center p-4 rounded-3xl min-h-32 bg-linear-to-r from-cyan-300 via-cyan-400 to-cyan-300 md:bg-linear-to-b md:from-white md:via-cyan-300 md:to-cyan-400"><span class="text-base font-bold text-black md:text-lg">Área médica</span><p class="text-lg font-medium text-zinc-500 md:text-xl">${ssrInterpolate(doctorActual.value.especialidadCategoria)}</p></li><li class="flex flex-col justify-center p-4 rounded-3xl min-h-32 bg-linear-to-r from-cyan-300 via-cyan-400 to-cyan-300 md:bg-linear-to-b md:from-white md:via-cyan-300 md:to-cyan-400"><span class="text-base font-bold text-black md:text-lg">Consultorio</span><p class="text-lg font-medium text-zinc-500 md:text-xl">${ssrInterpolate(doctorActual.value.consultorio)}</p></li></ul><a href="tel:+524777141973" class="grid w-full h-20 cursor-pointer hover:border-2 hover:border-cyan-500 rounded-3xl place-content-center md:bg-linear-to-t md:from-white md:via-cyan-300 md:to-cyan-400 bg-linear-to-r from-cyan-300 via-cyan-400 to-cyan-300"><span class="text-lg font-medium text-center md:text-xl text-zinc-500">Agenda una cita</span></a></article></section>`);
      } else {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex flex-col items-center justify-center gap-4 py-20" }, _attrs))}><p class="text-xl text-gray-500">Médico no encontrado.</p>`);
        _push(ssrRenderComponent(_component_RouterLink, {
          to: "/directorio-medico",
          class: "px-6 py-3 text-sm font-semibold text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Volver al directorio `);
            } else {
              return [
                createTextVNode(" Volver al directorio ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      }
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/Medicos.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
