import TextLink from '../shared/components/TextLink'
import RegisterForm from './components/RegisterForm'

export default function RegisterPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <h1 className="font-display text-3xl font-bold tracking-tight">Crea tu cuenta</h1>
        <p className="text-muted-foreground">Compra más rápido y sigue tus pedidos</p>
      </div>
      <RegisterForm />
      <p className="text-center text-sm text-muted-foreground">
        ¿Ya tienes cuenta? <TextLink to="/auth/login">Ingresar</TextLink>
      </p>
    </div>
  )
}
