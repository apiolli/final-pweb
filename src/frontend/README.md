# Nodo · tienda en línea (frontend)

Frontend de la tienda en línea con panel de administración. Es solo UI: toda la data sale de una capa mock local que imita los endpoints del backend, con latencia simulada.

## Requisitos

- Node.js 20 o superior

## Scripts

```bash
npm install       # dependencias
npm run dev       # servidor de desarrollo en http://localhost:5173
npm run build     # tsc + build de producción en dist/
npm run preview   # sirve el build de producción
npm run lint      # ESLint (incluye las reglas del React Compiler)
```

## Credenciales de prueba (mock)

| Rol | Email | Contraseña |
|---|---|---|
| Administrador | `admin@tienda.com` | `admin123` |
| Cliente | `cliente@tienda.com` | `cliente123` |

En desarrollo, la pantalla de inicio de sesión tiene botones para rellenarlas.

## Stack

React 19 con React Compiler, Vite 8, TypeScript, Tailwind CSS 4 + `tw-animate-css`, shadcn (`base-nova`, sobre Base UI), lucide-react, React Router 8, TanStack Query, Zustand, react-hook-form + Zod y sonner. Las animaciones son solo CSS y View Transitions.

## Estructura

```
src/
├── api/              # única capa de datos: *.api.ts (hoy mock, mañana axios)
│   └── mock/         # data.ts, db.ts (localStorage "nodo-db"), delay.ts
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

## Capa mock

- Los datos se guardan en `localStorage` (`nodo-db`), así los cambios del panel se ven en el catálogo.
- Cada llamada tarda entre 350 y 750 ms para que se vean los estados de carga.
- `?mockError=1` en la URL hace fallar la siguiente llamada (solo en desarrollo).
- "Restablecer datos de prueba", en el menú de usuario (solo en desarrollo), vuelve a los datos iniciales.

## Conectar el backend real

1. Copia `.env.example` a `.env` y define `VITE_API_URL`.
2. En `src/api/*.api.ts` reemplaza el cuerpo de cada función por la llamada con `nodoApi` (`src/api/nodo-api.ts`), por ejemplo `nodoApi.get('/productos', { params: filtros }).then((r) => r.data)`. Cada función indica su endpoint en un comentario.

Los componentes y los hooks no cambian.
