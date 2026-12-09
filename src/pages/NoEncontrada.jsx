import { Link } from 'react-router'

export function NoEncontrada() {
  return (
    <main className="pagina">
      <h1>Página no encontrada</h1>
      <p>Esta dirección no existe. <Link to="/">Volver al inicio</Link></p>
    </main>
  )
}
