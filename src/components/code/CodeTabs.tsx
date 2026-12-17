'use client'

import { Icon } from '@iconify/react'
import { useEffect, useRef, useState } from 'react'
import { CodeBlock } from './CodeBlock'

export type CodeTab = {
  id: string
  label: string
  hint?: string
  code: string
}

type CodeTabsProps = {
  tabs: CodeTab[]
  title?: string
  download?: { href: string; label: string }
  className?: string
}

const copyText = async (text: string) => {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text)
    return
  }
  const textarea = document.createElement('textarea')
  textarea.value = text
  document.body.appendChild(textarea)
  textarea.select()
  document.execCommand('copy')
  document.body.removeChild(textarea)
}

export const CodeTabs = ({ tabs, title = 'Ejemplo de integración', download, className = '' }: CodeTabsProps) => {
  const [active, setActive] = useState(0)
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])

  const onCopy = async () => {
    try {
      await copyText(tabs[active].code)
      setCopied(true)
      if (timer.current) clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className={`overflow-hidden rounded-2xl border border-white/10 bg-navy-950 shadow-2xl shadow-navy-950/20 ${className}`}>
      <div className="flex flex-col gap-3 border-b border-white/10 bg-white/[0.03] px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-4">
        <div className="code-scroll flex items-center gap-1 overflow-x-auto">
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActive(index)
                setCopied(false)
              }}
              className={`rounded-lg px-3 py-1.5 font-mono text-[11px] whitespace-nowrap transition-colors md:text-xs ${index === active ? 'bg-white/10 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'}`}
              aria-pressed={index === active}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <span className="hidden truncate font-mono text-[11px] text-slate-500 lg:block">{title}</span>
          <div className="flex items-center gap-2">
            {download && (
              <a
                href={download.href}
                download={download.href.startsWith('http') ? undefined : true}
                target={download.href.startsWith('http') ? '_blank' : undefined}
                rel={download.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1.5 text-[11px] font-medium text-slate-300 transition-colors hover:border-white/20 hover:text-white"
              >
                <Icon icon={download.href.startsWith('http') ? 'tabler:external-link' : 'tabler:download'} className="size-3.5" />
                <span className="hidden sm:inline">{download.label}</span>
              </a>
            )}
            <button
              type="button"
              onClick={onCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1.5 text-[11px] font-medium text-slate-300 transition-colors hover:border-white/20 hover:text-white"
              aria-label="Copiar código"
            >
              <Icon icon={copied ? 'tabler:check' : 'tabler:copy'} className={`size-3.5 ${copied ? 'text-emerald-400' : ''}`} />
              <span className="hidden sm:inline">{copied ? 'Copiado' : 'Copiar'}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 py-4 md:px-5 md:py-5">
        <CodeBlock code={tabs[active].code} />
      </div>
    </div>
  )
}
