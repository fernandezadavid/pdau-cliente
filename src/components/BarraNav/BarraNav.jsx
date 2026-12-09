import { NavLink, useNavigate } from 'react-router'
import { useAuth } from '../../context/useAuth'
import estilos from './BarraNav.module.css'

const claseEnlace = ({ isActive }) => `${estilos.enlace} ${isActive ? estilos.activo : ''}`

export function BarraNav() {
  const { sesion, autenticado, logout } = useAuth()
  const navigate = useNavigate()

  function salir() {
    logout('Has cerrado la sesión.')
    navigate('/')
  }

  const hora = sesion
    ? new Date(sesion.expiraEn).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
    : null

  return (
    <header className={estilos.barra}>
      <span className={estilos.marca}>Mis tareas DAM</span>
      <nav className={estilos.menu}>
        <NavLink to="/" end className={claseEnlace}>Inicio</NavLink>
        <NavLink to="/gestion" className={claseEnlace}>Gestión</NavLink>
      </nav>
      <div className={estilos.usuario}>
        {autenticado ? (
          <>
            <span>
              <strong>{sesion.usuario}</strong> · sesión hasta las {hora}
            </span>
            <button type="button" className="boton boton-claro" onClick={salir}>Cerrar sesión</button>
          </>
        ) : (
          <NavLink to="/login" className="boton boton-claro">Iniciar sesión</NavLink>
        )}
      </div>
    </header>
  )
}
