import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Search } from 'lucide-react'

import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'

// Buscador compacto: lleva al catálogo con ?buscar= al presionar Enter.
export default function HeaderSearch() {
  const navigate = useNavigate()
  const [texto, setTexto] = useState('')

  return (
    <form
      role="search"
      className="w-full max-w-64"
      onSubmit={(e) => {
        e.preventDefault()
        const buscar = texto.trim()
        navigate(buscar ? `/?buscar=${encodeURIComponent(buscar)}` : '/')
        setTexto('')
      }}
    >
      <InputGroup className="h-9 bg-card">
        <InputGroupAddon>
          <Search strokeWidth={1.75} aria-hidden />
        </InputGroupAddon>
        <InputGroupInput
          type="search"
          aria-label="Buscar productos"
          placeholder="Buscar productos…"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
      </InputGroup>
    </form>
  )
}
