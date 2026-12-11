import { BRAND } from '@/lib/brand'
import Logo from '@/features/shop/header/Logo'

const COLLAGE = [
  { src: '/productos/audifonos.svg', className: '-rotate-4 translate-y-6' },
  { src: '/productos/monitor-27.svg', className: 'rotate-4 -translate-y-4 z-10' },
  { src: '/productos/mouse.svg', className: '-rotate-4 translate-y-10' },
]

// Panel de marca de la pantalla dividida (solo ≥ 1024 px).
export default function BrandPanel() {
  return (
    <aside className="relative hidden flex-col justify-between overflow-hidden bg-primary p-10 text-primary-foreground lg:flex">
      <Logo inverted showSubtitle className="text-primary-foreground focus-visible:ring-offset-primary" />
      <div className="flex flex-col gap-12">
        <p className="max-w-md font-display text-4xl leading-tight font-bold tracking-tight text-balance">
          Tecnología para tu escritorio, sin vueltas.
        </p>
        <div className="flex items-end justify-center gap-4" aria-hidden>
          {COLLAGE.map(({ src, className }) => (
            <div
              key={src}
              className={`aspect-square w-40 rounded-xl bg-primary-foreground/95 p-5 shadow-[0_8px_24px_-12px_oklch(0.22_0.012_60/0.25)] ${className}`}
            >
              <img src={src} alt="" className="size-full object-contain" />
            </div>
          ))}
        </div>
      </div>
      <p className="text-sm text-primary-foreground/70">
        {BRAND.nombre} · {BRAND.subtitulo}
      </p>
    </aside>
  )
}
