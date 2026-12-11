import axios from 'axios'

import { getToken } from '@/lib/token'

// Instancia preparada para el backend real. Hoy no se usa: las funciones de
// api/*.api.ts llaman al mock. Cuando exista el backend solo cambia su cuerpo.
export const nodoApi = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

nodoApi.interceptors.request.use((config) => {
  const token = getToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

type Listener = () => void
const listeners = new Set<Listener>()

// Permite a session.store cerrar la sesión cuando el backend responde 401.
export const onUnauthorized = (listener: Listener) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

nodoApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      listeners.forEach((listener) => listener())
    }
    return Promise.reject(error)
  },
)
