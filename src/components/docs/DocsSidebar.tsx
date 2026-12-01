'use client'

import { useEffect, useState } from 'react'

const links = [
  { id: 'inicio-rapido', label: 'Inicio rápido' },
  { id: 'autenticacion', label: 'Autenticación' },
  { id: 'emitir-factura', label: 'Emitir factura' },
  { id: 'consultar-factura', label: 'Consultar factura' },
  { id: 'webhooks', label: 'Webhooks' },
  { id: 'errores', label: 'Errores' },
  { id: 'referencia', label: 'Referencia API' },
]

export const DocsSidebar = () => {
  const [active, setActive] = useState('inicio-rapido')

  useEffect(() => {
    const sections = links.map((link) => document.getElementById(link.id)).filter((section): section is HTMLElement => Boolean(section))

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)

        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-15% 0px -70% 0px', threshold: 0 }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <nav aria-label="Índice de documentación" className="flex flex-col gap-0.5">
      <p className="mb-2 px-3 font-mono text-[10px] font-semibold tracking-wider text-default-400 uppercase">En esta página</p>
      {links.map((link) => (
        <a
          key={link.id}
          href={`#${link.id}`}
          className={`rounded-lg border-s-2 px-3 py-2 text-sm transition-colors ${
            active === link.id ? 'border-primary bg-brand-soft/60 font-semibold text-brand-dark' : 'border-transparent text-default-500 hover:bg-default-100 hover:text-default-800'
          }`}
        >
          {link.label}
        </a>
      ))}
    </nav>
  )
}
