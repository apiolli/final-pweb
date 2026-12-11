// Modelos del dominio. Los _id son strings para parecerse a MongoDB.

export type Rol = 'cliente' | 'admin'
export type EstadoPedido = 'pendiente' | 'enviado' | 'entregado'

export interface Usuario {
  _id: string
  nombre: string
  email: string
  rol: Rol
  fechaRegistro: string // ISO
}

export interface Producto {
  _id: string
  nombre: string
  descripcion: string
  precio: number // > 0
  categoria: string
  stock: number // entero >= 0
  imagen: string // ruta o URL
  fechaCreacion: string
}

export interface ItemPedido {
  producto: string // _id del producto
  nombre: string
  precio: number
  cantidad: number
  imagen?: string // solo para la UI
}

export interface Pedido {
  _id: string
  usuario: Pick<Usuario, '_id' | 'nombre' | 'email'>
  items: ItemPedido[]
  total: number
  estado: EstadoPedido
  fecha: string
}

export interface Sesion {
  token: string
  usuario: Usuario
}

export interface FiltrosProductos {
  buscar?: string
  categoria?: string
}

// Datos que se envían al crear o editar un producto.
export type ProductoInput = Omit<Producto, '_id' | 'fechaCreacion'>

// Lo que el carrito envía al crear un pedido.
export interface ItemPedidoInput {
  producto: string
  cantidad: number
}
