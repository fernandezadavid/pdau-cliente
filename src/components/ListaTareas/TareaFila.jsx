import { useState } from 'react'
import { ESTADOS, textoEstado } from '../../utils/estados'
import { diasHasta, formatearFecha, textoPlazo } from '../../utils/fechas'
import estilos from './ListaTareas.module.css'

const CLASE_ESTADO = { PENDIENTE: estilos.pendiente, EN_CURSO: estilos.enCurso, ENTREGADA: estilos.entregada }

function clasePlazo(dias) {
  if (dias < 0) return estilos.vencida
  if (dias <= 3) return estilos.urgente
  return estilos.aTiempo
}

export function TareaFila({ tarea, soloLectura, editando, onEditar, onCambiarEstado, onEliminar }) {
  const [confirmando, setConfirmando] = useState(false)
  const [ocupada, setOcupada] = useState(false)
  const dias = diasHasta(tarea.fechaEntrega)

  async function ejecutar(accion) {
    setOcupada(true)
    try {
      await accion()
    } finally {
      setOcupada(false)
    }
  }

  return (
    <li className={`${estilos.fila} ${editando ? estilos.editando : ''} ${ocupada ? estilos.ocupada : ''}`}>
      <div className={estilos.cabecera}>
        <span className={estilos.modulo}>{tarea.modulo}</span>
        <h3 className={estilos.tituloTarea}>{tarea.titulo}</h3>
        <span className={`${estilos.estado} ${CLASE_ESTADO[tarea.estado]}`}>{textoEstado(tarea.estado)}</span>
      </div>

      {tarea.descripcion && <p className={estilos.descripcion}>{tarea.descripcion}</p>}

      <div className={estilos.datos}>
        <span>Entrega: {formatearFecha(tarea.fechaEntrega)}</span>
        {tarea.estado !== 'ENTREGADA' && (
          <span className={`${estilos.plazo} ${clasePlazo(dias)}`}>{textoPlazo(dias)}</span>
        )}
        {tarea.nota != null && <span className={estilos.nota}>Nota: {Number(tarea.nota).toFixed(2)}</span>}
      </div>

      {!soloLectura && (
        <div className={estilos.acciones}>
          <select aria-label={`Estado de ${tarea.titulo}`} value={tarea.estado} disabled={ocupada}
            onChange={(e) => ejecutar(() => onCambiarEstado(tarea.id, e.target.value))}>
            {ESTADOS.map((e) => <option key={e.valor} value={e.valor}>{e.texto}</option>)}
          </select>
          <button type="button" className="boton" onClick={() => onEditar(tarea)} disabled={ocupada}>
            Editar
          </button>
          {confirmando ? (
            <span className={estilos.confirmar}>
              ¿Borrar?
              <button type="button" className="boton boton-peligro" disabled={ocupada}
                onClick={() => ejecutar(() => onEliminar(tarea.id))}>Sí, borrar</button>
              <button type="button" className="boton" onClick={() => setConfirmando(false)}>No</button>
            </span>
          ) : (
            <button type="button" className="boton boton-peligro" onClick={() => setConfirmando(true)}>
              Borrar
            </button>
          )}
        </div>
      )}
    </li>
  )
}
