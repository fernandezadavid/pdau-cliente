// Guardado de la sesión en sessionStorage.
// Uso sessionStorage y no localStorage: al cerrar la pestaña el token desaparece.
const CLAVE = 'pdau.sesion'

export function leerSesion() {
  try {
    const sesion = JSON.parse(sessionStorage.getItem(CLAVE))
    if (!sesion?.token || !sesion?.expiraEn) return null
    // Si ya ha caducado no la devuelvo, así no se manda un token que el servidor va a rechazar
    if (new Date(sesion.expiraEn).getTime() <= Date.now()) {
      sessionStorage.removeItem(CLAVE)
      return null
    }
    return sesion
  } catch {
    sessionStorage.removeItem(CLAVE)
    return null
  }
}

export function guardarSesion(sesion) {
  sessionStorage.setItem(CLAVE, JSON.stringify(sesion))
}

export function borrarSesion() {
  sessionStorage.removeItem(CLAVE)
}
