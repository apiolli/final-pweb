import { resetDb } from './mock/db'
import { delay } from './mock/delay'

// Solo desarrollo: restablece los datos de prueba del mock.
export const restablecerDatos = async () => {
  await delay()
  resetDb()
}
