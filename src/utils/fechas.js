const UN_DIA = 24 * 60 * 60 * 1000

// fechaEntrega llega como "2026-12-14". La paso a fecha local sin hora para no liarla con la zona horaria
function aFechaLocal(iso) {
  const [a, m, d] = iso.split('-').map(Number)
  return new Date(a, m - 1, d)
}

export function formatearFecha(iso) {
  return aFechaLocal(iso).toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' })
}

export function diasHasta(iso, hoy = new Date()) {
  const inicioHoy = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate())
  return Math.round((aFechaLocal(iso) - inicioHoy) / UN_DIA)
}

export function textoPlazo(dias) {
  if (dias < 0) return dias === -1 ? 'Venció ayer' : `Venció hace ${-dias} días`
  if (dias === 0) return 'Se entrega hoy'
  if (dias === 1) return 'Queda 1 día'
  return `Quedan ${dias} días`
}
