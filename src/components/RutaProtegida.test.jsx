import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { AuthProvider } from '../context/AuthProvider'
import { RutaProtegida } from './RutaProtegida'

function montar() {
  render(
    <AuthProvider>
      <MemoryRouter initialEntries={['/gestion']}>
        <Routes>
          <Route path="/login" element={<p>Pantalla de login</p>} />
          <Route path="/gestion" element={<RutaProtegida><p>Zona privada</p></RutaProtegida>} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>,
  )
}

describe('RutaProtegida', () => {
  afterEach(() => vi.restoreAllMocks())

  it('sin sesión manda al login', () => {
    montar()
    expect(screen.getByText('Pantalla de login')).toBeInTheDocument()
    expect(screen.queryByText('Zona privada')).not.toBeInTheDocument()
  })

  it('con una sesión válida deja pasar', () => {
    const dentroDeMediaHora = new Date(Date.now() + 30 * 60 * 1000).toISOString()
    sessionStorage.setItem('pdau.sesion',
      JSON.stringify({ token: 'abc', usuario: 'admin', roles: ['ADMIN'], expiraEn: dentroDeMediaHora }))
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('{"usuario":"admin"}', { status: 200 }))
    montar()
    expect(screen.getByText('Zona privada')).toBeInTheDocument()
  })

  it('con una sesión caducada manda al login', () => {
    sessionStorage.setItem('pdau.sesion',
      JSON.stringify({ token: 'abc', usuario: 'admin', roles: ['ADMIN'], expiraEn: '2020-01-01T00:00:00Z' }))
    montar()
    expect(screen.getByText('Pantalla de login')).toBeInTheDocument()
  })
})
