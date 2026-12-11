import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'

import * as authApi from '@/api/auth.api'
import { useSession } from '@/stores/session.store'

// El registro inicia sesión automáticamente como cliente.
export const useRegister = () => {
  const iniciarSesion = useSession((s) => s.iniciarSesion)

  return useMutation({
    mutationFn: authApi.registro,
    onSuccess: (sesion) => {
      iniciarSesion(sesion)
      toast.success('Cuenta creada')
    },
  })
}
