# Backend de productos

Este módulo implementa los cinco endpoints de la persona 1. En el repositorio va dentro de `src/backend/`. En el ZIP final, el equipo coloca `backend/` y `frontend/` en la raíz junto al README general.

El módulo usa la opción B del enunciado, con una URL pública por producto. Las fotos de los seis productos de prueba vienen del catálogo de [DummyJSON](https://dummyjson.com/docs/products).

## Integración

En `backend/app.js`, después de habilitar `express.json()` y antes de los manejadores finales, monta el router:

```js
app.use('/productos', require('./routes/productoRoutes'));
```

El backend común aporta Express, Mongoose, la conexión a MongoDB y los middlewares `verificarToken` (exportado por `middlewares/auth.js`) y `soloAdmin` (exportado por `middlewares/roles.js`). Las operaciones de escritura pasan por ambos. El primero devuelve 401 sin token válido y el segundo, 403 sin rol de administrador. El manejador de errores de la aplicación responde con `{ mensaje }`.

En el `backend/seed.js` del equipo, importa `Producto` de `./models/Producto` y `productos` de `./data/productosSeed`. Después de conectar y limpiar los datos de prueba, ejecuta `await Producto.insertMany(productos)` dentro de la función de siembra.

## Contrato de la API

| Método | Ruta | Acceso | Respuesta correcta |
| --- | --- | --- | --- |
| GET | `/productos` | Público | 200, arreglo de productos |
| GET | `/productos/:id` | Público | 200, producto |
| POST | `/productos` | Admin | 201, producto creado |
| PUT | `/productos/:id` | Admin | 200, producto actualizado |
| DELETE | `/productos/:id` | Admin | 200, confirmación en `mensaje` |

El frontend identifica cada producto mediante `_id` y usa `imagen` directamente en `<img src>`. Puede obtener las categorías del listado sin filtros. `GET /productos?buscar=AIRPODS&categoria=accesorios` combina texto parcial sin distinción de mayúsculas con una categoría exacta. Los caracteres especiales en la búsqueda se tratan como texto. La base local acordada por el grupo puede ser `http://localhost:3000`.

Al conectar `productos.api.ts` con `nodoApi`, configura `VITE_API_URL` y usa la pestaña **Usar URL** del formulario de producto. La pestaña **Subir archivo** del frontend actual convierte la foto a base64 para su almacenamiento simulado. Con la opción B, el formulario debe enviar una URL pública HTTP o HTTPS.

Para POST y PUT usa `Content-Type: application/json` y `Authorization: Bearer <token>`. Ejemplo del JSON de creación:

```json
{
  "nombre": "Apple AirPods",
  "descripcion": "Audífonos inalámbricos con estuche de carga.",
  "precio": 6900,
  "categoria": "accesorios",
  "stock": 24,
  "imagen": "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods/thumbnail.webp"
}
```

`precio` y `stock` se envían como números. En PUT se puede enviar solo el campo que cambia, por ejemplo `{ "stock": 12 }`. La imagen anterior se conserva si se omite. Los errores se devuelven como `{ "mensaje": "..." }`.

## Comprobaciones en el proyecto integrado

- Confirma que el seed carga seis productos y que las fotos se muestran en el catálogo y el detalle.
- Prueba una búsqueda combinada y comprueba que `buscar=.` no coincida con cualquier producto.
- Prueba un ID inválido y uno válido que no exista. Ambos deben dar 404.
- En POST comprueba el 400 con precio cero, stock negativo o decimal y URL inválida.
- Prueba POST sin token, con token de cliente y con token de admin. Deben responder 401, 403 y 201 respectivamente.
- Haz un PUT solo con stock para confirmar que la imagen se conserva. Elimina el producto y vuelve a consultarlo para comprobar el 404.
- El módulo de pedidos conserva el nombre y el precio que tenía cada producto al hacer la compra.
