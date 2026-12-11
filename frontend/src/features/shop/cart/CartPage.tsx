import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { ShoppingBag } from 'lucide-react'
import { toast } from 'sonner'

import { toApiError } from '@/api/errors'
import ConfirmAction from '@/components/custom/ConfirmAction'
import EmptyState from '@/components/custom/EmptyState'
import SectionHeading from '@/components/custom/SectionHeading'
import { Button, buttonVariants } from '@/components/ui/button'
import { ForbiddenPage } from '@/features/errors/ErrorPages'
import { loginPath } from '@/lib/redirect'
import { useCantidadTotal, useCart, useTotalCarrito } from '@/stores/cart.store'
import { isAdmin, useUsuario } from '@/stores/session.store'

import CartItemRow from './components/CartItemRow'
import CartSummary from './components/CartSummary'
import CheckoutDialog from './components/CheckoutDialog'
import MobileCartBar from './components/MobileCartBar'
import { useCartStockSync } from './hooks/useCartStockSync'
import { useCreateOrder } from './hooks/useCreateOrder'

export default function CartPage() {
  const usuario = useUsuario()
  const navigate = useNavigate()
  const items = useCart((s) => s.items)
  const vaciar = useCart((s) => s.vaciar)
  const cantidad = useCantidadTotal()
  const total = useTotalCarrito()
  const { ajustados, sincronizado, refetch } = useCartStockSync()
  const crearPedido = useCreateOrder()
  const [checkoutAbierto, setCheckoutAbierto] = useState(false)

  // El admin no compra.
  if (isAdmin(usuario)) return <ForbiddenPage />

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="sr-only">Tu carrito</h1>
        <EmptyState
          icon={ShoppingBag}
          title="Tu carrito está vacío"
          description="Explora el catálogo y agrega lo que necesites."
          action={
            <Link to="/" className={buttonVariants({ size: 'lg' })}>
              Ver catálogo
            </Link>
          }
        />
      </div>
    )
  }

  const agotados = items.filter((i) => i.stock === 0).length
  const bloqueado = !sincronizado || agotados > 0 || crearPedido.isPending
  const aviso = agotados > 0 ? 'Quita los productos agotados para continuar.' : undefined
  const itemsValidos = items.filter((i) => i.stock > 0)

  const realizarPedido = () => {
    if (!usuario) {
      toast.info('Inicia sesión para completar tu pedido')
      navigate(loginPath('/carrito'))
      return
    }
    setCheckoutAbierto(true)
  }

  const confirmar = () => {
    crearPedido.mutate(
      itemsValidos.map((i) => ({ producto: i.productoId, cantidad: i.cantidad })),
      {
        onSuccess: (pedido) => {
          setCheckoutAbierto(false)
          vaciar()
          toast.success('¡Pedido realizado!')
          navigate(`/mis-pedidos?nuevo=${pedido._id}`)
        },
        onError: (error) => {
          setCheckoutAbierto(false)
          toast.error(toApiError(error).message, { duration: 5000 })
          // Se vuelve a consultar el stock para marcar la fila afectada.
          refetch()
        },
      },
    )
  }

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 pb-28 sm:px-6 md:py-14 lg:px-8 lg:pb-14">
      <SectionHeading
        title={
          <>
            Tu carrito{' '}
            <span className="font-sans text-xl font-normal text-muted-foreground tabular-nums">
              ({cantidad} {cantidad === 1 ? 'producto' : 'productos'})
            </span>
          </>
        }
      />
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <section aria-label="Productos del carrito" className="flex flex-col">
          <ul className="border-t">
            {items.map((item) => (
              <CartItemRow key={item.productoId} item={item} ajustadoA={ajustados[item.productoId]} />
            ))}
          </ul>
          <ConfirmAction
            title="¿Vaciar el carrito?"
            description="Se quitarán todos los productos."
            confirmLabel="Vaciar carrito"
            onConfirm={vaciar}
            trigger={
              <Button variant="ghost" className="mt-4 w-fit text-muted-foreground hover:text-destructive">
                Vaciar carrito
              </Button>
            }
          />
        </section>
        <aside>
          <CartSummary total={total} disabled={bloqueado} aviso={aviso} onCheckout={realizarPedido} />
        </aside>
      </div>
      <MobileCartBar total={total} disabled={bloqueado} onCheckout={realizarPedido} />
      <CheckoutDialog
        open={checkoutAbierto}
        onOpenChange={setCheckoutAbierto}
        items={itemsValidos}
        total={total}
        pending={crearPedido.isPending}
        onConfirm={confirmar}
      />
    </div>
  )
}
