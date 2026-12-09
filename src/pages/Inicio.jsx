import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { ListaTareas } from '../components/ListaTareas/ListaTareas'
import { useAuth } from '../context/useAuth'
import { listarTareas } from '../services/tareasService'

// Vista pública: el GET de la API no pide token, así que cualquiera puede ver las tareas
export function Inicio() {
  const { autenticado } = useAuth()
  const [tareas, setTareas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    listarTareas()
      .then(setTareas)
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false))
  }, [])

  return (
    <main className="pagina">
      <h1>Próximas entregas</h1>
      <p className="subtitulo">
        Lista de mis tareas del ciclo sacada de la API de pdau-app.{' '}
        {autenticado
          ? <>Para crear, editar o borrar ve a <Link to="/gestion">Gestión</Link>.</>
          : <>Para crear, editar o borrar tienes que <Link to="/login">iniciar sesión</Link>.</>}
      </p>
      {cargando && <p className="cargando">Cargando tareas...</p>}
      {error && <p className="error-pagina" role="alert">{error}</p>}
      {!cargando && !error && <ListaTareas tareas={tareas} soloLectura />}
    </main>
  )
}
