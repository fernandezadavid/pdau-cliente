import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router'
import { useAuth } from '../context/useAuth'
import { avisar } from '../services/eventos'
import estilos from './Login.module.css'

export function Login() {
  const { autenticado, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [usuario, setUsuario] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [mayusculas, setMayusculas] = useState(false)
  const [enviando, setEnviando] = useState(false)

  const destino = location.state?.desde ?? '/gestion'
  if (autenticado) return <Navigate to={destino} replace />

  async function alEnviar(e) {
    e.preventDefault()
    if (!usuario.trim() || !password) {
      setError('Escribe el usuario y la contraseña')
      return
    }
    setEnviando(true)
    setError('')
    try {
      const sesion = await login(usuario.trim(), password)
      avisar(`Hola, ${sesion.usuario}. Has iniciado sesión.`)
      navigate(destino, { replace: true })
    } catch (err) {
      setError(err.message)
      setPassword('')
    } finally {
      setEnviando(false)
    }
  }

  // keyup: aviso si está activado el Bloq Mayús mientras escribe la contraseña
  function alSoltarTecla(e) {
    setMayusculas(e.getModifierState?.('CapsLock') ?? false)
  }

  return (
    <main className={`pagina ${estilos.contenedor}`}>
      <form className={estilos.tarjeta} onSubmit={alEnviar} noValidate aria-label="Iniciar sesión">
        <h1>Iniciar sesión</h1>
        {location.state?.bloqueada && (
          <p className={estilos.bloqueo} role="alert">
            La página de gestión es privada. Inicia sesión para entrar.
          </p>
        )}
        <label>
          <span>Usuario</span>
          <input name="usuario" autoComplete="username" value={usuario}
            onChange={(e) => setUsuario(e.target.value)} autoFocus />
        </label>
        <label>
          <span>Contraseña</span>
          <input type="password" name="password" autoComplete="current-password" value={password}
            onChange={(e) => setPassword(e.target.value)} onKeyUp={alSoltarTecla} />
        </label>
        {mayusculas && <p className={estilos.mayus}>Tienes activado el Bloq Mayús</p>}
        {error && <p className={estilos.error} role="alert">{error}</p>}
        <button type="submit" className="boton boton-principal" disabled={enviando}>
          {enviando ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
    </main>
  )
}
