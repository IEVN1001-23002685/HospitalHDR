import { reactive } from "vue";
import { d as doctores } from "../prerender.mjs";
const directorioState = reactive({
  slugsFiltrados: doctores.map((d) => d.slug)
});
function setSlugsFiltrados(lista) {
  directorioState.slugsFiltrados = lista.map((d) => d.slug);
}
export {
  directorioState as d,
  setSlugsFiltrados as s
};
