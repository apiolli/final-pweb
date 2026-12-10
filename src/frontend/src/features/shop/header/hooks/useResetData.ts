import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import * as devApi from '@/api/dev.api'
import { useCart } from '@/stores/cart.store'

// Solo desarrollo: vuelve a los datos de prueba iniciales del mock.
export const useResetData = () => {
  const queryClient = useQueryClient()
  const vaciar = useCart((s) => s.vaciar)

  return useMutation({
    mutationFn: devApi.restablecerDatos,
    onSuccess: () => {
      vaciar()
      queryClient.invalidateQueries()
      toast.success('Datos de prueba restablecidos')
    },
  })
}
