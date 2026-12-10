import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'

import * as authApi from '@/api/auth.api'
import { useSession } from '@/stores/session.store'

// Al iniciar sesión, AuthLayout redirige según ?redirect o el rol.
export const useLogin = () => {
  const iniciarSesion = useSession((s) => s.iniciarSesion)

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (sesion) => {
      iniciarSesion(sesion)
      toast.success(`Hola, ${sesion.usuario.nombre}`)
    },
  })
}
