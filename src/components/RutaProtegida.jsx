import { Navigate, useLocation } from 'react-router'
import { useAuth } from '../context/useAuth'

// Si no hay sesión mando al login y me guardo a dónde quería ir el usuario
export function RutaProtegida({ children }) {
  const { autenticado } = useAuth()
  const location = useLocation()

  if (!autenticado) {
    return <Navigate to="/login" replace state={{ desde: location.pathname, bloqueada: true }} />
  }
  return children
}
