interface CatalogHeroProps {
  total?: number
}

export default function CatalogHero({ total }: CatalogHeroProps) {
  return (
    <section className="flex flex-col gap-3 pt-10 md:pt-14">
      <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">Catálogo</p>
      <h1 className="max-w-3xl font-display text-display font-bold tracking-tight text-balance">
        Todo lo que tu escritorio necesita
      </h1>
      <p className="text-muted-foreground">
        {total === undefined ? 'Tecnología y accesorios' : `${total} ${total === 1 ? 'producto' : 'productos'}`} · envío a todo
        el país
      </p>
    </section>
  )
}
