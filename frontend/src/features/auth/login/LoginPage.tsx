import TextLink from '../shared/components/TextLink'
import LoginForm from './components/LoginForm'

export default function LoginPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <h1 className="font-display text-3xl font-bold tracking-tight">Bienvenido de vuelta</h1>
        <p className="text-muted-foreground">Ingresa para ver tus pedidos y comprar</p>
      </div>
      <LoginForm />
      <p className="text-center text-sm text-muted-foreground">
        ¿No tienes cuenta? <TextLink to="/auth/registro">Crear cuenta</TextLink>
      </p>
    </div>
  )
}
