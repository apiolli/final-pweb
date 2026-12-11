import type { Producto } from '@/types/types'
import SectionHeading from '@/components/custom/SectionHeading'
import ProductGrid from '@/features/shop/catalog/components/ProductGrid'
import { useProducts } from '@/features/shop/catalog/hooks/useProducts'

export default function RelatedProducts({ producto }: { producto: Producto }) {
  const { data } = useProducts({ categoria: producto.categoria })
  const otros = data?.filter((p) => p._id !== producto._id).slice(0, 4)

  if (!otros?.length) return null

  return (
    <section className="flex flex-col gap-6 border-t pt-10 md:pt-14" aria-labelledby="relacionados">
      <SectionHeading as="h2" title={<span id="relacionados">Otros productos de la categoría</span>} />
      <ProductGrid productos={otros} />
    </section>
  )
}
