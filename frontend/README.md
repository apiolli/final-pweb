# Nodo · tienda en línea (frontend)

Frontend de la tienda en línea con panel de administración. Consume la API REST de `backend/` (Express + MongoDB).

## Requisitos

- Node.js 20 o superior
- El backend corriendo (por defecto en `http://localhost:3000`; ver `../backend/README.md`)

## Configuración

Copia `.env.example` a `.env`. `VITE_API_URL` apunta al backend; si falta, se usa `http://localhost:3000`.

## Scripts

```bash
npm install       # dependencias
npm run dev       # servidor de desarrollo en http://localhost:5173
npm run build     # tsc + build de producción en dist/
npm run preview   # sirve el build de producción
npm run lint      # ESLint (incluye las reglas del React Compiler)
```

## Credenciales de prueba

| Rol | Email | Contraseña |
|---|---|---|
| Administrador | `admin@tienda.com` | `admin123` |
| Cliente | `cliente@tienda.com` | `cliente123` |

Las crea `npm run seed` en el backend. En desarrollo, la pantalla de inicio de sesión tiene botones para rellenarlas.

## Stack

React 19 con React Compiler, Vite 8, TypeScript, Tailwind CSS 4 + `tw-animate-css`, shadcn (`base-nova`, sobre Base UI), lucide-react, React Router 8, TanStack Query, Zustand, react-hook-form + Zod y sonner. Las animaciones son solo CSS y View Transitions.

## Estructura

```
src/
├── api/              # única capa de datos: *.api.ts sobre nodoApi (axios)
├── components/
│   ├── ui/           # componentes de shadcn
│   ├── custom/       # componentes propios reutilizables
│   └── layout/       # AppLayout, ProtectedRoute, ScrollToTop
├── features/         # una carpeta por pantalla, con components/ y hooks/
│   ├── shop/         # header, catálogo, detalle y carrito
│   ├── auth/         # login y registro
│   ├── orders/       # mis pedidos
│   ├── admin/        # consola: productos y pedidos
│   └── errors/       # 403, 404 y error de ruta
├── hooks/            # hooks genéricos
├── lib/              # formato, esquemas Zod, query client, redirect, token…
├── router/           # app.router.tsx + pages.ts (páginas lazy)
├── stores/           # sesión, carrito y tema (persistidos)
└── types/            # modelos del dominio
```

Los componentes nunca llaman a `api/` directamente: usan los hooks de la carpeta `hooks/` de su feature.

## Conexión con el backend

- `src/api/nodo-api.ts` crea la instancia de axios, agrega `Authorization: Bearer <token>` y cierra la sesión si el backend responde 401.
- `src/api/errors.ts` convierte cualquier error en `ApiError { status, message }` con el `mensaje` del backend. Si el servidor no responde, el status es 0 y se muestra "No pudimos conectar con el servidor".
- El backend devuelve `usuario.id`; `auth.api.ts` lo convierte en `_id`. Como el registro no devuelve token, después de registrarse se inicia sesión con las mismas credenciales.
- La foto del producto es una URL pública HTTP o HTTPS (el backend no recibe archivos).
