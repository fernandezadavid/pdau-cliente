import { useState } from 'react'
import { ESTADOS, MODULOS } from '../../utils/estados'
import { MAX_DESCRIPCION, MAX_TITULO, aPeticion, validarTarea } from '../../utils/validacion'
import estilos from './TareaForm.module.css'

const VACIO = { titulo: '', descripcion: '', modulo: '', fechaEntrega: '', estado: 'PENDIENTE', nota: '' }

function desdeTarea(t) {
  if (!t) return VACIO
  return {
    titulo: t.titulo,
    descripcion: t.descripcion ?? '',
    modulo: t.modulo,
    fechaEntrega: t.fechaEntrega,
    estado: t.estado,
    nota: t.nota == null ? '' : String(t.nota),
  }
}

/**
 * Formulario para crear o editar una tarea.
 * - tarea: si viene, el formulario está en modo edición
 * - onGuardar(datos): lo llama el padre para hacer el POST o el PUT. Si falla, enseño el error
 * - onCancelar(): solo en modo edición
 */
export function TareaForm({ tarea = null, onGuardar, onCancelar }) {
  const [valores, setValores] = useState(() => desdeTarea(tarea))
  const [errores, setErrores] = useState({})
  const [errorGeneral, setErrorGeneral] = useState('')
  const [enviando, setEnviando] = useState(false)
  const editando = tarea !== null

  // Un solo manejador de change para todos los campos, usando el name del input
  function alCambiar(e) {
    const { name, value } = e.target
    setValores((prev) => ({ ...prev, [name]: value }))
    // En cuanto el usuario corrige un campo, quito su error
    if (errores[name]) setErrores((prev) => ({ ...prev, [name]: undefined }))
  }

  async function alEnviar(e) {
    e.preventDefault()
    setErrorGeneral('')
    const encontrados = validarTarea(valores)
    if (Object.keys(encontrados).length > 0) {
      setErrores(encontrados)
      return
    }
    setEnviando(true)
    try {
      await onGuardar(aPeticion(valores))
      if (!editando) setValores(VACIO)
    } catch (err) {
      // Si es un 400 de la API, pinto cada error debajo de su campo
      if (err.campos && Object.keys(err.campos).length > 0) setErrores(err.campos)
      else setErrorGeneral(err.message)
    } finally {
      setEnviando(false)
    }
  }

  const claseCampo = (nombre) => `${estilos.campo} ${errores[nombre] ? estilos.conError : ''}`

  return (
    <form className={estilos.formulario} onSubmit={alEnviar} noValidate aria-label="Formulario de tarea">
      <h2 className={estilos.titulo}>{editando ? `Editar tarea #${tarea.id}` : 'Nueva tarea'}</h2>

      <label className={claseCampo('titulo')}>
        <span>Título</span>
        <input name="titulo" value={valores.titulo} onChange={alCambiar} maxLength={MAX_TITULO}
          placeholder="Por ejemplo: Tarea UT2.2" />
        <small className={estilos.contador}>{valores.titulo.length}/{MAX_TITULO}</small>
        {errores.titulo && <em className={estilos.error}>{errores.titulo}</em>}
      </label>

      <div className={estilos.fila}>
        <label className={claseCampo('modulo')}>
          <span>Módulo</span>
          <select name="modulo" value={valores.modulo} onChange={alCambiar}>
            <option value="">Elige uno</option>
            {MODULOS.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
          {errores.modulo && <em className={estilos.error}>{errores.modulo}</em>}
        </label>

        <label className={claseCampo('fechaEntrega')}>
          <span>Fecha de entrega</span>
          <input type="date" name="fechaEntrega" value={valores.fechaEntrega} onChange={alCambiar} />
          {errores.fechaEntrega && <em className={estilos.error}>{errores.fechaEntrega}</em>}
        </label>
      </div>

      <div className={estilos.fila}>
        <label className={claseCampo('estado')}>
          <span>Estado</span>
          <select name="estado" value={valores.estado} onChange={alCambiar}>
            {ESTADOS.map((e) => <option key={e.valor} value={e.valor}>{e.texto}</option>)}
          </select>
        </label>

        {/* La nota solo tiene sentido cuando la tarea ya está entregada */}
        {valores.estado === 'ENTREGADA' && (
          <label className={claseCampo('nota')}>
            <span>Nota (opcional)</span>
            <input type="number" name="nota" value={valores.nota} onChange={alCambiar}
              min="0" max="10" step="0.01" placeholder="0 a 10" />
            {errores.nota && <em className={estilos.error}>{errores.nota}</em>}
          </label>
        )}
      </div>

      <label className={claseCampo('descripcion')}>
        <span>Descripción (opcional)</span>
        <textarea name="descripcion" rows={3} value={valores.descripcion} onChange={alCambiar}
          maxLength={MAX_DESCRIPCION} />
        <small className={estilos.contador}>{valores.descripcion.length}/{MAX_DESCRIPCION}</small>
        {errores.descripcion && <em className={estilos.error}>{errores.descripcion}</em>}
      </label>

      {errorGeneral && <p className={estilos.errorGeneral} role="alert">{errorGeneral}</p>}

      <div className={estilos.botones}>
        <button type="submit" className="boton boton-principal" disabled={enviando}>
          {enviando ? 'Guardando...' : editando ? 'Guardar cambios' : 'Crear tarea'}
        </button>
        {editando && (
          <button type="button" className="boton" onClick={onCancelar} disabled={enviando}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}
