import { peticion } from './api'

// Una función por cada operación de /api/tareas
export const listarTareas = () => peticion('/api/tareas')

export const crearTarea = (tarea) => peticion('/api/tareas', { metodo: 'POST', cuerpo: tarea })

export const actualizarTarea = (id, tarea) =>
  peticion(`/api/tareas/${id}`, { metodo: 'PUT', cuerpo: tarea })

export const cambiarEstado = (id, estado) =>
  peticion(`/api/tareas/${id}/estado`, { metodo: 'PATCH', cuerpo: { estado } })

export const eliminarTarea = (id) => peticion(`/api/tareas/${id}`, { metodo: 'DELETE' })
