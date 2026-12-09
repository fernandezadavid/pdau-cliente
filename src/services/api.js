import { avisarSesionCaducada } from './eventos'
import { leerSesion } from './sesion'

export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080'

// Error de la API con el estado HTTP y, si es un 400 de validación, los campos que fallan
export class ApiError extends Error {
  constructor(estado, mensaje, campos = {}) {
    super(mensaje)
    this.name = 'ApiError'
    this.estado = estado
    this.campos = campos
  }
}

// Todas las llamadas pasan por aquí: pone la URL base, el JSON y el token si hay sesión
export async function peticion(ruta, { metodo = 'GET', cuerpo } = {}) {
  const cabeceras = { Accept: 'application/json' }
  if (cuerpo !== undefined) cabeceras['Content-Type'] = 'application/json'

  const sesion = leerSesion()
  if (sesion) cabeceras.Authorization = `Bearer ${sesion.token}`

  let respuesta
  try {
    respuesta = await fetch(API_URL + ruta, {
      method: metodo,
      headers: cabeceras,
      body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo),
    })
  } catch {
    throw new ApiError(0, 'No se puede conectar con la API. ¿Está arrancado pdau-app?')
  }

  if (respuesta.status === 204) return null

  const datos = await respuesta.json().catch(() => null)

  if (!respuesta.ok) {
    // Un 401 con token quiere decir que el token ha caducado o no vale: aviso a toda la app
    if (respuesta.status === 401 && sesion) avisarSesionCaducada()
    const mensaje = datos?.detail ?? `Error ${respuesta.status}`
    throw new ApiError(respuesta.status, mensaje, datos?.errores ?? {})
  }
  return datos
}
