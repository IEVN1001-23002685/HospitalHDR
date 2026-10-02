import { computed, ref, watch, resolveComponent, mergeProps, unref, withCtx, createVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList, ssrRenderAttr, ssrInterpolate, ssrRenderComponent } from "vue/server-renderer";
import { d as doctores } from "../prerender.mjs";
import { s as setSlugsFiltrados } from "./directorioState-uAzwz00v.js";
import "node:fs";
import "node:path";
import "vue-router";
import "@vue/server-renderer";
const _sfc_main = {
  __name: "DirectorioMedico",
  __ssrInlineRender: true,
  setup(__props) {
    const consultorios = [...new Set(doctores.map((d) => d.consultorio))].sort();
    const hayFiltrosActivos = computed(() => {
      return filtros.value.grado || filtros.value.especialidad || filtros.value.consultorio || filtros.value.nombre;
    });
    const nombreBusqueda = ref("");
    const filtros = ref({
      grado: "",
      especialidad: "",
      consultorio: "",
      nombre: ""
    });
    watch(nombreBusqueda, (valor) => {
      if (!valor.trim()) {
        filtros.value.nombre = "";
      }
    });
    const doctoresFiltrados = computed(() => {
      return doctores.filter((doctor) => {
        const grado = !filtros.value.grado || doctor.grado === filtros.value.grado;
        const especialidad = !filtros.value.especialidad || doctor.especialidadCategoria === filtros.value.especialidad;
        const consultorio = !filtros.value.consultorio || doctor.consultorio === filtros.value.consultorio;
        const nombre = !filtros.value.nombre || `${doctor.gradoPrefijo} ${doctor.nombre} ${doctor.apellido}`.toLowerCase().includes(filtros.value.nombre.toLowerCase()) || doctor.alias.toLowerCase().includes(filtros.value.nombre.toLowerCase());
        return grado && especialidad && consultorio && nombre;
      });
    });
    watch(doctoresFiltrados, (lista) => {
      setSlugsFiltrados(lista);
    }, { immediate: true });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_RouterLink = resolveComponent("RouterLink");
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "py-3 md:py-0 md:my-14 rounded-2xl bg-plata-100" }, _attrs))}><header class="flex flex-col items-center md:py-11"><span class="text-xs font-medium tracking-wide md:text-sm text-plata-600"> Directorio del Hospital </span><h1 class="py-4 text-2xl font-medium text-center md:text-6xl text-azul-600"> Directorio de médicos </h1></header><form class="grid grid-cols-2 grid-rows-3 gap-3 mx-2 my-4 rounded-lg md:mx-17 md:grid-cols-6 md:grid-rows-1"><select aria-label="Selecciona la profesión" name="grado" class="md:min-w-50 transition-[background] duration-1000 ease-in-out open:bg-sexto text-tertiary md:text-base font-medium bg-plata-200 px-4 py-2 rounded-2xl text-center flex items-center justify-center text-sm"><option value=""${ssrIncludeBooleanAttr(Array.isArray(filtros.value.grado) ? ssrLooseContain(filtros.value.grado, "") : ssrLooseEqual(filtros.value.grado, "")) ? " selected" : ""}>Profesión</option><option value="Doctor"${ssrIncludeBooleanAttr(Array.isArray(filtros.value.grado) ? ssrLooseContain(filtros.value.grado, "Doctor") : ssrLooseEqual(filtros.value.grado, "Doctor")) ? " selected" : ""}>Doctor</option><option value="Doctora"${ssrIncludeBooleanAttr(Array.isArray(filtros.value.grado) ? ssrLooseContain(filtros.value.grado, "Doctora") : ssrLooseEqual(filtros.value.grado, "Doctora")) ? " selected" : ""}>Doctora</option><option value="Licenciatura"${ssrIncludeBooleanAttr(Array.isArray(filtros.value.grado) ? ssrLooseContain(filtros.value.grado, "Licenciatura") : ssrLooseEqual(filtros.value.grado, "Licenciatura")) ? " selected" : ""}>Licenciatura</option></select><select aria-label="Selecciona la especialidad" name="especialidad" class="md:min-w-50 transition-[background] duration-1000 ease-in-out open:bg-sexto text-tertiary md:text-base font-medium bg-plata-200 px-4 py-2 rounded-2xl text-center flex items-center justify-center text-sm"><option value=""${ssrIncludeBooleanAttr(Array.isArray(filtros.value.especialidad) ? ssrLooseContain(filtros.value.especialidad, "") : ssrLooseEqual(filtros.value.especialidad, "")) ? " selected" : ""}>Especialidades</option><option value="Clínicas"${ssrIncludeBooleanAttr(Array.isArray(filtros.value.especialidad) ? ssrLooseContain(filtros.value.especialidad, "Clínicas") : ssrLooseEqual(filtros.value.especialidad, "Clínicas")) ? " selected" : ""}>Clínicas</option><option value="Quirúrgicas"${ssrIncludeBooleanAttr(Array.isArray(filtros.value.especialidad) ? ssrLooseContain(filtros.value.especialidad, "Quirúrgicas") : ssrLooseEqual(filtros.value.especialidad, "Quirúrgicas")) ? " selected" : ""}>Quirúrgicas</option><option value="Diagnóstico"${ssrIncludeBooleanAttr(Array.isArray(filtros.value.especialidad) ? ssrLooseContain(filtros.value.especialidad, "Diagnóstico") : ssrLooseEqual(filtros.value.especialidad, "Diagnóstico")) ? " selected" : ""}>Diagnóstico</option><option value="Rehabilitación"${ssrIncludeBooleanAttr(Array.isArray(filtros.value.especialidad) ? ssrLooseContain(filtros.value.especialidad, "Rehabilitación") : ssrLooseEqual(filtros.value.especialidad, "Rehabilitación")) ? " selected" : ""}>Rehabilitación</option><option value="Odontológicas"${ssrIncludeBooleanAttr(Array.isArray(filtros.value.especialidad) ? ssrLooseContain(filtros.value.especialidad, "Odontológicas") : ssrLooseEqual(filtros.value.especialidad, "Odontológicas")) ? " selected" : ""}>Odontológicas</option></select><select aria-label="Selecciona el consultorio" name="consultorio" class="md:min-w-50 transition-[background] duration-1000 ease-in-out open:bg-sexto text-tertiary md:text-base font-medium bg-plata-200 px-4 py-2 rounded-2xl text-center flex items-center justify-center text-sm"><option value=""${ssrIncludeBooleanAttr(Array.isArray(filtros.value.consultorio) ? ssrLooseContain(filtros.value.consultorio, "") : ssrLooseEqual(filtros.value.consultorio, "")) ? " selected" : ""}>Consultorio</option><!--[-->`);
      ssrRenderList(unref(consultorios), (c) => {
        _push(`<option${ssrRenderAttr("value", c)}${ssrIncludeBooleanAttr(Array.isArray(filtros.value.consultorio) ? ssrLooseContain(filtros.value.consultorio, c) : ssrLooseEqual(filtros.value.consultorio, c)) ? " selected" : ""}>${ssrInterpolate(c)}</option>`);
      });
      _push(`<!--]--></select><input${ssrRenderAttr("value", nombreBusqueda.value)} type="search" placeholder="Ingresa el nombre" aria-label="Buscar por Nombre" name="nombre" class="md:min-w-50 transition-[background] duration-1000 ease-in-out open:bg-azul-500 text-tertiary md:text-base font-medium bg-plata-200 px-4 py-2 rounded-2xl text-center flex items-center justify-center md:col-span-2 text-sm"><button type="submit" class="col-span-2 px-6 py-3 text-sm font-bold transition-all duration-500 ease-in-out transform bg-azul-500 rounded-2xl hover:animate-pulse md:col-start-6 md:text-base"> Buscar </button></form><div class="flex items-center justify-between gap-4 mx-2"><span class="text-sm font-semibold md:mx-17 text-quinary"> Medicos disponibles ${ssrInterpolate(doctoresFiltrados.value.length)} `);
      if (hayFiltrosActivos.value) {
        _push(`<span> de ${ssrInterpolate(unref(doctores).length)}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</span>`);
      if (hayFiltrosActivos.value) {
        _push(`<button class="font-semibold transition-all duration-200 cursor-pointer hover:underline md:mx-17 text-secondary md:text-base"> Limpiar filtros </button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><ul class="grid grid-cols-1 gap-4 py-4 md:py-8 md:grid-cols-4 place-items-center"><!--[-->`);
      ssrRenderList(doctoresFiltrados.value, (doctor) => {
        _push(`<li class="text-left">`);
        _push(ssrRenderComponent(_component_RouterLink, {
          to: { name: "detalle", params: { slug: doctor.slug } }
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<figure class="place-items-center"${_scopeId}><img${ssrRenderAttr("src", doctor.imagen)}${ssrRenderAttr("alt", `${doctor.gradoPrefijo} ${doctor.nombre} ${doctor.apellido}`)} class="transition cursor-pointer rounded-2xl hover:scale-105" width="288" height="370" loading="lazy"${_scopeId}></figure>`);
            } else {
              return [
                createVNode("figure", { class: "place-items-center" }, [
                  createVNode("img", {
                    src: doctor.imagen,
                    alt: `${doctor.gradoPrefijo} ${doctor.nombre} ${doctor.apellido}`,
                    class: "transition cursor-pointer rounded-2xl hover:scale-105",
                    width: "288",
                    height: "370",
                    loading: "lazy"
                  }, null, 8, ["src", "alt"])
                ])
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`<div class="max-w-72 md:w-full"><h2 class="my-2 text-xl font-semibold md:text-2xl">${ssrInterpolate(doctor.gradoPrefijo)} ${ssrInterpolate(doctor.alias)}</h2><p class="text-sm md:text-base">${ssrInterpolate(doctor.especialidad)}</p><span> Consultorio ${ssrInterpolate(doctor.consultorio)}</span></div></li>`);
      });
      _push(`<!--]--></ul></section>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/DirectorioMedico.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
