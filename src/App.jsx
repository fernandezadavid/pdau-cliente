import { BrowserRouter, Route, Routes } from 'react-router'
import { Aviso } from './components/Aviso/Aviso'
import { BarraNav } from './components/BarraNav/BarraNav'
import { RutaProtegida } from './components/RutaProtegida'
import { AuthProvider } from './context/AuthProvider'
import { Inicio } from './pages/Inicio'
import { Login } from './pages/Login'
import { NoEncontrada } from './pages/NoEncontrada'
import { Panel } from './pages/Panel'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <BarraNav />
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/login" element={<Login />} />
          <Route path="/gestion" element={<RutaProtegida><Panel /></RutaProtegida>} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
        <Aviso />
      </BrowserRouter>
    </AuthProvider>
  )
}
