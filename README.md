# Nodo · Tienda en línea con panel de administración

Proyecto final de Programación Web — Full Stack. Tienda en línea donde los clientes ven el catálogo con fotos, arman un carrito y hacen pedidos, y un administrador gestiona productos y pedidos desde un panel.

- **Backend** (`backend/`): Node.js, Express, MongoDB con Mongoose, arquitectura MVC y autenticación con JWT.
- **Frontend** (`frontend/`): React con Vite. Consume la API del backend.

## Integrantes

| Integrante | Área |
| --- | --- |
| Salim Basora | 1. Autenticación y usuarios: modelo Usuario, registro, login, JWT, roles y middlewares |
| Raymel Ramírez | 2. Productos y catálogo: modelo Producto, CRUD con foto, búsqueda y filtro, seed de productos |
| Wagner Rodríguez | 3. Carrito y pedidos: modelo Pedido, creación de pedidos, stock e historial; conexión del frontend con la API |
| César Díaz | 4. Panel de administración y documentación: frontend (pantallas y panel), integración y README |

## Requisitos

- Node.js 20 o superior
- MongoDB local o una cadena de conexión de MongoDB Atlas

## Instalación y ejecución

Se usan dos terminales: una para el backend y otra para el frontend.

### 1. Backend

```bash
cd backend
npm install
```

Copia `backend/.env.example` como `backend/.env` y completa las variables:

| Variable | Descripción | Ejemplo |
| --- | --- | --- |
| `MONGODB_URI` | Cadena de conexión de MongoDB | `mongodb://127.0.0.1:27017/tienda` |
| `PORT` | Puerto del servidor | `3000` |
| `JWT_SECRET` | Clave para firmar los tokens | cualquier texto largo y secreto |

Carga los datos de prueba y levanta el servidor:

```bash
npm run seed
npm run dev
```

El seed borra los productos, usuarios y pedidos de la base configurada y crea 6 productos con foto, un administrador y un cliente. La API queda en `http://localhost:3000`.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Abre `http://localhost:5173`. Si el backend usa otro puerto, copia `frontend/.env.example` como `frontend/.env` y cambia `VITE_API_URL`; sin ese archivo se usa `http://localhost:3000`.

## Credenciales de prueba

Las crea `npm run seed`.

| Rol | Email | Contraseña |
| --- | --- | --- |
| Administrador | `admin@tienda.com` | `admin123` |
| Cliente | `cliente@tienda.com` | `cliente123` |

## Endpoints

Los errores se responden como `{ "mensaje": "..." }`. Las rutas protegidas reciben el token en `Authorization: Bearer <token>` y responden 401 sin token válido y 403 si el rol no corresponde.

| Método | Ruta | Acción | Acceso |
| --- | --- | --- | --- |
| POST | `/auth/registro` | Registrar un cliente | Público |
| POST | `/auth/login` | Iniciar sesión (devuelve el token) | Público |
| GET | `/productos?buscar=&categoria=` | Listar con búsqueda por nombre y filtro por categoría | Público |
| GET | `/productos/:id` | Detalle de un producto | Público |
| POST | `/productos` | Crear un producto con foto | Admin |
| PUT | `/productos/:id` | Actualizar un producto | Admin |
| DELETE | `/productos/:id` | Eliminar un producto | Admin |
| POST | `/pedidos` | Crear un pedido desde el carrito | Cliente |
| GET | `/pedidos/mis-pedidos` | Historial de pedidos del cliente | Cliente |
| GET | `/pedidos` | Listar todos los pedidos | Admin |
| PUT | `/pedidos/:id/estado` | Cambiar el estado de un pedido | Admin |

## Decisiones

- **Foto del producto:** opción B. Se guarda la URL pública de la imagen; el formulario del panel valida que empiece con `http://` o `https://`.
- **Pedidos:** el backend recalcula el total con los precios de la base, descuenta el stock y rechaza el pedido con 400 si no alcanza. Cada pedido guarda el nombre y el precio del momento de la compra.
- **Carrito:** se guarda en `localStorage`, así se conserva al recargar la página.
- **Categorías:** se guardan en minúsculas y el filtro no distingue mayúsculas.

## Estructura

```
├── README.md
├── backend/
│   ├── app.js
│   ├── seed.js
│   ├── data/          # productos del seed
│   ├── models/        # Usuario, Producto, Pedido
│   ├── controllers/
│   ├── routes/
│   └── middlewares/   # verificarToken, soloAdmin, soloCliente
└── frontend/          # ver frontend/README.md
```
