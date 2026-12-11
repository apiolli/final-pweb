import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Tema = 'light' | 'dark' | 'system'

interface ThemeState {
  tema: Tema
  setTema: (tema: Tema) => void
}

const media = () => window.matchMedia('(prefers-color-scheme: dark)')

export const temaEfectivo = (tema: Tema): 'light' | 'dark' =>
  tema === 'system' ? (media().matches ? 'dark' : 'light') : tema

const aplicarTema = (tema: Tema) => {
  document.documentElement.classList.toggle('dark', temaEfectivo(tema) === 'dark')
}

export const useTheme = create<ThemeState>()(
  persist(
    (set) => ({
      tema: 'system',
      setTema: (tema) => {
        const cambiar = () => {
          set({ tema })
          aplicarTema(tema)
        }
        // Transición suave entre temas cuando el navegador lo permite.
        if (document.startViewTransition) document.startViewTransition(cambiar)
        else cambiar()
      },
    }),
    {
      name: 'nodo-tema',
      onRehydrateStorage: () => (state) => aplicarTema(state?.tema ?? 'system'),
    },
  ),
)

// Si el usuario eligió "Sistema", sigue los cambios del sistema operativo.
media().addEventListener('change', () => {
  if (useTheme.getState().tema === 'system') aplicarTema('system')
})
