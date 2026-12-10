import type { Pedido, Producto, Usuario } from '@/types/types'

import { pedidosIniciales, productosIniciales, usuariosIniciales, type UsuarioMock } from './data'

// "Base de datos" en memoria que se guarda en localStorage tras cada escritura.
const DB_KEY = 'nodo-db'

interface Db {
  usuarios: UsuarioMock[]
  productos: Producto[]
  pedidos: Pedido[]
}

const semilla = (): Db => structuredClone({
  usuarios: usuariosIniciales,
  productos: productosIniciales,
  pedidos: pedidosIniciales,
})

const cargar = (): Db => {
  try {
    const guardado = localStorage.getItem(DB_KEY)
    if (guardado) return JSON.parse(guardado) as Db
  } catch {
    // Datos corruptos: se vuelve a la semilla.
  }
  return semilla()
}

export const db: Db = cargar()

export const save = () => {
  localStorage.setItem(DB_KEY, JSON.stringify(db))
}

export const resetDb = () => {
  const nueva = semilla()
  db.usuarios = nueva.usuarios
  db.productos = nueva.productos
  db.pedidos = nueva.pedidos
  save()
}

// Ids con forma de ObjectId de MongoDB (24 caracteres hexadecimales).
export const newId = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, '0')).join('')

// Simula el header Authorization: el token del mock tiene la forma "mock.{_id}".
export const usuarioDesdeToken = (token: string | null) => {
  if (!token?.startsWith('mock.')) return undefined
  return db.usuarios.find((u) => u._id === token.slice(5))
}

// Quita la contraseña antes de devolver un usuario a la UI.
export const publico = ({ _id, nombre, email, rol, fechaRegistro }: UsuarioMock): Usuario => ({
  _id,
  nombre,
  email,
  rol,
  fechaRegistro,
})
