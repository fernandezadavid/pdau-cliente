import estilos from './ResumenTareas.module.css'

// Contadores que se recalculan solos cada vez que cambia la lista de tareas
export function ResumenTareas({ tareas }) {
  const cuenta = (estado) => tareas.filter((t) => t.estado === estado).length
  const notas = tareas.filter((t) => t.nota != null).map((t) => Number(t.nota))
  const media = notas.length ? (notas.reduce((a, b) => a + b, 0) / notas.length).toFixed(2) : '-'

  const datos = [
    { texto: 'Pendientes', valor: cuenta('PENDIENTE') },
    { texto: 'En curso', valor: cuenta('EN_CURSO') },
    { texto: 'Entregadas', valor: cuenta('ENTREGADA') },
    { texto: 'Nota media', valor: media },
  ]

  return (
    <div className={estilos.resumen}>
      {datos.map((d) => (
        <div key={d.texto} className={estilos.caja}>
          <strong>{d.valor}</strong>
          <span>{d.texto}</span>
        </div>
      ))}
    </div>
  )
}
