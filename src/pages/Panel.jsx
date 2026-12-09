import { useCallback, useEffect, useState } from 'react'
import { ListaTareas } from '../components/ListaTareas/ListaTareas'
import { ResumenTareas } from '../components/ResumenTareas/ResumenTareas'
import { TareaForm } from '../components/TareaForm/TareaForm'
import { avisar } from '../services/eventos'
import { textoEstado } from '../utils/estados'
import {
  actualizarTarea, cambiarEstado, crearTarea, eliminarTarea, listarTareas,
} from '../services/tareasService'

// Mismo orden que devuelve la API: por fecha de entrega y luego por id
const ordenar = (lista) =>
  [...lista].sort((a, b) => a.fechaEntrega.localeCompare(b.fechaEntrega) || a.id - b.id)

// Página privada (va dentro de RutaProtegida). Aquí están las llamadas que modifican datos
export function Panel() {
  const [tareas, setTareas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [editando, setEditando] = useState(null)

  // GET al entrar en la página. Los setState van dentro del then, cuando responde la API
  const cargar = useCallback(() => {
    return listarTareas()
      .then((lista) => {
        setTareas(lista)
        setError('')
      })
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false))
  }, [])

  useEffect(() => {
    cargar()
  }, [cargar])

  // POST o PUT según el formulario esté creando o editando.
  // Actualizo el estado con lo que devuelve la API, sin recargar la lista entera
  async function guardar(datos) {
    if (editando) {
      const actualizada = await actualizarTarea(editando.id, datos)
      setTareas((prev) => ordenar(prev.map((t) => (t.id === actualizada.id ? actualizada : t))))
      setEditando(null)
      avisar(`Tarea #${actualizada.id} actualizada`)
    } else {
      const nueva = await crearTarea(datos)
      setTareas((prev) => ordenar([...prev, nueva]))
      avisar(`Tarea #${nueva.id} creada`)
    }
  }

  async function alCambiarEstado(id, estado) {
    try {
      const actualizada = await cambiarEstado(id, estado)
      setTareas((prev) => prev.map((t) => (t.id === id ? actualizada : t)))
      avisar(`Tarea #${id}: estado cambiado a «${textoEstado(estado)}»`)
    } catch (err) {
      if (err.estado !== 401) avisar(err.message, 'error')
    }
  }

  async function alEliminar(id) {
    try {
      await eliminarTarea(id)
      setTareas((prev) => prev.filter((t) => t.id !== id))
      if (editando?.id === id) setEditando(null)
      avisar(`Tarea #${id} eliminada`)
    } catch (err) {
      if (err.estado !== 401) avisar(err.message, 'error')
    }
  }

  return (
    <main className="pagina">
      <h1>Gestión de tareas</h1>
      <p className="subtitulo">Zona privada. Todo lo que cambies aquí se guarda en PostgreSQL a través de la API.</p>
      {error && (
        <p className="error-pagina" role="alert">
          {error} <button type="button" className="boton" onClick={cargar}>Reintentar</button>
        </p>
      )}
      <ResumenTareas tareas={tareas} />
      <div className="dos-columnas">
        {/* La key hace que el formulario se reinicie al cambiar de tarea */}
        <TareaForm key={editando?.id ?? 'nueva'} tarea={editando} onGuardar={guardar}
          onCancelar={() => setEditando(null)} />
        {cargando
          ? <p className="cargando">Cargando tareas...</p>
          : <ListaTareas tareas={tareas} idEditando={editando?.id} onEditar={setEditando}
              onCambiarEstado={alCambiarEstado} onEliminar={alEliminar} />}
      </div>
    </main>
  )
}
