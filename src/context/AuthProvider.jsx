import { useCallback, useEffect, useMemo, useState } from 'react'
import { AuthContext } from './AuthContext'
import { iniciarSesion, quienSoy } from '../services/authService'
import { borrarSesion, guardarSesion, leerSesion } from '../services/sesion'
import { SESION_CADUCADA, avisar } from '../services/eventos'

export function AuthProvider({ children }) {
  // Al recargar la página recupero la sesión de sessionStorage (si no ha caducado)
  const [sesion, setSesion] = useState(leerSesion)

  const login = useCallback(async (usuario, password) => {
    const datos = await iniciarSesion(usuario, password)
    const nueva = { token: datos.token, usuario: datos.usuario, roles: datos.roles, expiraEn: datos.expiraEn }
    guardarSesion(nueva)
    setSesion(nueva)
    return nueva
  }, [])

  const logout = useCallback((motivo) => {
    borrarSesion()
    setSesion(null)
    if (motivo) avisar(motivo, 'atencion')
  }, [])

  // Si la API responde 401 a una petición con token, api.js lanza este evento
  useEffect(() => {
    const alCaducar = () => logout('Tu sesión ha caducado. Vuelve a iniciar sesión.')
    window.addEventListener(SESION_CADUCADA, alCaducar)
    return () => window.removeEventListener(SESION_CADUCADA, alCaducar)
  }, [logout])

  // Cierro la sesión justo cuando caduca el token, sin esperar a que falle una petición
  useEffect(() => {
    if (!sesion) return undefined
    const restante = new Date(sesion.expiraEn).getTime() - Date.now()
    const temporizador = setTimeout(() => logout('Tu sesión ha caducado. Vuelve a iniciar sesión.'), restante)
    return () => clearTimeout(temporizador)
  }, [sesion, logout])

  // Al abrir la app con un token guardado, compruebo con el servidor que sigue valiendo
  const token = sesion?.token
  useEffect(() => {
    if (!token) return
    quienSoy().catch(() => {
      // Si no vale, api.js ya ha lanzado SESION_CADUCADA y se cierra la sesión
    })
  }, [token])

  const valor = useMemo(
    () => ({ sesion, autenticado: sesion !== null, login, logout }),
    [sesion, login, logout],
  )

  return <AuthContext value={valor}>{children}</AuthContext>
}
