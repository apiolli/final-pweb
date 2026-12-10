import type { EstadoPedido, Pedido, Producto, Usuario } from '@/types/types'

// Usuario del mock: la contraseña existe SOLO aquí y nunca se devuelve a la UI.
export interface UsuarioMock extends Usuario {
  password: string
}

const DIA = 24 * 60 * 60 * 1000
const haceDias = (dias: number, horas = 0) =>
  new Date(Date.now() - dias * DIA - horas * 60 * 60 * 1000).toISOString()

export const usuariosIniciales: UsuarioMock[] = [
  {
    _id: 'u0000000000000000000ad01',
    nombre: 'Andrea Administradora',
    email: 'admin@tienda.com',
    password: 'admin123',
    rol: 'admin',
    fechaRegistro: haceDias(120),
  },
  {
    _id: 'u0000000000000000000c1e1',
    nombre: 'Carlos Cliente',
    email: 'cliente@tienda.com',
    password: 'cliente123',
    rol: 'cliente',
    fechaRegistro: haceDias(60),
  },
]

export const productosIniciales: Producto[] = [
  {
    _id: 'p00000000000000000000a01',
    nombre: 'Mouse inalámbrico',
    descripcion:
      'Mouse óptico con 6 botones, sensor de 4000 DPI y conexión inalámbrica de 2,4 GHz. Batería de larga duración y diseño ergonómico para uso diario.',
    precio: 850,
    categoria: 'accesorios',
    stock: 20,
    imagen: '/productos/mouse.svg',
    fechaCreacion: haceDias(30),
  },
  {
    _id: 'p00000000000000000000a02',
    nombre: 'Teclado mecánico compacto',
    descripcion:
      'Teclado mecánico al 75 % con switches táctiles, retroiluminación cálida y teclas PBT. Conexión USB-C desmontable.',
    precio: 1290,
    categoria: 'accesorios',
    stock: 4,
    imagen: '/productos/teclado.svg',
    fechaCreacion: haceDias(28),
  },
  {
    _id: 'p00000000000000000000a03',
    nombre: 'Soporte de aluminio para laptop',
    descripcion:
      'Soporte plegable de aluminio con seis alturas. Eleva la pantalla al nivel de los ojos y mejora la ventilación del equipo.',
    precio: 320,
    categoria: 'accesorios',
    stock: 15,
    imagen: '/productos/soporte.svg',
    fechaCreacion: haceDias(25),
  },
  {
    _id: 'p00000000000000000000a04',
    nombre: 'Hub USB-C 7 en 1',
    descripcion:
      'Adaptador USB-C con HDMI 4K, tres puertos USB-A, lector de tarjetas SD y microSD y carga de 100 W.',
    precio: 450,
    categoria: 'accesorios',
    stock: 0,
    imagen: '/productos/hub.svg',
    fechaCreacion: haceDias(22),
  },
  {
    _id: 'p00000000000000000000b01',
    nombre: 'Audífonos inalámbricos',
    descripcion:
      'Audífonos over-ear con cancelación activa de ruido, 30 horas de batería y micrófono para llamadas.',
    precio: 1490,
    categoria: 'audio',
    stock: 8,
    imagen: '/productos/audifonos.svg',
    fechaCreacion: haceDias(20),
  },
  {
    _id: 'p00000000000000000000b02',
    nombre: 'Parlante bluetooth portátil',
    descripcion:
      'Parlante resistente al agua con sonido de 360°, 12 horas de autonomía y correa para llevarlo a todas partes.',
    precio: 690,
    categoria: 'audio',
    stock: 3,
    imagen: '/productos/parlante.svg',
    fechaCreacion: haceDias(18),
  },
  {
    _id: 'p00000000000000000000b03',
    nombre: 'Micrófono USB de condensador',
    descripcion:
      'Micrófono cardioide para streaming y reuniones, con soporte de escritorio, control de ganancia y salida para audífonos.',
    precio: 980,
    categoria: 'audio',
    stock: 12,
    imagen: '/productos/microfono.svg',
    fechaCreacion: haceDias(16),
  },
  {
    _id: 'p00000000000000000000c01',
    nombre: 'SSD externo 1 TB',
    descripcion:
      'Unidad de estado sólido portátil con velocidades de hasta 1050 MB/s, carcasa de aluminio y cable USB-C incluido.',
    precio: 1150,
    categoria: 'almacenamiento',
    stock: 10,
    imagen: '/productos/ssd.svg',
    fechaCreacion: haceDias(14),
  },
  {
    _id: 'p00000000000000000000c02',
    nombre: 'Memoria USB 128 GB',
    descripcion:
      'Memoria USB 3.2 compacta con carcasa metálica y argolla para llavero. Ideal para respaldos rápidos.',
    precio: 90,
    categoria: 'almacenamiento',
    stock: 40,
    imagen: '/productos/memoria.svg',
    fechaCreacion: haceDias(12),
  },
  {
    _id: 'p00000000000000000000c03',
    nombre: 'Disco duro externo 2 TB',
    descripcion:
      'Disco duro portátil de 2 TB para respaldos y archivos grandes, compatible con Windows y macOS.',
    precio: 780,
    categoria: 'almacenamiento',
    stock: 6,
    imagen: '/productos/disco.svg',
    fechaCreacion: haceDias(10),
  },
  {
    _id: 'p00000000000000000000d01',
    nombre: 'Monitor 27" QHD',
    descripcion:
      'Monitor IPS de 27 pulgadas con resolución 2560 × 1440, 144 Hz y bordes delgados. Base ajustable en altura.',
    precio: 2800,
    categoria: 'monitores',
    stock: 5,
    imagen: '/productos/monitor-27.svg',
    fechaCreacion: haceDias(8),
  },
  {
    _id: 'p00000000000000000000d02',
    nombre: 'Monitor 24" Full HD',
    descripcion:
      'Monitor de 24 pulgadas Full HD con panel IPS, 75 Hz y filtro de luz azul para jornadas largas.',
    precio: 1650,
    categoria: 'monitores',
    stock: 9,
    imagen: '/productos/monitor-24.svg',
    fechaCreacion: haceDias(6),
  },
]

const cliente = usuariosIniciales[1]

const item = (indice: number, cantidad: number) => {
  const p = productosIniciales[indice]
  return { producto: p._id, nombre: p.nombre, precio: p.precio, cantidad, imagen: p.imagen }
}

const pedido = (
  id: string,
  dias: number,
  estado: EstadoPedido,
  items: ReturnType<typeof item>[],
): Pedido => ({
  _id: id,
  usuario: { _id: cliente._id, nombre: cliente.nombre, email: cliente.email },
  items,
  total: items.reduce((suma, i) => suma + i.precio * i.cantidad, 0),
  estado,
  fecha: haceDias(dias, 3),
})

export const pedidosIniciales: Pedido[] = [
  pedido('o000000000000000a1b2c301', 1, 'pendiente', [item(0, 2), item(1, 1)]),
  pedido('o000000000000000d4e5f602', 3, 'pendiente', [item(8, 3)]),
  pedido('o000000000000000a7b8c903', 6, 'enviado', [item(4, 1), item(6, 1), item(8, 1), item(2, 1)]),
  pedido('o000000000000000f1e2d304', 9, 'enviado', [item(10, 1)]),
  pedido('o000000000000000c5b6a705', 14, 'entregado', [item(7, 1), item(9, 1)]),
  pedido('o000000000000000e8f9a006', 19, 'entregado', [item(5, 2), item(0, 1)]),
]
