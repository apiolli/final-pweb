import axios from 'axios'

import { getToken } from '@/lib/token'

// Cliente del backend. Si falta VITE_API_URL usa el puerto acordado (3000).
export const nodoApi = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  timeout: 15_000,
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
