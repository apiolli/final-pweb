import { useEffect, useState } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { useBlocker, useNavigate } from 'react-router'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'

import type { Producto } from '@/types/types'
import { toApiError } from '@/api/errors'
import ConfirmAction from '@/components/custom/ConfirmAction'
import FormField from '@/components/custom/FormField'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from '@/components/ui/input-group'
import { Select, SelectContent, SelectItem, SelectSeparator, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Spinner } from '@/components/ui/spinner'
import { Textarea } from '@/components/ui/textarea'
import { capitalize } from '@/lib/format'
import { productoSchema, type ProductoFormInput, type ProductoValues } from '@/lib/schemas'
import { cn } from '@/lib/utils'

import { useSaveProduct } from '../hooks/useSaveProduct'
import AdminHeading from './AdminHeading'
import ProductImageField from './ProductImageField'
import ProductPreview from './ProductPreview'

const NUEVA = '__nueva__'

interface ProductFormProps {
  producto?: Producto
  categorias: string[]
}

export default function ProductForm({ producto, categorias }: ProductFormProps) {
  const navigate = useNavigate()
  const guardar = useSaveProduct(producto?._id)
  const editando = Boolean(producto)
  // Tras guardar con éxito se sale sin el aviso de cambios sin guardar.
  const [guardado, setGuardado] = useState(false)
  const [intentoFallido, setIntentoFallido] = useState(0)

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isDirty },
  } = useForm<ProductoFormInput, unknown, ProductoValues>({
    resolver: zodResolver(productoSchema),
    mode: 'onTouched',
    defaultValues: {
      nombre: producto?.nombre ?? '',
      descripcion: producto?.descripcion ?? '',
      categoria: producto?.categoria ?? '',
      precio: producto ? String(producto.precio) : '',
      stock: producto ? String(producto.stock) : '',
      imagen: producto?.imagen ?? '',
    },
  })

  const valores = useWatch({ control })
  const categoriaActual = valores.categoria ?? ''
  const [categoriaNueva, setCategoriaNueva] = useState(Boolean(categoriaActual) && !categorias.includes(categoriaActual))

  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      isDirty && !guardado && currentLocation.pathname !== nextLocation.pathname,
  )

  // Se navega cuando el bloqueador ya ve guardado = true.
  useEffect(() => {
    if (guardado) navigate('/admin/productos')
  }, [guardado, navigate])

  const onSubmit = handleSubmit(
    (values) =>
      guardar.mutate(values, {
        onSuccess: () => {
          toast.success(editando ? 'Cambios guardados' : 'Producto creado')
          setGuardado(true)
        },
        onError: (error) => {
          setIntentoFallido((n) => n + 1)
          toast.error(toApiError(error).message, { duration: 5000 })
        },
      }),
    () => setIntentoFallido((n) => n + 1),
  )

  const opcionesCategoria = [
    ...categorias.map((c) => ({ value: c, label: capitalize(c) })),
    { value: NUEVA, label: 'Nueva categoría…' },
  ]

  const vistaPrevia: Producto = {
    _id: producto?._id ?? 'nuevo',
    nombre: valores.nombre ?? '',
    descripcion: valores.descripcion ?? '',
    categoria: categoriaActual,
    precio: Number(valores.precio) || 0,
    // Sin stock escrito, la vista previa no muestra avisos de stock.
    stock: valores.stock === '' || !Number.isInteger(Number(valores.stock)) ? 99 : Number(valores.stock),
    imagen: valores.imagen ?? '',
    fechaCreacion: producto?.fechaCreacion ?? new Date().toISOString(),
  }

  const acciones = (
    <>
      <Button type="button" variant="outline" onClick={() => navigate('/admin/productos')}>
        Cancelar
      </Button>
      <Button type="submit" disabled={guardar.isPending || (editando && !isDirty)}>
        {guardar.isPending && <Spinner />}
        {guardar.isPending ? 'Guardando…' : editando ? 'Guardar cambios' : 'Guardar'}
      </Button>
    </>
  )

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6 pb-24 md:pb-0">
      <div className="md:sticky md:top-14 md:z-20 md:-mx-2 md:bg-background/80 md:px-2 md:py-2 md:backdrop-blur lg:top-0">
        <AdminHeading
          title={editando ? 'Editar producto' : 'Nuevo producto'}
          back={{ to: '/admin/productos', label: 'Productos' }}
          actions={<div className="hidden gap-2 md:flex">{acciones}</div>}
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <Card key={intentoFallido} className={cn('gap-5 p-5 md:p-6', intentoFallido > 0 && 'animate-shake')}>
          <h2 className="font-display text-xl font-semibold">Información</h2>
          <FormField label="Nombre" error={errors.nombre?.message}>
            {(c) => <Input {...c} {...register('nombre')} />}
          </FormField>
          <FormField label="Descripción" error={errors.descripcion?.message} description="Entre 10 y 600 caracteres.">
            {(c) => <Textarea {...c} rows={5} {...register('descripcion')} />}
          </FormField>
          <FormField label="Categoría" error={errors.categoria?.message}>
            {(c) => (
              <Controller
                control={control}
                name="categoria"
                render={({ field }) => (
                  <div className="flex flex-col gap-2">
                    <Select
                      items={opcionesCategoria}
                      value={categoriaNueva ? NUEVA : field.value || null}
                      onValueChange={(value) => {
                        if (value === NUEVA) {
                          setCategoriaNueva(true)
                          field.onChange('')
                        } else {
                          setCategoriaNueva(false)
                          field.onChange(value ?? '')
                        }
                      }}
                    >
                      <SelectTrigger
                        id={categoriaNueva ? undefined : c.id}
                        aria-invalid={!categoriaNueva && c['aria-invalid']}
                        aria-describedby={c['aria-describedby']}
                        className="w-full"
                        onBlur={field.onBlur}
                      >
                        <SelectValue placeholder="Elige una categoría" />
                      </SelectTrigger>
                      <SelectContent>
                        {categorias.map((cat) => (
                          <SelectItem key={cat} value={cat}>
                            {capitalize(cat)}
                          </SelectItem>
                        ))}
                        <SelectSeparator />
                        <SelectItem value={NUEVA}>Nueva categoría…</SelectItem>
                      </SelectContent>
                    </Select>
                    {categoriaNueva && (
                      <Input
                        {...c}
                        autoFocus
                        placeholder="Nombre de la nueva categoría"
                        value={field.value}
                        onChange={(e) => field.onChange(e.target.value)}
                        onBlur={field.onBlur}
                        ref={field.ref}
                      />
                    )}
                  </div>
                )}
              />
            )}
          </FormField>
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Precio" error={errors.precio?.message}>
              {(c) => (
                <InputGroup>
                  <InputGroupAddon>
                    <InputGroupText>RD$</InputGroupText>
                  </InputGroupAddon>
                  <InputGroupInput {...c} inputMode="decimal" className="tabular-nums" {...register('precio')} />
                </InputGroup>
              )}
            </FormField>
            <FormField label="Stock" error={errors.stock?.message}>
              {(c) => <Input {...c} inputMode="numeric" className="tabular-nums" {...register('stock')} />}
            </FormField>
          </div>
        </Card>

        <div className="flex flex-col gap-6">
          <Card className="gap-4 p-5 md:p-6">
            <FormField label={<span className="font-display text-xl font-semibold">Foto del producto</span>}>
              {(c) => (
                <Controller
                  control={control}
                  name="imagen"
                  render={({ field }) => (
                    <ProductImageField id={c.id} value={field.value} onChange={field.onChange} error={errors.imagen?.message} />
                  )}
                />
              )}
            </FormField>
          </Card>
          <ProductPreview producto={vistaPrevia} />
        </div>
      </div>

      {/* En móvil la barra de acciones queda fija abajo. */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex justify-end gap-2 border-t bg-background/90 px-4 py-3 backdrop-blur md:hidden">
        {acciones}
      </div>

      <ConfirmAction
        open={blocker.state === 'blocked'}
        onOpenChange={(open) => !open && blocker.state === 'blocked' && blocker.reset()}
        title="Tienes cambios sin guardar"
        description="Si sales ahora se perderán los cambios."
        confirmLabel="Salir sin guardar"
        cancelLabel="Seguir editando"
        onConfirm={() => blocker.state === 'blocked' && blocker.proceed()}
      />
    </form>
  )
}
