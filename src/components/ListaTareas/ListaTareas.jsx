import { useMemo, useState } from 'react'
import { ESTADOS } from '../../utils/estados'
import { TareaFila } from './TareaFila'
import estilos from './ListaTareas.module.css'

/**
 * Lista de tareas con buscador y filtro por estado. El filtrado se hace en el navegador,
 * así que la lista cambia mientras escribes sin volver a pedir nada a la API.
 * Si soloLectura es true no salen los botones (es la vista pública).
 */
export function ListaTareas({ tareas, soloLectura = false, idEditando, onEditar, onCambiarEstado, onEliminar }) {
  const [busqueda, setBusqueda] = useState('')
  const [estado, setEstado] = useState('TODOS')

  const visibles = useMemo(() => {
    const texto = busqueda.trim().toLowerCase()
    return tareas.filter((t) =>
      (estado === 'TODOS' || t.estado === estado) &&
      (!texto || t.titulo.toLowerCase().includes(texto) || t.modulo.toLowerCase().includes(texto)))
  }, [tareas, busqueda, estado])

  // keyup: con Escape se vacía el buscador
  function alSoltarTecla(e) {
    if (e.key === 'Escape') setBusqueda('')
  }

  return (
    <section className={estilos.lista} aria-label="Lista de tareas">
      <div className={estilos.filtros}>
        <input type="search" className={estilos.buscador} placeholder="Buscar por título o módulo (Esc para borrar)"
          aria-label="Buscar tareas" value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)} onKeyUp={alSoltarTecla} />
        <select aria-label="Filtrar por estado" value={estado} onChange={(e) => setEstado(e.target.value)}>
          <option value="TODOS">Todos los estados</option>
          {ESTADOS.map((e) => <option key={e.valor} value={e.valor}>{e.texto}</option>)}
        </select>
      </div>

      <p className={estilos.cuenta}>
        {visibles.length === tareas.length
          ? `${tareas.length} tareas`
          : `${visibles.length} de ${tareas.length} tareas`}
      </p>

      {tareas.length === 0 && <p className={estilos.vacio}>Todavía no hay tareas.</p>}
      {tareas.length > 0 && visibles.length === 0 && (
        <p className={estilos.vacio}>Ninguna tarea coincide con el filtro.</p>
      )}

      <ul className={estilos.items}>
        {visibles.map((t) => (
          <TareaFila key={t.id} tarea={t} soloLectura={soloLectura} editando={t.id === idEditando}
            onEditar={onEditar} onCambiarEstado={onCambiarEstado} onEliminar={onEliminar} />
        ))}
      </ul>
    </section>
  )
}
