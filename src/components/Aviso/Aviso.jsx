import { useEffect, useState } from 'react'
import { AVISO } from '../../services/eventos'
import estilos from './Aviso.module.css'

// Escucha el evento pdau:aviso y enseña el mensaje unos segundos
export function Aviso() {
  const [aviso, setAviso] = useState(null)

  useEffect(() => {
    const alAvisar = (e) => setAviso({ ...e.detail, id: Date.now() })
    window.addEventListener(AVISO, alAvisar)
    return () => window.removeEventListener(AVISO, alAvisar)
  }, [])

  useEffect(() => {
    if (!aviso) return undefined
    const t = setTimeout(() => setAviso(null), 4000)
    return () => clearTimeout(t)
  }, [aviso])

  if (!aviso) return null
  return (
    <div role="status" className={`${estilos.aviso} ${estilos[aviso.tipo] ?? ''}`}>
      <span>{aviso.texto}</span>
      <button type="button" className={estilos.cerrar} onClick={() => setAviso(null)} aria-label="Cerrar aviso">
        ×
      </button>
    </div>
  )
}
