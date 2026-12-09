import { afterEach, describe, expect, it, vi } from 'vitest'
import { ApiError, peticion } from './api'
import { SESION_CADUCADA } from './eventos'

const respuesta = (estado, cuerpo) =>
  Promise.resolve(new Response(cuerpo === undefined ? null : JSON.stringify(cuerpo), { status: estado }))

function conSesion() {
  sessionStorage.setItem('pdau.sesion', JSON.stringify({
    token: 'token-de-prueba', usuario: 'admin', roles: ['ADMIN'],
    expiraEn: new Date(Date.now() + 60_000).toISOString(),
  }))
}

describe('peticion', () => {
  afterEach(() => vi.restoreAllMocks())

  it('sin sesión no manda la cabecera Authorization', async () => {
    const fetch = vi.spyOn(globalThis, 'fetch').mockReturnValue(respuesta(200, []))
    await peticion('/api/tareas')
    expect(fetch.mock.calls[0][1].headers.Authorization).toBeUndefined()
  })

  it('con sesión manda el token como Bearer', async () => {
    conSesion()
    const fetch = vi.spyOn(globalThis, 'fetch').mockReturnValue(respuesta(201, { id: 1 }))
    await peticion('/api/tareas', { metodo: 'POST', cuerpo: { titulo: 'x' } })
    const opciones = fetch.mock.calls[0][1]
    expect(opciones.headers.Authorization).toBe('Bearer token-de-prueba')
    expect(opciones.headers['Content-Type']).toBe('application/json')
    expect(opciones.body).toBe('{"titulo":"x"}')
  })

  it('un 400 se convierte en ApiError con los campos', async () => {
    vi.spyOn(globalThis, 'fetch').mockReturnValue(
      respuesta(400, { detail: 'Revisa los campos', errores: { titulo: 'El título es obligatorio' } }))
    const error = await peticion('/api/tareas', { metodo: 'POST', cuerpo: {} }).catch((e) => e)
    expect(error).toBeInstanceOf(ApiError)
    expect(error.estado).toBe(400)
    expect(error.campos.titulo).toBe('El título es obligatorio')
  })

  it('un 401 con token lanza el evento de sesión caducada', async () => {
    conSesion()
    const oyente = vi.fn()
    window.addEventListener(SESION_CADUCADA, oyente)
    vi.spyOn(globalThis, 'fetch').mockReturnValue(respuesta(401, { detail: 'El token no es válido' }))
    await expect(peticion('/api/tareas/1', { metodo: 'DELETE' })).rejects.toThrow('El token no es válido')
    expect(oyente).toHaveBeenCalledTimes(1)
    window.removeEventListener(SESION_CADUCADA, oyente)
  })

  it('un 204 devuelve null', async () => {
    vi.spyOn(globalThis, 'fetch').mockReturnValue(respuesta(204))
    expect(await peticion('/api/tareas/1', { metodo: 'DELETE' })).toBeNull()
  })
})
