export type Fortaleza = 0 | 1 | 2 | 3

export interface ResultadoFortaleza {
  nivel: Fortaleza
  etiqueta: string
  ayuda: string
}

// Cuenta criterios cumplidos: longitud >= 8, una mayúscula y un número.
export const passwordStrength = (password: string): ResultadoFortaleza => {
  if (!password) {
    return { nivel: 0, etiqueta: '', ayuda: 'Usa 8 o más caracteres, una mayúscula y un número.' }
  }
  const criterios = [password.length >= 8, /[A-ZÁÉÍÓÚÑ]/.test(password), /\d/.test(password)]
  const cumplidos = criterios.filter(Boolean).length
  const nivel = Math.max(1, cumplidos) as Fortaleza

  const faltan: string[] = []
  if (!criterios[0]) faltan.push('8 caracteres')
  if (!criterios[1]) faltan.push('una mayúscula')
  if (!criterios[2]) faltan.push('un número')

  if (nivel === 3) return { nivel, etiqueta: 'Fuerte', ayuda: 'Buena contraseña.' }
  return {
    nivel,
    etiqueta: nivel === 1 ? 'Débil' : 'Media',
    ayuda: `Para hacerla más segura agrega ${faltan.join(' y ')}.`,
  }
}
