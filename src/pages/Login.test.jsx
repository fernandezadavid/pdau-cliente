import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { AuthProvider } from '../context/AuthProvider'
import { Login } from './Login'

function montar(estado) {
  render(
    <AuthProvider>
      <MemoryRouter initialEntries={[{ pathname: '/login', state: estado }]}>
        <Login />
      </MemoryRouter>
    </AuthProvider>,
  )
}

describe('Login', () => {
  it('avisa si se llega desde una ruta protegida', () => {
    montar({ desde: '/gestion', bloqueada: true })
    expect(screen.getByRole('alert')).toHaveTextContent('La página de gestión es privada')
  })

  it('con keyup detecta el Bloq Mayús en la contraseña', () => {
    montar()
    const clave = screen.getByLabelText('Contraseña')
    fireEvent.keyUp(clave, { key: 'A', modifierCapsLock: true })
    expect(screen.getByText('Tienes activado el Bloq Mayús')).toBeInTheDocument()
    fireEvent.keyUp(clave, { key: 'a', modifierCapsLock: false })
    expect(screen.queryByText('Tienes activado el Bloq Mayús')).not.toBeInTheDocument()
  })
})
