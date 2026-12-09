// Eventos personalizados de la aplicación. Los lanzo en window con CustomEvent
// para que se enteren componentes que no tienen relación directa entre sí.
export const SESION_CADUCADA = 'pdau:sesion-caducada'
export const AVISO = 'pdau:aviso'

export function avisar(texto, tipo = 'ok') {
  window.dispatchEvent(new CustomEvent(AVISO, { detail: { texto, tipo } }))
}

export function avisarSesionCaducada() {
  window.dispatchEvent(new CustomEvent(SESION_CADUCADA))
}
