import type { Pedido } from '@/types/types'
import ProductImage from '@/components/custom/ProductImage'
import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { formatPrice, orderNumber } from '@/lib/format'

export default function OrderItemsTable({ pedido }: { pedido: Pedido }) {
  return (
    <div className="overflow-x-auto rounded-lg border">
      <Table>
        <TableCaption className="sr-only">Productos del pedido #{orderNumber(pedido._id)}</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="text-xs tracking-wider uppercase">Producto</TableHead>
            <TableHead className="text-right text-xs tracking-wider uppercase">Precio</TableHead>
            <TableHead className="text-right text-xs tracking-wider uppercase">Cant.</TableHead>
            <TableHead className="text-right text-xs tracking-wider uppercase">Subtotal</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pedido.items.map((item) => (
            <TableRow key={item.producto}>
              <TableCell className="whitespace-normal">
                <div className="flex min-w-36 items-center gap-3">
                  <ProductImage src={item.imagen ?? ''} alt={item.nombre} compact className="size-10 shrink-0" />
                  <span className="font-medium">{item.nombre}</span>
                </div>
              </TableCell>
              <TableCell className="text-right tabular-nums">{formatPrice(item.precio)}</TableCell>
              <TableCell className="text-right tabular-nums">{item.cantidad}</TableCell>
              <TableCell className="text-right tabular-nums">{formatPrice(item.precio * item.cantidad)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={3} className="font-medium">
              Total
            </TableCell>
            <TableCell className="text-right font-display font-semibold tabular-nums">{formatPrice(pedido.total)}</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  )
}
