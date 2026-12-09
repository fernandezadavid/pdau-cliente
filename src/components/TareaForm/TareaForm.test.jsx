import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ApiError } from '../../services/api'
import { TareaForm } from './TareaForm'

describe('TareaForm', () => {
  it('no llama a onGuardar y enseña los errores si faltan campos', async () => {
    const onGuardar = vi.fn()
    render(<TareaForm onGuardar={onGuardar} />)
    await userEvent.click(screen.getByRole('button', { name: 'Crear tarea' }))
    expect(onGuardar).not.toHaveBeenCalled()
    expect(screen.getByText('El título es obligatorio')).toBeInTheDocument()
    expect(screen.getByText('Elige un módulo')).toBeInTheDocument()
    expect(screen.getByText('La fecha de entrega es obligatoria')).toBeInTheDocument()
  })

  it('solo enseña la nota cuando el estado es Entregada', async () => {
    render(<TareaForm onGuardar={vi.fn()} />)
    expect(screen.queryByText('Nota (opcional)')).not.toBeInTheDocument()
    await userEvent.selectOptions(screen.getByLabelText('Estado'), 'ENTREGADA')
    expect(screen.getByText('Nota (opcional)')).toBeInTheDocument()
  })

  it('manda los datos con el formato de la API y se vacía al crear', async () => {
    const onGuardar = vi.fn().mockResolvedValue()
    render(<TareaForm onGuardar={onGuardar} />)
    await userEvent.type(screen.getByLabelText(/Título/), '  Tarea UT2.2  ')
    await userEvent.selectOptions(screen.getByLabelText('Módulo'), 'PDAU')
    await userEvent.type(screen.getByLabelText('Fecha de entrega'), '2026-12-14')
    await userEvent.click(screen.getByRole('button', { name: 'Crear tarea' }))
    expect(onGuardar).toHaveBeenCalledWith({
      titulo: 'Tarea UT2.2', descripcion: null, modulo: 'PDAU',
      fechaEntrega: '2026-12-14', estado: 'PENDIENTE', nota: null,
    })
    expect(screen.getByLabelText(/Título/)).toHaveValue('')
  })

  it('pinta debajo de cada campo los errores 400 que devuelve la API', async () => {
    const onGuardar = vi.fn().mockRejectedValue(
      new ApiError(400, 'Revisa los campos', { titulo: 'El título admite como máximo 120 caracteres' }))
    const tarea = { id: 7, titulo: 'X', descripcion: null, modulo: 'AD', fechaEntrega: '2026-12-20', estado: 'PENDIENTE', nota: null }
    render(<TareaForm tarea={tarea} onGuardar={onGuardar} onCancelar={vi.fn()} />)
    expect(screen.getByText('Editar tarea #7')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }))
    expect(await screen.findByText('El título admite como máximo 120 caracteres')).toBeInTheDocument()
  })
})
