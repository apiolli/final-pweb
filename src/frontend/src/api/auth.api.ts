import type { Rol, Sesion } from '@/types/types'
import type { LoginValues } from '@/lib/schemas'

import { toApiError } from './errors'
import { nodoApi } from './nodo-api'

export interface RegistroInput {
  nombre: string
  email: string
  password: string
}

// Asi responde el backend en POST /auth/login
interface LoginRespuesta {
  token: string
  usuario: { id: string; nombre: string; email: string; rol: Rol }
}

// POST /auth/login
export const login = async (credenciales: LoginValues): Promise<Sesion> => {
  try {
    const { data } = await nodoApi.post<LoginRespuesta>('/auth/login', credenciales)
    // El backend manda "id" y el frontend usa "_id" (como en MongoDB)
    return {
      token: data.token,
      usuario: {
        _id: data.usuario.id,
        nombre: data.usuario.nombre,
        email: data.usuario.email,
        rol: data.usuario.rol,
        fechaRegistro: '', // el login no la devuelve y la UI no la usa
      },
    }
  } catch (error) {
    throw toApiError(error)
  }
}

// POST /auth/registro
// El registro no devuelve token, asi que despues de registrarse
// se inicia sesion con los mismos datos para entrar directo.
export const registro = async (datos: RegistroInput): Promise<Sesion> => {
  try {
    await nodoApi.post('/auth/registro', datos)
  } catch (error) {
    throw toApiError(error)
  }
  return login({ email: datos.email, password: datos.password })
}
