import { createContext } from 'react'

// Estado global de la sesión. Lo rellena AuthProvider y se lee con useAuth()
export const AuthContext = createContext(null)
