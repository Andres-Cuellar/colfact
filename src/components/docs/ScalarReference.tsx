'use client'

import { Icon } from '@iconify/react'
import { useEffect, useRef, useState } from 'react'

type State = 'loading' | 'ready' | 'failed'

export const ScalarReference = () => {
  const host = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<State>('loading')

  useEffect(() => {
    const container = host.current
    if (!container) return
    if (container.dataset.scalarReady === '1') return
    container.dataset.scalarReady = '1'

    const timeout = setTimeout(() => setState((current) => (current === 'loading' ? 'failed' : current)), 12000)

    const reference = document.createElement('script')
    reference.id = 'api-reference'
    reference.setAttribute('data-url', '/openapi/conexusit.json')
    container.appendChild(reference)

    const library = document.createElement('script')
    library.src = 'https://cdn.jsdelivr.net/npm/@scalar/api-reference'
    library.async = true
    library.onload = () => {
      clearTimeout(timeout)
      setState('ready')
    }
    library.onerror = () => {
      clearTimeout(timeout)
      setState('failed')
    }
    container.appendChild(library)

    return () => {
      clearTimeout(timeout)
    }
  }, [])

  return (
    <div className="relative">
      <div ref={host} className="min-h-40" />

      {state === 'loading' && (
        <div className="flex items-center gap-3 rounded-xl border border-default-200 bg-white px-4 py-6 text-sm text-default-500">
          <Icon icon="tabler:loader-2" className="size-4 animate-spin text-primary" />
          Cargando la referencia interactiva…
        </div>
      )}

      {state === 'failed' && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
          <div className="flex items-start gap-3">
            <Icon icon="tabler:alert-triangle" className="mt-0.5 size-5 shrink-0 text-amber-600" />
            <div>
              <p className="text-sm font-semibold text-amber-900">No se pudo cargar la referencia interactiva.</p>
              <p className="mt-1 text-sm leading-relaxed text-amber-800">
                Revisa tu conexión o abre la especificación directamente:{' '}
                <a href="/openapi/conexusit.json" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">
                  openapi.json
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
