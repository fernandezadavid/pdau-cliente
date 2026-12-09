// Las mismas reglas que valida el servidor con Bean Validation (TareaRequest.java).
// Así el usuario ve el fallo antes de mandar nada, pero el servidor sigue siendo el que manda.
export const MAX_TITULO = 120
export const MAX_DESCRIPCION = 1000

export function validarTarea(v) {
  const errores = {}
  const titulo = v.titulo.trim()
  if (!titulo) errores.titulo = 'El título es obligatorio'
  else if (titulo.length > MAX_TITULO) errores.titulo = `Como máximo ${MAX_TITULO} caracteres`

  if (v.descripcion.length > MAX_DESCRIPCION) errores.descripcion = `Como máximo ${MAX_DESCRIPCION} caracteres`
  if (!v.modulo) errores.modulo = 'Elige un módulo'
  if (!v.fechaEntrega) errores.fechaEntrega = 'La fecha de entrega es obligatoria'

  if (v.estado === 'ENTREGADA' && v.nota !== '') {
    const nota = Number(v.nota)
    if (Number.isNaN(nota) || nota < 0 || nota > 10) errores.nota = 'La nota va de 0 a 10'
    else if (!/^\d{1,2}([.,]\d{1,2})?$/.test(String(v.nota))) errores.nota = 'Como mucho 2 decimales'
  }
  return errores
}

// Paso los valores del formulario (todo texto) al JSON que espera la API
export function aPeticion(v) {
  return {
    titulo: v.titulo.trim(),
    descripcion: v.descripcion.trim() || null,
    modulo: v.modulo,
    fechaEntrega: v.fechaEntrega,
    estado: v.estado,
    nota: v.estado === 'ENTREGADA' && v.nota !== '' ? Number(String(v.nota).replace(',', '.')) : null,
  }
}
