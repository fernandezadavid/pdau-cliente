import { peticion } from './api'

export const iniciarSesion = (usuario, password) =>
  peticion('/api/auth/login', { metodo: 'POST', cuerpo: { usuario, password } })

export const quienSoy = () => peticion('/api/auth/yo')
