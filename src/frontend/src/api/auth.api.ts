import type { Sesion } from '@/types/types'
import type { LoginValues } from '@/lib/schemas'

import { ApiError } from './errors'
import { db, newId, publico, save } from './mock/db'
import { delay } from './mock/delay'

export interface RegistroInput {
  nombre: string
  email: string
  password: string
}

const sesionDe = (usuario: (typeof db.usuarios)[number]): Sesion => ({
  token: `mock.${usuario._id}`,
  usuario: publico(usuario),
})

// POST /auth/registro
export const registro = async (data: RegistroInput): Promise<Sesion> => {
  await delay()
  const email = data.email.trim().toLowerCase()
  if (db.usuarios.some((u) => u.email === email)) {
    throw new ApiError(409, 'Este email ya está registrado')
  }
  const usuario = {
    _id: newId(),
    nombre: data.nombre.trim(),
    email,
    password: data.password,
    rol: 'cliente' as const,
    fechaRegistro: new Date().toISOString(),
  }
  db.usuarios.push(usuario)
  save()
  return sesionDe(usuario)
}

// POST /auth/login
export const login = async (data: LoginValues): Promise<Sesion> => {
  await delay()
  const email = data.email.trim().toLowerCase()
  const usuario = db.usuarios.find((u) => u.email === email && u.password === data.password)
  if (!usuario) throw new ApiError(401, 'Email o contraseña incorrectos')
  return sesionDe(usuario)
}
