import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { CircleAlert } from 'lucide-react'

import { isApiError, toApiError } from '@/api/errors'
import FormField from '@/components/custom/FormField'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Input } from '@/components/ui/input'
import { loginSchema, type LoginValues } from '@/lib/schemas'

import PasswordField from '../../shared/components/PasswordField'
import SubmitButton from '../../shared/components/SubmitButton'
import { useLogin } from '../hooks/useLogin'
import DemoCredentials from './DemoCredentials'

export default function LoginForm() {
  const login = useLogin()
  // Cambia en cada fallo para repetir la animación de sacudida.
  const [intentoFallido, setIntentoFallido] = useState(0)
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    mode: 'onTouched',
    defaultValues: { email: '', password: '' },
  })

  const onSubmit = handleSubmit((values) =>
    login.mutate(values, { onError: () => setIntentoFallido((n) => n + 1) }),
  )

  const error = login.error
  const credencialesMalas = isApiError(error) && error.status === 401

  return (
    <div className="flex flex-col gap-6">
      <form key={intentoFallido} onSubmit={onSubmit} noValidate className={intentoFallido ? 'animate-shake' : undefined}>
        <div className="flex flex-col gap-5">
          {error && (
            <Alert variant="destructive" className="border-destructive/30 bg-destructive/5">
              <CircleAlert aria-hidden />
              <AlertDescription>
                {credencialesMalas ? 'Email o contraseña incorrectos' : toApiError(error).message}
              </AlertDescription>
            </Alert>
          )}
          <FormField label="Email" error={errors.email?.message}>
            {(control) => <Input {...control} type="email" autoComplete="email" {...register('email')} />}
          </FormField>
          <FormField label="Contraseña" error={errors.password?.message}>
            {(control) => <PasswordField {...control} autoComplete="current-password" {...register('password')} />}
          </FormField>
          <SubmitButton pending={login.isPending} pendingLabel="Ingresando…">
            Ingresar
          </SubmitButton>
        </div>
      </form>
      <DemoCredentials
        onUse={({ email, password }) => {
          setValue('email', email, { shouldValidate: true })
          setValue('password', password, { shouldValidate: true })
        }}
      />
    </div>
  )
}
