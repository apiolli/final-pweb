import './lib/legacy-storage'

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import Nodo from './Nodo'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Nodo />
  </StrictMode>,
)
