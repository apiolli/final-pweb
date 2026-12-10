import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { CircleAlert } from 'lucide-react'

import { isApiError, toApiError } from '@/api/errors'
import FormField from '@/components/custom/FormField'
import PasswordStrength from '@/components/custom/PasswordStrength'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Input } from '@/components/ui/input'
import { registroSchema, type RegistroValues } from '@/lib/schemas'

import PasswordField from '../../shared/components/PasswordField'
import SubmitButton from '../../shared/components/SubmitButton'
import TextLink from '../../shared/components/TextLink'
import { useRegister } from '../hooks/useRegister'

export default function RegisterForm() {
  const registro = useRegister()
  const [intentoFallido, setIntentoFallido] = useState(0)
  const [emailOcupado, setEmailOcupado] = useState(false)
  const {
    register,
    handleSubmit,
    setError,
    control,
    formState: { errors },
  } = useForm<RegistroValues>({
    resolver: zodResolver(registroSchema),
    mode: 'onTouched',
    defaultValues: { nombre: '', email: '', password: '', confirmar: '' },
  })
  const password = useWatch({ control, name: 'password' })

  const onSubmit = handleSubmit(({ nombre, email, password }) =>
    registro.mutate(
      { nombre, email, password },
      {
        onError: (error) => {
          setIntentoFallido((n) => n + 1)
          if (isApiError(error) && error.status === 409) {
            setEmailOcupado(true)
            setError('email', { message: 'Este email ya está registrado' }, { shouldFocus: true })
          }
        },
      },
    ),
  )

  const errorGeneral = registro.error && !(isApiError(registro.error) && registro.error.status === 409)

  return (
    <form key={intentoFallido} onSubmit={onSubmit} noValidate className={intentoFallido ? 'animate-shake' : undefined}>
      <div className="flex flex-col gap-5">
        {errorGeneral && (
          <Alert variant="destructive" className="border-destructive/30 bg-destructive/5">
            <CircleAlert aria-hidden />
            <AlertDescription>{toApiError(registro.error).message}</AlertDescription>
          </Alert>
        )}
        <FormField label="Nombre" error={errors.nombre?.message}>
          {(c) => <Input {...c} autoComplete="name" {...register('nombre')} />}
        </FormField>
        <div className="flex flex-col gap-1.5">
          <FormField label="Email" error={errors.email?.message}>
            {(c) => (
              <Input
                {...c}
                type="email"
                autoComplete="email"
                {...register('email', { onChange: () => setEmailOcupado(false) })}
              />
            )}
          </FormField>
          {emailOcupado && errors.email && (
            <p className="text-sm">
              <TextLink to="/auth/login">¿Quieres iniciar sesión?</TextLink>
            </p>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <FormField label="Contraseña" error={errors.password?.message}>
            {(c) => <PasswordField {...c} autoComplete="new-password" {...register('password')} />}
          </FormField>
          <PasswordStrength password={password} />
        </div>
        <FormField label="Confirmar contraseña" error={errors.confirmar?.message}>
          {(c) => <PasswordField {...c} autoComplete="new-password" {...register('confirmar')} />}
        </FormField>
        <SubmitButton pending={registro.isPending} pendingLabel="Creando cuenta…">
          Crear cuenta
        </SubmitButton>
      </div>
    </form>
  )
}
