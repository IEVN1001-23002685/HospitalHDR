/**
 * Fuente canónica de médicos: ./doctores.json
 * Este módulo solo re-exporta el JSON para comodidad de los imports de Vue/Vite.
 * PHP (content:sync) lee el mismo JSON: una sola fuente de verdad.
 */
import doctoresJson from './doctores.json'

export const doctores = doctoresJson