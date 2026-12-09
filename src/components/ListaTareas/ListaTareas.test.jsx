import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { ListaTareas } from './ListaTareas'

const TAREAS = [
  { id: 1, titulo: 'Tarea UT2.1', modulo: 'PDAU', fechaEntrega: '2026-12-14', estado: 'EN_CURSO', nota: null, descripcion: null },
  { id: 2, titulo: 'Tarea PSP02', modulo: 'PSP', fechaEntrega: '2026-12-09', estado: 'ENTREGADA', nota: 9.5, descripcion: null },
  { id: 3, titulo: 'Tarea SGE02', modulo: 'SGE', fechaEntrega: '2027-01-10', estado: 'PENDIENTE', nota: null, descripcion: null },
]

describe('ListaTareas', () => {
  it('filtra mientras escribes y Escape vacía el buscador', async () => {
    render(<ListaTareas tareas={TAREAS} soloLectura />)
    const buscador = screen.getByLabelText('Buscar tareas')
    await userEvent.type(buscador, 'psp')
    expect(screen.getAllByRole('listitem')).toHaveLength(1)
    expect(screen.getByText('1 de 3 tareas')).toBeInTheDocument()
    await userEvent.keyboard('{Escape}')
    expect(buscador).toHaveValue('')
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
  })

  it('filtra por estado y avisa si no hay ninguna', async () => {
    render(<ListaTareas tareas={TAREAS.filter((t) => t.estado !== 'PENDIENTE')} soloLectura />)
    await userEvent.selectOptions(screen.getByLabelText('Filtrar por estado'), 'PENDIENTE')
    expect(screen.getByText('Ninguna tarea coincide con el filtro.')).toBeInTheDocument()
  })

  it('en modo solo lectura no hay botones', () => {
    render(<ListaTareas tareas={TAREAS} soloLectura />)
    expect(screen.queryByRole('button', { name: 'Borrar' })).not.toBeInTheDocument()
  })
})
